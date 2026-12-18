import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { AudioManager } from '@/audio';
import type { AudioState } from '@/audio';

interface AudioContextValue extends AudioState {
  play: () => Promise<void>;
  pause: () => void;
  mute: (muted?: boolean) => void;
  unmute: () => void;
  toggleMute: () => void;
  setVolume: (volume: number) => void;
  setLoop: (loop: boolean) => void;
  setSource: (src: string | null) => void;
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
  initialSrc = null,
  initialVolume = 0.6,
  initialMuted = false,
  initialLoop = true,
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
      play: () => manager.play(),
      pause: () => manager.pause(),
      mute: (muted = true) => manager.mute(muted),
      unmute: () => manager.unmute(),
      toggleMute: () => manager.toggleMute(),
      setVolume: (volume: number) => manager.setVolume(volume),
      setLoop: (loop: boolean) => manager.setLoop(loop),
      setSource: (src: string | null) => manager.setSource(src),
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
