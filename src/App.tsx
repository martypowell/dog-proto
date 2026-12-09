import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  type Timestamp,
} from 'firebase/firestore';
import { useCallback, useEffect, useState } from 'react';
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
import {
  auth,
  checkIsBreederAdmin,
  db,
  handleFirestoreError,
  OperationType,
} from './lib/firebase';
import type { PlannedLitter, PuppyApplication, SetterProfile } from './types/kennel';

function toMillis(val: unknown): number {
  if (val && typeof val === 'object' && 'toMillis' in val) {
    return (val as Timestamp).toMillis();
  }
  return Date.now();
}

function AppContent() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const [setters, setSetters] = useState<SetterProfile[]>(DEFAULT_SETTERS);
  const [litters, setLitters] = useState<PlannedLitter[]>(DEFAULT_LITTERS);
  const [hasLiveCatalog, setHasLiveCatalog] = useState(false);
  const [loadingCatalog, setLoadingCatalog] = useState(true);

  const [allApplications, setAllApplications] = useState<PuppyApplication[]>([]);

  const [selectedSetter, setSelectedSetter] = useState<SetterProfile | null>(null);
  const [preselectedLitter, setPreselectedLitter] = useState<PlannedLitter | null>(null);
  const [activeTab, setActiveTab] = useState<'apply' | 'breeder'>('apply');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      const adminStatus = await checkIsBreederAdmin(nextUser);
      setIsAdmin(adminStatus);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const loadPublicCatalog = useCallback(async () => {
    setLoadingCatalog(true);
    try {
      const [settersSnap, littersSnap] = await Promise.all([
        getDocs(query(collection(db, 'setters'), orderBy('sortOrder', 'asc'), limit(20))),
        getDocs(query(collection(db, 'litters'), limit(20))),
      ]);

      const liveSetters = settersSnap.docs.map((d) => d.data() as SetterProfile);
      const liveLitters = littersSnap.docs.map((d) => d.data() as PlannedLitter);

      setSetters(liveSetters.length > 0 ? liveSetters : DEFAULT_SETTERS);
      setLitters(liveLitters.length > 0 ? liveLitters : DEFAULT_LITTERS);
      setHasLiveCatalog(liveSetters.length > 0 || liveLitters.length > 0);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'setters+litters');
    } finally {
      setLoadingCatalog(false);
    }
  }, []);

  useEffect(() => {
    loadPublicCatalog();
  }, [loadPublicCatalog]);

  const uid = user?.uid ?? null;
  useEffect(() => {
    if (!authReady || !uid || !isAdmin) {
      setAllApplications([]);
      return;
    }

    const q = query(collection(db, 'applications'), limit(50));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const docs = snapshot.docs
          .map((d) => {
            const raw = d.data();
            return {
              id: d.id,
              applicantUid: raw.applicantUid,
              applicantName: raw.applicantName,
              applicantEmail: raw.applicantEmail,
              phone: raw.phone,
              cityState: raw.cityState,
              preferredLitterId: raw.preferredLitterId,
              preferredLitterLabel: raw.preferredLitterLabel,
              huntingFocus: raw.huntingFocus,
              preferredSex: raw.preferredSex,
              yardFencing: raw.yardFencing,
              experienceNotes: raw.experienceNotes,
              status: raw.status,
              breederNotes: raw.breederNotes ?? '',
              createdAtMs: toMillis(raw.createdAt),
              updatedAtMs: toMillis(raw.updatedAt),
            } as PuppyApplication;
          })
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
        setAllApplications(docs);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'applications');
      }
    );

    return unsubscribe;
  }, [authReady, uid, isAdmin]);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleApplyClick = () => {
    setActiveTab('apply');
    scrollToSection('apply');
  };

  const handleInquireLitter = (litter: PlannedLitter) => {
    setPreselectedLitter(litter);
    setActiveTab('apply');
    scrollToSection('apply');
  };

  const openWaitlistCount = litters.reduce((sum, l) => sum + (l.openSpots || 0), 0);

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
          setters={setters}
          loading={loadingCatalog}
          onSelectSetter={setSelectedSetter}
        />

        <LittersAndCareSection
          litters={litters}
          loading={loadingCatalog}
          onInquireLitter={handleInquireLitter}
        />

        <TestimonialsSection />

        <ApplicationAndTracker
          user={user}
          authReady={authReady}
          isAdmin={isAdmin}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          litters={litters}
          hasLiveCatalog={hasLiveCatalog}
          preselectedLitter={preselectedLitter}
          allApplications={allApplications}
          onCatalogUpdated={loadPublicCatalog}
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
