import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CINEMATIC_EASE, CinematicReveal } from '@/components';
import { GOUACHE_ART } from '@/data/assets';
import { useAnimationContext } from '@/providers';

const EVENT_TABS = [
  {
    id: '17-feb',
    tabLabel: '17 FEB',
    title: 'Engagement',
    time: '5:00 PM – 6:30 PM',
    venue: 'Sam Mahal, Ambattur, Chennai',
    art: GOUACHE_ART.leaves,
  },
  {
    id: '18-feb',
    tabLabel: '18 FEB',
    title: 'Muhurtham',
    time: '10:00 AM – 12:00 PM',
    venue: 'Sam Mahal, Ambattur, Chennai',
    art: GOUACHE_ART.mandapam,
  },
  {
    id: '21-feb',
    tabLabel: '21 FEB',
    title: 'Reception',
    time: 'Time and venue to be announced',
    venue: 'Chennai',
    art: GOUACHE_ART.lampKolam,
  },
] as const;

export default function EventsSection() {
  const { prefersReducedMotion } = useAnimationContext();
  const [activeTabId, setActiveTabId] = useState<string>(EVENT_TABS[0].id);

  const activeEvent = EVENT_TABS.find((t) => t.id === activeTabId) ?? EVENT_TABS[0];

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="relative flex w-full justify-center overflow-hidden bg-[#6E1F22] px-6 py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[14vh] bg-gradient-to-b from-[#8A2B2B] to-transparent"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[478px] flex-col items-center text-center">
        <CinematicReveal>
          <h2
            id="events-heading"
            className="font-sans text-[11px] font-medium tracking-[0.28em] text-[#C9A24B] uppercase"
          >
            Schedule of Events
          </h2>
        </CinematicReveal>

        {/* Pill Tabs */}
        <div role="tablist" aria-label="Wedding event dates" className="mt-8 flex gap-3">
          {EVENT_TABS.map((tab) => {
            const isSelected = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveTabId(tab.id)}
                className={`min-h-[44px] cursor-pointer rounded-full border px-5 py-2 font-sans text-[11px] font-medium tracking-[0.2em] uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24B] ${
                  isSelected
                    ? 'border-[#EADCC0] bg-[#EADCC0] text-[#6E1F22]'
                    : 'border-[#C9A24B]/60 bg-transparent text-[#EADCC0] hover:border-[#EADCC0]'
                }`}
              >
                {tab.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Cross-fading Illustration + Details */}
        <div className="mt-10 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeEvent.id}
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: CINEMATIC_EASE }}
              className="flex flex-col items-center"
            >
              <img
                src={activeEvent.art.webp}
                alt={activeEvent.art.alt}
                loading="lazy"
                className="h-44 w-auto object-contain"
              />
              <h3 className="mt-6 font-display text-[28px] font-normal text-[#EADCC0]">
                {activeEvent.title}
              </h3>
              <p className="mt-2 font-sans text-[13px] tracking-[0.14em] text-[#C9A24B] uppercase">
                {activeEvent.time}
              </p>
              <p className="mt-2 font-sans text-[13px] text-[#CDBB9C]">{activeEvent.venue}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
