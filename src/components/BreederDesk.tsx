import {
  collection,
  doc,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { Check, Plus, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { DEFAULT_LITTERS, DEFAULT_SETTERS } from '../data/kennelCatalog';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  BLUEPRINT_LIMITS,
  type ApplicationStatus,
  type KennelLocation,
  type LitterStatus,
  type PlannedLitter,
  type PuppyApplication,
} from '../types/kennel';

interface BreederDeskProps {
  applications: PuppyApplication[];
  litters: PlannedLitter[];
  hasLiveCatalog: boolean;
  onCatalogUpdated: () => void;
}

const APPLICATION_STATUSES: ApplicationStatus[] = [
  'Submitted',
  'Under Review',
  'Waitlist Confirmed',
  'Matched',
  'Archived',
];

const LITTER_STATUSES: LitterStatus[] = ['Planning', 'Confirmed', 'Expecting', 'Puppies Home'];

export function BreederDesk({
  applications,
  litters,
  hasLiveCatalog,
  onCatalogUpdated,
}: BreederDeskProps) {
  const [subTab, setSubTab] = useState<'queue' | 'litters'>('queue');
  const [statusFilter, setStatusFilter] = useState<'All' | ApplicationStatus>('All');
  const [savingAppId, setSavingAppId] = useState<string | null>(null);
  const [draftStatuses, setDraftStatuses] = useState<Record<string, ApplicationStatus>>({});
  const [draftNotes, setDraftNotes] = useState<Record<string, string>>({});
  const [publishingDefaults, setPublishingDefaults] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Add/update litter form state
  const [litterTitle, setLitterTitle] = useState('');
  const [sireName, setSireName] = useState('');
  const [damName, setDamName] = useState('');
  const [seasonLabel, setSeasonLabel] = useState('');
  const [expectedDate, setExpectedDate] = useState('');
  const [kennelLocation, setKennelLocation] = useState<KennelLocation>('Winchester, KY');
  const [litterStatus, setLitterStatus] = useState<LitterStatus>('Planning');
  const [waitlistCapacity, setWaitlistCapacity] = useState(8);
  const [openSpots, setOpenSpots] = useState(6);
  const [breedingNotes, setBreedingNotes] = useState('');
  const [savingLitter, setSavingLitter] = useState(false);

  const visibleApps =
    statusFilter === 'All'
      ? applications
      : applications.filter((app) => app.status === statusFilter);

  const handlePublishDefaults = async () => {
    setPublishingDefaults(true);
    setFeedback(null);
    try {
      const batch = writeBatch(db);
      for (const setter of DEFAULT_SETTERS) {
        const { isCatalogFallback: _ignore, ...payload } = setter;
        batch.set(doc(db, 'setters', setter.id), {
          ...payload,
          updatedAt: serverTimestamp(),
        });
      }
      for (const litter of DEFAULT_LITTERS) {
        const { isCatalogFallback: _ignore, ...payload } = litter;
        batch.set(doc(db, 'litters', litter.id), {
          ...payload,
          updatedAt: serverTimestamp(),
        });
      }
      await batch.commit();
      setFeedback('Published default setter roster and planned litters to the live database.');
      onCatalogUpdated();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'setters+litters');
    } finally {
      setPublishingDefaults(false);
    }
  };

  const handleSaveApplicationReview = async (app: PuppyApplication) => {
    const nextStatus = draftStatuses[app.id] ?? app.status;
    const nextNotes = (draftNotes[app.id] ?? app.breederNotes)
      .trim()
      .slice(0, BLUEPRINT_LIMITS.breederNotesMax);

    setSavingAppId(app.id);
    setFeedback(null);
    try {
      await updateDoc(doc(db, 'applications', app.id), {
        status: nextStatus,
        breederNotes: nextNotes,
        preferredLitterId: app.preferredLitterId,
        preferredLitterLabel: app.preferredLitterLabel,
        updatedAt: serverTimestamp(),
      });
      setFeedback(`Updated application for ${app.applicantName} to "${nextStatus}".`);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `applications/${app.id}`);
    } finally {
      setSavingAppId(null);
    }
  };

  const handleCreateLitter = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = litterTitle.trim().slice(0, BLUEPRINT_LIMITS.litterTitleMax);
    const cleanNotes = breedingNotes.trim().slice(0, BLUEPRINT_LIMITS.litterNotesMax);
    if (cleanTitle.length < BLUEPRINT_LIMITS.litterTitleMin || cleanNotes.length < 5) {
      setFeedback('Please enter a litter title and breeding notes (at least 5 characters).');
      return;
    }

    const slug = cleanTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 40);
    const id = `${slug || 'litter'}-${Date.now().toString(36)}`;

    setSavingLitter(true);
    setFeedback(null);
    try {
      await setDoc(doc(collection(db, 'litters'), id), {
        id,
        title: cleanTitle,
        sireName: sireName.trim().slice(0, 80) || 'TBD Sire',
        damName: damName.trim().slice(0, 80) || 'TBD Dam',
        seasonLabel: seasonLabel.trim().slice(0, 60) || 'Upcoming Season',
        expectedDate: expectedDate.trim().slice(0, 60) || 'Projected Date TBD',
        kennelLocation,
        status: litterStatus,
        waitlistCapacity: Math.max(1, Math.min(30, Number(waitlistCapacity) || 8)),
        openSpots: Math.max(
          0,
          Math.min(Math.max(1, Number(waitlistCapacity) || 8), Number(openSpots) || 0)
        ),
        breedingNotes: cleanNotes,
        updatedAt: serverTimestamp(),
      });
      setLitterTitle('');
      setSireName('');
      setDamName('');
      setSeasonLabel('');
      setExpectedDate('');
      setBreedingNotes('');
      setFeedback(`Added "${cleanTitle}" to planned litters.`);
      onCatalogUpdated();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `litters/${id}`);
    } finally {
      setSavingLitter(false);
    }
  };

  const handleUpdateLitterSpots = async (litter: PlannedLitter, delta: number) => {
    if (litter.isCatalogFallback) {
      setFeedback('Publish the default catalog to the database first before editing spots.');
      return;
    }
    const nextOpen = Math.max(0, Math.min(litter.waitlistCapacity, litter.openSpots + delta));
    try {
      await updateDoc(doc(db, 'litters', litter.id), {
        openSpots: nextOpen,
        updatedAt: serverTimestamp(),
      });
      onCatalogUpdated();
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `litters/${litter.id}`);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E6E0D4]">
        <div>
          <h3 className="font-serif text-2xl font-medium text-[#1C1917]">Breeder Desk</h3>
          <p className="text-sm text-[#57534E]">
            Review puppy waitlist inquiries and manage planned Kentucky litters.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!hasLiveCatalog && (
            <button
              type="button"
              onClick={handlePublishDefaults}
              disabled={publishingDefaults}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border border-[#78350F] text-[#78350F] bg-[#FBF9F5] hover:bg-[#EBE6DF] transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${publishingDefaults ? 'animate-spin' : ''}`} />
              {publishingDefaults ? 'Publishing...' : 'Publish Default Roster & Litters'}
            </button>
          )}
          <div className="inline-flex p-1 bg-[#EBE6DF] border border-[#E6E0D4]">
            <button
              type="button"
              onClick={() => setSubTab('queue')}
              className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                subTab === 'queue' ? 'bg-[#FBF9F5] text-[#1C1917]' : 'text-[#57534E]'
              }`}
            >
              Waitlist Queue ({applications.length})
            </button>
            <button
              type="button"
              onClick={() => setSubTab('litters')}
              className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                subTab === 'litters' ? 'bg-[#FBF9F5] text-[#1C1917]' : 'text-[#57534E]'
              }`}
            >
              Manage Litters ({litters.length})
            </button>
          </div>
        </div>
      </div>

      {feedback && (
        <div
          role="status"
          className="px-4 py-3 text-sm bg-[#14532D]/10 border border-[#14532D]/30 text-[#14532D]"
        >
          {feedback}
        </div>
      )}

      {subTab === 'queue' ? (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            {(['All', ...APPLICATION_STATUSES] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                  statusFilter === status
                    ? 'bg-[#14532D] text-[#FBF9F5] border-[#14532D]'
                    : 'bg-[#FBF9F5] text-[#57534E] border-[#E6E0D4] hover:text-[#1C1917]'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {visibleApps.length === 0 ? (
            <div className="bg-[#FBF9F5] border border-[#E6E0D4] p-10 text-center">
              <p className="font-serif text-xl text-[#1C1917]">No applications in this stage.</p>
              <p className="mt-1 text-sm text-[#57534E]">
                Submitted puppy inquiries will appear here immediately for breeder review.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {visibleApps.map((app) => {
                const currentStatus = draftStatuses[app.id] ?? app.status;
                const currentNotes = draftNotes[app.id] ?? app.breederNotes;
                return (
                  <div
                    key={app.id}
                    className="bg-[#FBF9F5] border border-[#E6E0D4] p-6 space-y-4"
                  >
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 border-b border-[#E6E0D4]">
                      <div>
                        <div className="text-xs text-[#57534E] flex flex-wrap items-center gap-2 mb-1">
                          <span className="font-medium text-[#78350F]">{app.status}</span>
                          <span aria-hidden="true">·</span>
                          <span>{app.preferredLitterLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            Submitted {new Date(app.createdAtMs).toLocaleDateString()}
                          </span>
                        </div>
                        <h4 className="font-serif text-xl font-medium text-[#1C1917]">
                          {app.applicantName}
                        </h4>
                        <p className="text-sm text-[#57534E] tabular-nums">
                          {app.applicantEmail} · {app.phone} · {app.cityState}
                        </p>
                      </div>

                      <div className="text-xs text-[#57534E] md:text-right space-y-1">
                        <div>Focus: {app.huntingFocus}</div>
                        <div>Preference: {app.preferredSex}</div>
                        <div>Yard: {app.yardFencing}</div>
                      </div>
                    </div>

                    <p className="text-sm text-[#1C1917]/90 leading-relaxed">
                      {app.experienceNotes}
                    </p>

                    <div className="pt-4 border-t border-[#E6E0D4] grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                      <div className="md:col-span-3">
                        <label className="block text-xs uppercase tracking-wider text-[#57534E] mb-1.5">
                          Application Status
                        </label>
                        <select
                          value={currentStatus}
                          onChange={(e) =>
                            setDraftStatuses((prev) => ({
                              ...prev,
                              [app.id]: e.target.value as ApplicationStatus,
                            }))
                          }
                          className="w-full px-3 py-2 text-sm bg-[#F7F4EE] border border-[#E6E0D4] text-[#1C1917]"
                        >
                          {APPLICATION_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="md:col-span-7">
                        <label className="block text-xs uppercase tracking-wider text-[#57534E] mb-1.5">
                          Breeder Note (Visible to Applicant)
                        </label>
                        <input
                          type="text"
                          value={currentNotes}
                          maxLength={BLUEPRINT_LIMITS.breederNotesMax}
                          onChange={(e) =>
                            setDraftNotes((prev) => ({ ...prev, [app.id]: e.target.value }))
                          }
                          placeholder="e.g., Spoke by phone; confirmed for Spring 2027 male preference"
                          className="w-full px-3 py-2 text-sm bg-[#F7F4EE] border border-[#E6E0D4] text-[#1C1917]"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <button
                          type="button"
                          onClick={() => handleSaveApplicationReview(app)}
                          disabled={savingAppId === app.id}
                          className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium bg-[#14532D] text-[#FBF9F5] hover:bg-[#14532D]/90 transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
                        >
                          <Check className="w-4 h-4" />
                          {savingAppId === app.id ? 'Saving...' : 'Save'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <h4 className="font-serif text-xl font-medium text-[#1C1917]">Active & Planned Litters</h4>
            {litters.map((litter) => (
              <div
                key={litter.id}
                className="bg-[#FBF9F5] border border-[#E6E0D4] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <p className="text-xs text-[#78350F]">
                    {litter.seasonLabel} · {litter.status} · {litter.kennelLocation}
                  </p>
                  <p className="font-serif text-lg font-medium text-[#1C1917]">{litter.title}</p>
                  <p className="text-xs text-[#57534E] tabular-nums mt-0.5">
                    {litter.openSpots} of {litter.waitlistCapacity} spots open
                    {litter.isCatalogFallback ? ' (Catalog Preview)' : ''}
                  </p>
                </div>
                {!litter.isCatalogFallback && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleUpdateLitterSpots(litter, -1)}
                      className="px-3 py-1.5 text-xs font-medium border border-[#E6E0D4] bg-[#F7F4EE] hover:bg-[#EBE6DF] cursor-pointer"
                    >
                      -1 Spot
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateLitterSpots(litter, 1)}
                      className="px-3 py-1.5 text-xs font-medium border border-[#E6E0D4] bg-[#F7F4EE] hover:bg-[#EBE6DF] cursor-pointer"
                    >
                      +1 Spot
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          <form
            onSubmit={handleCreateLitter}
            className="lg:col-span-6 bg-[#FBF9F5] border border-[#E6E0D4] p-6 space-y-4"
          >
            <h4 className="font-serif text-xl font-medium text-[#1C1917]">
              Add New Planned Litter
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-[#57534E] mb-1">
                  Pairing Title
                </label>
                <input
                  type="text"
                  required
                  maxLength={BLUEPRINT_LIMITS.litterTitleMax}
                  value={litterTitle}
                  onChange={(e) => setLitterTitle(e.target.value)}
                  placeholder="e.g., Boone × Clover Autumn Pairing"
                  className="w-full px-3 py-2 text-sm bg-[#F7F4EE] border border-[#E6E0D4]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#57534E] mb-1">
                  Sire
                </label>
                <input
                  type="text"
                  required
                  maxLength={80}
                  value={sireName}
                  onChange={(e) => setSireName(e.target.value)}
                  placeholder="Boone (70 lb Orange Belton)"
                  className="w-full px-3 py-2 text-sm bg-[#F7F4EE] border border-[#E6E0D4]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#57534E] mb-1">
                  Dam
                </label>
                <input
                  type="text"
                  required
                  maxLength={80}
                  value={damName}
                  onChange={(e) => setDamName(e.target.value)}
                  placeholder="Clover (52 lb Chestnut Belton)"
                  className="w-full px-3 py-2 text-sm bg-[#F7F4EE] border border-[#E6E0D4]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#57534E] mb-1">
                  Season
                </label>
                <input
                  type="text"
                  required
                  maxLength={60}
                  value={seasonLabel}
                  onChange={(e) => setSeasonLabel(e.target.value)}
                  placeholder="Winter 2027"
                  className="w-full px-3 py-2 text-sm bg-[#F7F4EE] border border-[#E6E0D4]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#57534E] mb-1">
                  Projected Date
                </label>
                <input
                  type="text"
                  required
                  maxLength={60}
                  value={expectedDate}
                  onChange={(e) => setExpectedDate(e.target.value)}
                  placeholder="Whelping projected Nov 2027"
                  className="w-full px-3 py-2 text-sm bg-[#F7F4EE] border border-[#E6E0D4]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#57534E] mb-1">
                  Kennel Household
                </label>
                <select
                  value={kennelLocation}
                  onChange={(e) => setKennelLocation(e.target.value as KennelLocation)}
                  className="w-full px-3 py-2 text-sm bg-[#F7F4EE] border border-[#E6E0D4]"
                >
                  <option value="Winchester, KY">Winchester, KY</option>
                  <option value="Sedalia, KY">Sedalia, KY</option>
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#57534E] mb-1">
                  Litter Status
                </label>
                <select
                  value={litterStatus}
                  onChange={(e) => setLitterStatus(e.target.value as LitterStatus)}
                  className="w-full px-3 py-2 text-sm bg-[#F7F4EE] border border-[#E6E0D4]"
                >
                  {LITTER_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#57534E] mb-1">
                  Waitlist Capacity
                </label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={waitlistCapacity}
                  onChange={(e) => setWaitlistCapacity(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm bg-[#F7F4EE] border border-[#E6E0D4] tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#57534E] mb-1">
                  Open Spots
                </label>
                <input
                  type="number"
                  min={0}
                  max={30}
                  value={openSpots}
                  onChange={(e) => setOpenSpots(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm bg-[#F7F4EE] border border-[#E6E0D4] tabular-nums"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-[#57534E] mb-1">
                  Breeding Notes
                </label>
                <textarea
                  rows={3}
                  required
                  maxLength={BLUEPRINT_LIMITS.litterNotesMax}
                  value={breedingNotes}
                  onChange={(e) => setBreedingNotes(e.target.value)}
                  placeholder="Describe expected coat colors, field strengths, and conformation highlights..."
                  className="w-full px-3 py-2 text-sm bg-[#F7F4EE] border border-[#E6E0D4]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={savingLitter}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#14532D] text-[#FBF9F5] hover:bg-[#14532D]/90 transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
            >
              <Plus className="w-4 h-4" />
              {savingLitter ? 'Saving Litter...' : 'Save Planned Litter'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
