import { useCallback, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { CinematicReveal, HairlineDivider } from '@/components';
import { SITE_CONTENT } from '@/data/content';

export default function WeddingSection() {
  const { weddingSection, venue } = SITE_CONTENT;
  const [copied, setCopied] = useState(false);

  const handleDirections = useCallback(() => {
    window.open(venue.mapsUrl, '_blank', 'noopener,noreferrer');
  }, [venue.mapsUrl]);

  const handleShare = useCallback(async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: venue.share.title, text: venue.share.text, url });
        return;
      } catch {
        // Ignore abort
      }
    }
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  }, [venue.share.text, venue.share.title]);

  return (
    <section
      id="wedding"
      aria-labelledby="wedding-heading"
      className="relative flex w-full justify-center overflow-hidden bg-[#FBF4E4] px-4 py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[14vh] bg-gradient-to-b from-[#F5E8CE] to-transparent"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-[478px] flex-col items-center rounded-3xl border border-accent-primary/30 bg-bg-elevated/95 px-6 py-12 text-center shadow-[var(--shadow-soft)]">
        <CinematicReveal>
          <h2
            id="wedding-heading"
            className="font-display text-3xl font-semibold tracking-[-0.02em] text-text-primary"
          >
            {weddingSection.eyebrow}
          </h2>
          <p className="mt-1 font-sans text-[11px] tracking-[0.22em] text-text-muted uppercase">
            {weddingSection.cityLine}
          </p>
        </CinematicReveal>

        {/* Frosted Event Card: big date badge left, rows right */}
        <CinematicReveal delay={0.08} className="mt-7 w-full">
          <div className="flex items-center gap-4 rounded-2xl border border-accent-primary/30 bg-bg-primary/80 p-5 shadow-[var(--shadow-soft)]">
            <div className="flex h-20 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border border-accent-primary/40 bg-bg-elevated shadow-[var(--shadow-soft)]">
              <span className="font-display text-2xl leading-none font-semibold text-maroon-primary">
                {weddingSection.dateBadgeDay}
              </span>
              <span className="mt-1 font-sans text-[9px] font-medium tracking-[0.22em] text-text-secondary uppercase">
                {weddingSection.dateBadgeMonth}
              </span>
            </div>

            <div className="flex-1 divide-y divide-border-subtle text-left">
              {weddingSection.events.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-2.5">
                  <div className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="text-sm text-accent-primary">
                      {item.icon}
                    </span>
                    <div>
                      <p className="font-display text-lg leading-tight font-semibold text-text-primary">
                        {item.title}
                      </p>
                      <p className="mt-1 font-sans text-xs font-medium leading-relaxed tracking-[0.04em] text-text-secondary sm:text-sm">
                        {item.time}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CinematicReveal>

        <HairlineDivider variant="short" className="my-8" />

        {/* Venue Card */}
        <CinematicReveal delay={0.14} className="w-full">
          <div className="rounded-2xl border border-accent-primary/30 bg-bg-primary/85 p-6 shadow-[var(--shadow-soft)]">
            <p className="font-sans text-[10px] font-medium tracking-[0.24em] text-accent-hover uppercase">
              {venue.venueLabel}
            </p>
            <h3 className="mt-2 font-display text-2xl font-medium text-text-primary">
              {venue.addressLines[0]}
            </h3>
            <p className="mt-1 font-sans text-xs text-text-secondary">
              {venue.addressLines.slice(1).join(', ')}
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={handleDirections}
                className="min-h-[44px] cursor-pointer rounded-full bg-maroon-primary px-6 py-2.5 font-sans text-[11px] font-medium tracking-[0.2em] text-bg-primary uppercase transition-opacity duration-300 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon-primary"
              >
                {venue.actions.directions} →
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="min-h-[44px] cursor-pointer rounded-full border border-maroon-primary/35 bg-transparent px-6 py-2.5 font-sans text-[11px] font-medium tracking-[0.2em] text-maroon-primary uppercase transition-colors duration-300 hover:bg-maroon-primary/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon-primary"
              >
                {copied ? 'Link Copied' : venue.actions.share}
              </button>
            </div>
          </div>
        </CinematicReveal>

        {/* Embedded Google Map */}
        <CinematicReveal delay={0.18} className="mt-6 w-full">
          <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-accent-primary/30 bg-bg-surface p-1.5 shadow-[var(--shadow-soft)]">
            <iframe
              title={venue.mapTitle}
              src={venue.embedUrl}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full rounded-xl border-0"
            />
          </div>
        </CinematicReveal>

        {/* QR Code */}
        <CinematicReveal delay={0.22} className="mt-7 flex flex-col items-center">
          <div className="rounded-2xl border border-accent-primary/35 bg-bg-elevated p-3 shadow-[var(--shadow-soft)]">
            <QRCodeSVG
              value={venue.mapsUrl}
              size={96}
              bgColor="transparent"
              fgColor="#3D161E"
              level="M"
              title={venue.qrTitle}
            />
          </div>
          <p className="mt-2.5 font-sans text-[10px] tracking-[0.22em] text-text-muted uppercase">
            {venue.qrCaption}
          </p>
        </CinematicReveal>
      </div>
    </section>
  );
}
