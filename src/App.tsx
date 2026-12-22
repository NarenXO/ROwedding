import { lazy, Suspense, useState } from 'react';
import { AppProviders } from '@/providers';
import { GlobalLayout, MainLayout } from '@/layouts';
import { EnvelopeIntro, FlowerShower, LoadingScreen } from '@/components';

const HeroSection = lazy(() => import('@/sections/HeroSection'));
const OpenCardSection = lazy(() => import('@/sections/OpenCardSection'));
const FamiliesSection = lazy(() => import('@/sections/FamiliesSection'));
const EventsSection = lazy(() => import('@/sections/EventsSection'));
const VenueSection = lazy(() => import('@/sections/VenueSection'));
const ContactSection = lazy(() => import('@/sections/ContactSection'));
const ThankYouSection = lazy(() => import('@/sections/ThankYouSection'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

const SectionFallback = () => <div className="min-h-[50dvh] w-full bg-bg-primary" aria-hidden="true" />;

const isRootPath = (): boolean => {
  if (typeof window === 'undefined') return true;
  const pathname = window.location.pathname;
  return pathname === '/' || pathname === '/index.html';
};

export function App() {
  const showHome = isRootPath();
  const [showFlowerShower, setShowFlowerShower] = useState(false);

  return (
    <AppProviders>
      <GlobalLayout loadingScreen={showHome ? <LoadingScreen /> : undefined}>
        {showHome && <EnvelopeIntro onComplete={() => setShowFlowerShower(true)} />}
        {showHome && <FlowerShower active={showFlowerShower} />}
        <MainLayout>
          {showHome ? (
            <>
              <Suspense fallback={<SectionFallback />}>
                <HeroSection />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <OpenCardSection />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <FamiliesSection />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <EventsSection />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <VenueSection />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <ContactSection />
              </Suspense>
            </>
          ) : (
            <Suspense fallback={<SectionFallback />}>
              <NotFoundPage />
            </Suspense>
          )}
        </MainLayout>
        {showHome && (
          <Suspense fallback={<SectionFallback />}>
            <ThankYouSection />
          </Suspense>
        )}
      </GlobalLayout>
    </AppProviders>
  );
}

export default App;
