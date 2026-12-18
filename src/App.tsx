import { lazy, Suspense } from 'react';
import { AppProviders } from '@/providers';
import { GlobalLayout, MainLayout } from '@/layouts';
import { LoadingScreen } from '@/components';

const GateScreen = lazy(() => import('@/sections/GateScreen'));
const HeroSection = lazy(() => import('@/sections/HeroSection'));
const OpenCardSection = lazy(() => import('@/sections/OpenCardSection'));
const FamiliesSection = lazy(() => import('@/sections/FamiliesSection'));
const WeddingSection = lazy(() => import('@/sections/WeddingSection'));
const ReceptionSection = lazy(() => import('@/sections/ReceptionSection'));
const GuestGuideSection = lazy(() => import('@/sections/GuestGuideSection'));
const PlacesToExploreSection = lazy(() => import('@/sections/PlacesToExploreSection'));
const GallerySection = lazy(() => import('@/sections/GallerySection'));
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

  return (
    <AppProviders>
      <GlobalLayout loadingScreen={showHome ? <LoadingScreen /> : undefined}>
        <MainLayout>
          {showHome ? (
            <>
              <Suspense fallback={<SectionFallback />}>
                <GateScreen />
              </Suspense>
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
                <WeddingSection />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <ReceptionSection />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <GuestGuideSection />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <PlacesToExploreSection />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <GallerySection />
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
