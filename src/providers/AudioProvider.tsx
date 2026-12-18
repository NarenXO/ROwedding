import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { AudioManager } from '@/audio';
import type { AudioState } from '@/audio';
import { SITE_CONTENT } from '@/data/content';

interface AudioContextValue extends AudioState {
  play: (fadeInMs?: number) => Promise<void>;
  pause: (fadeOutMs?: number) => void;
  mute: (muted?: boolean) => void;
  unmute: () => void;
  toggleMute: () => void;
  setVolume: (volume: number) => void;
  setLoop: (loop: boolean) => void;
  setSource: (src: string | null) => void;
  duck: (factor?: number, durationMs?: number) => void;
  unduck: (durationMs?: number) => void;
}

const AudioContext = createContext<AudioContextValue | null>(null);

export interface AudioProviderProps {
  children: ReactNode;
  initialSrc?: string | null;
  initialVolume?: number;
  initialMuted?: boolean;
  initialLoop?: boolean;
}

export function AudioProvider({
  children,
  initialSrc = SITE_CONTENT.audio.src,
  initialVolume = SITE_CONTENT.audio.defaultVolume,
  initialMuted = false,
  initialLoop = SITE_CONTENT.audio.loop,
}: AudioProviderProps) {
  const manager = useMemo(
    () =>
      new AudioManager({
        src: initialSrc,
        volume: initialVolume,
        muted: initialMuted,
        loop: initialLoop,
      }),
    [initialSrc, initialVolume, initialMuted, initialLoop],
  );

  const [state, setState] = useState<AudioState>(() => manager.getState());

  useEffect(() => {
    const unsubscribe = manager.subscribe(setState);
    return () => {
      unsubscribe();
      manager.destroy();
    };
  }, [manager]);

  const value = useMemo<AudioContextValue>(
    () => ({
      ...state,
      play: (fadeInMs?: number) => manager.play(fadeInMs),
      pause: (fadeOutMs?: number) => manager.pause(fadeOutMs),
      mute: (muted = true) => manager.mute(muted),
      unmute: () => manager.unmute(),
      toggleMute: () => manager.toggleMute(),
      setVolume: (volume: number) => manager.setVolume(volume),
      setLoop: (loop: boolean) => manager.setLoop(loop),
      setSource: (src: string | null) => manager.setSource(src),
      duck: (factor?: number, durationMs?: number) => manager.duck(factor, durationMs),
      unduck: (durationMs?: number) => manager.unduck(durationMs),
    }),
    [manager, state],
  );

  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
}

export function useAudio(): AudioContextValue {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
}
