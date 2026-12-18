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
      className="fixed right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[#EADCC0]/50 bg-[#6E1F22] px-4 py-2 font-sans text-[11px] font-normal tracking-[0.2em] text-[#EADCC0] uppercase transition-colors duration-300 hover:border-[#C9A24B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24B] sm:right-[max(2rem,env(safe-area-inset-right))] sm:bottom-[max(2rem,env(safe-area-inset-bottom))]"
      style={{ zIndex: 'var(--z-sticky)' }}
    >
      {isMuted ? 'Sound Off' : 'Sound On'}
    </button>
  );
}
