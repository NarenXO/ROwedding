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

const clampVolume = (value: number): number => Math.min(1, Math.max(0, value));

/**
 * Reusable, framework-agnostic audio engine.
 * Gracefully manages state even when no audio source is loaded yet.
 */
export class AudioManager {
  private audio: HTMLAudioElement | null = null;
  private listeners = new Set<AudioListener>();
  private state: AudioState;

  constructor(options: AudioManagerOptions = {}) {
    this.state = {
      src: options.src ?? null,
      isPlaying: false,
      isMuted: options.muted ?? false,
      volume: clampVolume(options.volume ?? 0.6),
      loop: options.loop ?? true,
      isReady: false,
    };

    if (typeof window !== 'undefined' && this.state.src) {
      this.initializeElement(this.state.src);
    }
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

    this.audio = element;
  }

  private teardownElement(): void {
    if (!this.audio) return;

    this.audio.pause();
    this.audio.removeEventListener('canplaythrough', this.handleReady);
    this.audio.removeEventListener('play', this.handlePlay);
    this.audio.removeEventListener('pause', this.handlePause);
    this.audio.removeEventListener('ended', this.handleEnded);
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

  public async play(): Promise<void> {
    if (!this.audio) {
      return;
    }

    try {
      await this.audio.play();
      this.updateState({ isPlaying: true });
    } catch {
      this.updateState({ isPlaying: false });
    }
  }

  public pause(): void {
    if (this.audio) {
      this.audio.pause();
    }
    this.updateState({ isPlaying: false });
  }

  public mute(muted = true): void {
    if (this.audio) {
      this.audio.muted = muted;
    }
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

  public destroy(): void {
    this.teardownElement();
    this.listeners.clear();
  }
}
