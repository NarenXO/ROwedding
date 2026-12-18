import { useAudio } from '@/providers';

/**
 * Minimal, keyboard-accessible mute/unmute toggle for background music.
 */
export function AudioToggle() {
  const { isMuted, toggleMute } = useAudio();

  return (
    <button
      type="button"
      onClick={toggleMute}
      aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
      className="fixed right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-accent-primary/30 bg-bg-primary/90 px-3.5 py-2 font-sans text-[10px] font-light tracking-[0.24em] text-text-secondary uppercase transition-colors duration-300 hover:border-accent-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary sm:right-[max(2rem,env(safe-area-inset-right))] sm:bottom-[max(2rem,env(safe-area-inset-bottom))]"
      style={{ zIndex: 'var(--z-sticky)' }}
    >
      {isMuted ? 'Sound Off' : 'Sound On'}
    </button>
  );
}
