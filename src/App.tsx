import { useState } from 'react';
import { ApplicationAndTracker } from './components/ApplicationAndTracker';
import { ErrorBoundary } from './components/ErrorBoundary';
import {
  FieldDispatchesAndContactSection,
  HeroSection,
  LittersAndCareSection,
  PhilosophySection,
  SettersShowcase,
  TestimonialsSection,
} from './components/KennelSections';
import { SetterDetailDrawer } from './components/SetterDetailDrawer';
import { TopBar } from './components/TopBar';
import { DEFAULT_LITTERS, DEFAULT_SETTERS } from './data/kennelCatalog';
import type { PlannedLitter, SetterProfile } from './types/kennel';

function AppContent() {
  const [selectedSetter, setSelectedSetter] = useState<SetterProfile | null>(null);
  const [preselectedLitter, setPreselectedLitter] = useState<PlannedLitter | null>(null);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleApplyClick = () => {
    scrollToSection('apply');
  };

  const handleInquireLitter = (litter: PlannedLitter) => {
    setPreselectedLitter(litter);
    scrollToSection('apply');
  };

  const openWaitlistCount = DEFAULT_LITTERS.reduce((sum, l) => sum + (l.openSpots || 0), 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EE] text-[#1C1917]">
      <TopBar onNavigate={scrollToSection} onApplyClick={handleApplyClick} />

      <main className="flex-1">
        <HeroSection
          openWaitlistCount={openWaitlistCount}
          onExploreSetters={() => scrollToSection('setters')}
          onApplyClick={handleApplyClick}
        />

        <PhilosophySection />

        <SettersShowcase
          setters={DEFAULT_SETTERS}
          loading={false}
          onSelectSetter={setSelectedSetter}
        />

        <LittersAndCareSection
          litters={DEFAULT_LITTERS}
          loading={false}
          onInquireLitter={handleInquireLitter}
        />

        <TestimonialsSection />

        <ApplicationAndTracker
          litters={DEFAULT_LITTERS}
          preselectedLitter={preselectedLitter}
        />

        <FieldDispatchesAndContactSection />
      </main>

      <footer className="bg-[#F7F4EE] py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534E]">
          <p className="inline-flex items-center gap-2">
            <span>© {new Date().getFullYear()} Flanagan Springs Kennel · Winchester & Sedalia, Kentucky</span>
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://www.youtube.com/watch?v=6w-53tOiOFU"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1C1917]"
            >
              YouTube Film
            </a>
            <a
              href="https://www.instagram.com/flanaganspringskennel/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1C1917]"
            >
              Instagram
            </a>
            <a
              href="https://www.flanaganspringskennel.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1C1917]"
            >
              flanaganspringskennel.com
            </a>
            <a href="mailto:flanaganspringskennel@gmail.com" className="hover:text-[#1C1917]">
              flanaganspringskennel@gmail.com
            </a>
          </div>
        </div>
      </footer>

      <SetterDetailDrawer
        setter={selectedSetter}
        onClose={() => setSelectedSetter(null)}
        onInquire={handleApplyClick}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
