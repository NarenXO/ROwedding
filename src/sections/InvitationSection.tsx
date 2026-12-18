import { CinematicReveal, CinematicSectionFlow, HairlineDivider } from '@/components';

interface EventItemProps {
  title: string;
  date: string;
  time?: string;
  venueLines: readonly string[];
}

function EventItem({ title, date, time, venueLines }: EventItemProps) {
  return (
    <CinematicReveal className="flex flex-col items-center text-center">
      <h3 className="font-display text-2xl font-normal tracking-[0.08em] text-accent-hover sm:text-[1.75rem]">
        {title}
      </h3>

      <p className="mt-5 font-sans text-xs font-light tracking-[0.22em] text-text-primary uppercase sm:text-[13px]">
        {date}
      </p>

      {time && (
        <p className="mt-2 font-sans text-xs font-light tracking-[0.16em] text-text-secondary sm:text-[13px]">
          {time}
        </p>
      )}

      <div className="mt-5 flex flex-col items-center space-y-1 font-display text-base leading-relaxed tracking-[0.04em] text-text-secondary sm:text-lg">
        {venueLines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </div>
    </CinematicReveal>
  );
}

export default function InvitationSection() {
  return (
    <CinematicSectionFlow
      id="invitation"
      ariaLabelledBy="invitation-heading"
      parallaxOffset={16}
      className="relative w-full px-6 py-20 sm:px-10 sm:py-28 md:py-36"
    >
      <div className="mx-auto flex w-full max-w-[700px] flex-col items-center text-center">
        {/* Top Hairline Divider */}
        <CinematicReveal className="w-full">
          <HairlineDivider variant="wide" />
        </CinematicReveal>

        {/* Section Heading */}
        <CinematicReveal delay={0.06} className="mt-12 sm:mt-14">
          <h2
            id="invitation-heading"
            className="font-sans text-[11px] font-light tracking-[0.28em] text-accent-primary uppercase sm:text-xs"
          >
            Wedding Invitation
          </h2>
        </CinematicReveal>

        {/* Invitation Copy */}
        <CinematicReveal delay={0.12} className="mt-9 sm:mt-11">
          <p className="font-display text-lg font-normal italic tracking-[0.04em] text-text-secondary sm:text-xl">
            Together with our families,
          </p>
        </CinematicReveal>

        <CinematicReveal delay={0.16} className="mt-6 sm:mt-8">
          <p className="font-display text-xl leading-[1.75] font-normal tracking-[0.03em] text-text-primary sm:text-2xl sm:leading-[1.8]">
            we warmly invite you
            <br />
            to celebrate our wedding
            <br />
            and share in our joy.
          </p>
        </CinematicReveal>

        {/* Heart Ornament */}
        <CinematicReveal delay={0.1} className="my-9 sm:my-11">
          <span
            aria-hidden="true"
            className="block text-base font-light text-accent-primary sm:text-lg"
          >
            ♡
          </span>
        </CinematicReveal>

        {/* Couple Names */}
        <CinematicReveal delay={0.12} className="flex flex-col items-center">
          <p className="font-display text-[clamp(2.125rem,6.5vw,3.125rem)] leading-[1.15] font-normal tracking-[0.06em] text-text-primary">
            Rahul R
          </p>
          <span className="my-3 font-display text-sm italic tracking-[0.18em] text-text-muted sm:my-4 sm:text-base">
            and
          </span>
          <p className="font-display text-[clamp(2.125rem,6.5vw,3.125rem)] leading-[1.15] font-normal tracking-[0.06em] text-text-primary">
            Oviya S
          </p>
        </CinematicReveal>

        {/* Bottom Hairline Divider */}
        <CinematicReveal className="mt-14 w-full sm:mt-16">
          <HairlineDivider variant="wide" />
        </CinematicReveal>

        {/* Wedding Events Block */}
        <CinematicReveal className="mt-20 sm:mt-24">
          <h2 className="font-sans text-[11px] font-light tracking-[0.28em] text-accent-primary uppercase sm:text-xs">
            Wedding Events
          </h2>
        </CinematicReveal>

        <div className="mt-12 flex w-full flex-col items-center space-y-12 sm:mt-14 sm:space-y-14">
          <EventItem
            title="Engagement"
            date="17 February 2027"
            time="5:00 PM – 6:30 PM"
            venueLines={['Sam Mahal', 'Ambattur', 'Chennai']}
          />

          <CinematicReveal className="w-full">
            <HairlineDivider variant="short" />
          </CinematicReveal>

          <EventItem
            title="Wedding"
            date="18 February 2027"
            time="10:00 AM – 12:00 PM"
            venueLines={['Sam Mahal', 'Ambattur', 'Chennai']}
          />

          <CinematicReveal className="w-full">
            <HairlineDivider variant="short" />
          </CinematicReveal>

          <EventItem
            title="Reception"
            date="21 February 2027"
            venueLines={['Venue & Time', 'Coming Soon']}
          />
        </div>
      </div>
    </CinematicSectionFlow>
  );
}
