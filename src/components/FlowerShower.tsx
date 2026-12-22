import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAnimationContext } from '@/providers';

type PetalKind = 'rose' | 'marigold' | 'jasmine';

interface PetalSpec {
  id: number;
  kind: PetalKind;
  leftPercent: number;
  driftX: number;
  startRotate: number;
  endRotate: number;
  scale: number;
  delay: number;
  duration: number;
}

const PETALS: readonly PetalSpec[] = Array.from({ length: 30 }, (_, index) => {
  const kinds: readonly PetalKind[] = ['rose', 'marigold', 'jasmine'];
  const kind = kinds[index % kinds.length];
  const spread = ((index * 37) % 72) + 14; // 14% - 86%, focused over the temple arch
  const driftDirection = index % 2 === 0 ? 1 : -1;
  const driftMagnitude = 16 + ((index * 13) % 28);

  return {
    id: index,
    kind,
    leftPercent: spread,
    driftX: driftDirection * driftMagnitude,
    startRotate: ((index * 47) % 140) - 70,
    endRotate: ((index * 83) % 260) - 130,
    scale: 0.78 + ((index * 11) % 35) / 100,
    delay: ((index * 7) % 12) * 0.09,
    duration: 3.1 + ((index * 5) % 13) * 0.1,
  };
});

function PetalGraphic({ kind }: { kind: PetalKind }) {
  if (kind === 'rose') {
    return (
      <svg width="16" height="20" viewBox="0 0 16 20" fill="none" aria-hidden="true">
        <path
          d="M8 1C12.2 4.2 14.8 8.8 14 13.5C13.3 17.2 10.6 19 8 19C5.4 19 2.7 17.2 2 13.5C1.2 8.8 3.8 4.2 8 1Z"
          fill="#B3243B"
        />
        <path
          d="M8 3.5C10.5 6.2 11.7 9.8 11 13.5C10.5 15.8 9.2 17.2 8 17.6"
          stroke="#D6586B"
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (kind === 'marigold') {
    return (
      <svg width="15" height="18" viewBox="0 0 15 18" fill="none" aria-hidden="true">
        <path
          d="M7.5 1C10.5 3.4 13.4 7.5 12.6 12.1C11.9 15.5 9.8 17 7.5 17C5.2 17 3.1 15.5 2.4 12.1C1.6 7.5 4.5 3.4 7.5 1Z"
          fill="#E58A17"
        />
        <path
          d="M7.5 3C9.2 5.8 10 9.6 9.2 13.6"
          stroke="#F6B93B"
          strokeOpacity="0.55"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg width="12" height="18" viewBox="0 0 12 18" fill="none" aria-hidden="true">
      <path
        d="M6 0.8C8.6 3.8 10.2 8.2 9.4 12.8C8.8 15.6 7.4 17.2 6 17.2C4.6 17.2 3.2 15.6 2.6 12.8C1.8 8.2 3.4 3.8 6 0.8Z"
        fill="#FFFDF6"
        stroke="#E4D7BA"
        strokeWidth="0.7"
      />
    </svg>
  );
}

export interface FlowerShowerProps {
  active: boolean;
}

export function FlowerShower({ active }: FlowerShowerProps) {
  const { prefersReducedMotion } = useAnimationContext();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!active || prefersReducedMotion) return;
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 4800);
    return () => window.clearTimeout(timer);
  }, [active, prefersReducedMotion]);

  if (!visible || prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-30 h-[100svh] overflow-hidden"
    >
      {PETALS.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{
            y: -36,
            x: 0,
            opacity: 0,
            rotate: petal.startRotate,
            scale: petal.scale,
          }}
          animate={{
            y: '68svh',
            x: [0, petal.driftX, petal.driftX * 0.45],
            opacity: [0, 0.95, 0.9, 0],
            rotate: petal.endRotate,
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            ease: [0.32, 0.04, 0.58, 0.96],
          }}
          style={{ left: `${petal.leftPercent}%` }}
          className="absolute top-0 will-change-transform"
        >
          <PetalGraphic kind={petal.kind} />
        </motion.div>
      ))}
    </div>
  );
}
