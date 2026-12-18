import { lazy, Suspense } from 'react';
import { AppProviders } from '@/providers';
import { GlobalLayout, MainLayout } from '@/layouts';
import { LoadingScreen } from '@/components';

const HeroSection = lazy(() => import('@/sections/HeroSection'));
const InvitationSection = lazy(() => import('@/sections/InvitationSection'));
const CoupleStorySection = lazy(() => import('@/sections/CoupleStorySection'));
const CountdownSection = lazy(() => import('@/sections/CountdownSection'));
const EventsSection = lazy(() => import('@/sections/EventsSection'));
const VenueSection = lazy(() => import('@/sections/VenueSection'));
const GallerySection = lazy(() => import('@/sections/GallerySection'));
const QRSection = lazy(() => import('@/sections/QRSection'));
const FooterSection = lazy(() => import('@/sections/FooterSection'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

const SectionFallback = () => <div className="min-h-dvh w-full bg-bg-primary" aria-hidden="true" />;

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
                <CoupleStorySection />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <CountdownSection />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <EventsSection />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <VenueSection />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <GallerySection />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <QRSection />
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
            <FooterSection />
          </Suspense>
        )}
      </GlobalLayout>
    </AppProviders>
  );
}

export default App;
