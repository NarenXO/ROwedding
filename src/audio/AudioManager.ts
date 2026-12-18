export interface AudioState {
  src: string | null;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  loop: boolean;
  isReady: boolean;
}

export interface AudioManagerOptions {
  src?: string | null;
  volume?: number;
  muted?: boolean;
  loop?: boolean;
}

type AudioListener = (state: AudioState) => void;

const MUTE_STORAGE_KEY = 'ro-wedding-audio-muted';

const clampVolume = (value: number): number => Math.min(1, Math.max(0, value));

const readStoredMute = (): boolean | null => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(MUTE_STORAGE_KEY);
    if (raw === 'true') return true;
    if (raw === 'false') return false;
  } catch {
    // Ignore storage access errors
  }
  return null;
};

const writeStoredMute = (muted: boolean): void => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(MUTE_STORAGE_KEY, String(muted));
  } catch {
    // Ignore storage access errors
  }
};

/**
 * Reusable, framework-agnostic audio engine with smooth fade-in/fade-out,
 * tab-visibility auto-pause, mute persistence, and safe missing-source handling.
 */
export class AudioManager {
  private audio: HTMLAudioElement | null = null;
  private listeners = new Set<AudioListener>();
  private state: AudioState;
  private targetVolume: number;
  private fadeFrameId: number | null = null;
  private wasPlayingBeforeHide = false;

  constructor(options: AudioManagerOptions = {}) {
    const storedMute = readStoredMute();
    this.targetVolume = clampVolume(options.volume ?? 0.6);

    this.state = {
      src: options.src ?? null,
      isPlaying: false,
      isMuted: storedMute ?? options.muted ?? false,
      volume: this.targetVolume,
      loop: options.loop ?? true,
      isReady: false,
    };

    if (typeof window !== 'undefined') {
      document.addEventListener('visibilitychange', this.handleVisibilityChange);
      if (this.state.src) {
        this.initializeElement(this.state.src);
      }
    }
  }

  private cancelFade(): void {
    if (this.fadeFrameId !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(this.fadeFrameId);
      this.fadeFrameId = null;
    }
  }

  private animateVolume(from: number, to: number, durationMs: number, onComplete?: () => void): void {
    this.cancelFade();
    if (!this.audio || durationMs <= 0 || typeof window === 'undefined') {
      if (this.audio) this.audio.volume = clampVolume(to);
      onComplete?.();
      return;
    }

    const startTime = performance.now();
    this.audio.volume = clampVolume(from);

    const step = (now: number) => {
      if (!this.audio) return;
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 2);
      this.audio.volume = clampVolume(from + (to - from) * eased);

      if (progress < 1) {
        this.fadeFrameId = window.requestAnimationFrame(step);
      } else {
        this.fadeFrameId = null;
        onComplete?.();
      }
    };

    this.fadeFrameId = window.requestAnimationFrame(step);
  }

  private initializeElement(src: string): void {
    this.teardownElement();

    const element = new Audio(src);
    element.preload = 'metadata';
    element.loop = this.state.loop;
    element.muted = this.state.isMuted;
    element.volume = this.state.volume;

    element.addEventListener('canplaythrough', this.handleReady);
    element.addEventListener('play', this.handlePlay);
    element.addEventListener('pause', this.handlePause);
    element.addEventListener('ended', this.handleEnded);
    element.addEventListener('error', this.handleError);

    this.audio = element;
  }

  private teardownElement(): void {
    this.cancelFade();
    if (!this.audio) return;

    this.audio.pause();
    this.audio.removeEventListener('canplaythrough', this.handleReady);
    this.audio.removeEventListener('play', this.handlePlay);
    this.audio.removeEventListener('pause', this.handlePause);
    this.audio.removeEventListener('ended', this.handleEnded);
    this.audio.removeEventListener('error', this.handleError);
    this.audio.src = '';
    this.audio = null;
  }

  private handleReady = (): void => {
    this.updateState({ isReady: true });
  };

  private handlePlay = (): void => {
    this.updateState({ isPlaying: true });
  };

  private handlePause = (): void => {
    this.updateState({ isPlaying: false });
  };

  private handleEnded = (): void => {
    if (!this.state.loop) {
      this.updateState({ isPlaying: false });
    }
  };

  private handleError = (): void => {
    this.cancelFade();
    this.updateState({ isPlaying: false, isReady: false });
  };

  private handleVisibilityChange = (): void => {
    if (document.visibilityState === 'hidden') {
      if (this.state.isPlaying) {
        this.wasPlayingBeforeHide = true;
        this.pause(300);
      }
    } else if (this.wasPlayingBeforeHide) {
      this.wasPlayingBeforeHide = false;
      void this.play(1200);
    }
  };

  private updateState(partial: Partial<AudioState>): void {
    this.state = { ...this.state, ...partial };
    this.listeners.forEach((listener) => listener(this.state));
  }

  public getState(): AudioState {
    return this.state;
  }

  public subscribe(listener: AudioListener): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public setSource(src: string | null): void {
    if (src === this.state.src) return;
    this.updateState({ src, isPlaying: false, isReady: false });

    if (typeof window === 'undefined') return;

    if (src) {
      this.initializeElement(src);
    } else {
      this.teardownElement();
    }
  }

  public async play(fadeInMs = 2000): Promise<void> {
    if (!this.audio) return;

    try {
      this.audio.volume = 0;
      await this.audio.play();
      this.updateState({ isPlaying: true });
      this.animateVolume(0, this.targetVolume, fadeInMs);
    } catch {
      this.updateState({ isPlaying: false });
    }
  }

  public pause(fadeOutMs = 600): void {
    if (!this.audio) {
      this.updateState({ isPlaying: false });
      return;
    }

    const currentVol = this.audio.volume;
    this.animateVolume(currentVol, 0, fadeOutMs, () => {
      if (this.audio) {
        this.audio.pause();
        this.audio.volume = this.targetVolume;
      }
      this.updateState({ isPlaying: false });
    });
  }

  public mute(muted = true): void {
    if (this.audio) {
      this.audio.muted = muted;
    }
    writeStoredMute(muted);
    this.updateState({ isMuted: muted });
  }

  public unmute(): void {
    this.mute(false);
  }

  public toggleMute(): void {
    this.mute(!this.state.isMuted);
  }

  public setVolume(value: number): void {
    const volume = clampVolume(value);
    this.targetVolume = volume;
    if (this.audio) {
      this.audio.volume = volume;
    }
    this.updateState({ volume });
  }

  public setLoop(loop: boolean): void {
    if (this.audio) {
      this.audio.loop = loop;
    }
    this.updateState({ loop });
  }

  public duck(factor = 0.35, durationMs = 450): void {
    if (!this.audio || !this.state.isPlaying) return;
    const duckedVolume = clampVolume(this.targetVolume * factor);
    this.animateVolume(this.audio.volume, duckedVolume, durationMs);
  }

  public unduck(durationMs = 600): void {
    if (!this.audio || !this.state.isPlaying) return;
    this.animateVolume(this.audio.volume, this.targetVolume, durationMs);
  }

  public destroy(): void {
    if (typeof window !== 'undefined') {
      document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    }
    this.teardownElement();
    this.listeners.clear();
  }
}
