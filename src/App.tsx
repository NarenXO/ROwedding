import { lazy, Suspense } from 'react';
import { AppProviders } from '@/providers';
import { GlobalLayout, MainLayout } from '@/layouts';
import { EnvelopeIntro, LoadingScreen } from '@/components';

const HeroSection = lazy(() => import('@/sections/HeroSection'));
const InvitationSection = lazy(() => import('@/sections/InvitationSection'));
const CountdownSection = lazy(() => import('@/sections/CountdownSection'));
const EventsSection = lazy(() => import('@/sections/EventsSection'));
const GallerySection = lazy(() => import('@/sections/GallerySection'));
const OutfitsSection = lazy(() => import('@/sections/OutfitsSection'));
const VenueSection = lazy(() => import('@/sections/VenueSection'));
const ThankYouSection = lazy(() => import('@/sections/ThankYouSection'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

const SectionFallback = () => <div className="min-h-[50dvh] w-full bg-[#8A2B2B]" aria-hidden="true" />;

const isRootPath = (): boolean => {
  if (typeof window === 'undefined') return true;
  const pathname = window.location.pathname;
  return pathname === '/' || pathname === '/index.html';
};

export function App() {
  const showHome = isRootPath();

  return (
    <AppProviders>
      <GlobalLayout loadingScreen={showHome ? <LoadingScreen /> : undefined}>
        {showHome && <EnvelopeIntro />}
        <MainLayout>
          {showHome ? (
            <>
              <Suspense fallback={<SectionFallback />}>
                <HeroSection />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <InvitationSection />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <CountdownSection />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <EventsSection />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <GallerySection />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <OutfitsSection />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <VenueSection />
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
