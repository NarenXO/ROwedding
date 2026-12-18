import { motion } from 'framer-motion';
import { CINEMATIC_EASE } from '@/components/CinematicSection';
import { useAnimationContext } from '@/providers';

export interface LuxuryButtonProps {
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  fullWidthOnMobile?: boolean;
}

export function LuxuryButton({
  label,
  onClick,
  disabled = false,
  fullWidthOnMobile = false,
}: LuxuryButtonProps) {
  const { prefersReducedMotion } = useAnimationContext();

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      whileHover={
        prefersReducedMotion
          ? undefined
          : {
              backgroundColor: 'rgba(201, 169, 110, 0.08)',
              borderColor: 'rgba(214, 186, 138, 0.65)',
            }
      }
      whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.35, ease: CINEMATIC_EASE }}
      className={`${
        fullWidthOnMobile ? 'w-full sm:w-auto' : 'w-auto'
      } group relative min-h-[44px] cursor-pointer overflow-hidden border border-accent-primary/35 bg-transparent px-8 py-3.5 font-sans text-[11px] font-normal tracking-[0.24em] text-text-primary uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary disabled:cursor-default sm:px-9 sm:py-4 sm:text-xs`}
    >
      <span className="relative inline-block">
        {label}
        <span
          aria-hidden="true"
          className="absolute right-0 -bottom-1 left-0 h-px origin-left scale-x-0 bg-accent-hover/80 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 motion-reduce:transition-none"
        />
      </span>
    </motion.button>
  );
}
