import { signInWithPopup, signOut, type User } from 'firebase/auth';
import { collection, doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { LogIn, LogOut } from 'lucide-react';
import { useEffect, useState } from 'react';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  BLUEPRINT_LIMITS,
  type HuntingFocus,
  type PlannedLitter,
  type PreferredSex,
  type PuppyApplication,
} from '../types/kennel';
import { BreederDesk } from './BreederDesk';

interface ApplicationAndTrackerProps {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  activeTab: 'apply' | 'breeder';
  onTabChange: (tab: 'apply' | 'breeder') => void;
  litters: PlannedLitter[];
  hasLiveCatalog: boolean;
  preselectedLitter: PlannedLitter | null;
  allApplications: PuppyApplication[];
  onCatalogUpdated: () => void;
}

export function ApplicationAndTracker({
  user,
  authReady,
  isAdmin,
  activeTab,
  onTabChange,
  litters,
  hasLiveCatalog,
  preselectedLitter,
  allApplications,
  onCatalogUpdated,
}: ApplicationAndTrackerProps) {
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cityState, setCityState] = useState('');
  const [selectedLitterChoice, setSelectedLitterChoice] = useState('general-waitlist');
  const [huntingFocus, setHuntingFocus] = useState<HuntingFocus>('Both Field & Family');
  const [preferredSex, setPreferredSex] = useState<PreferredSex>('No Preference');
  const [yardFencing, setYardFencing] = useState('');
  const [experienceNotes, setExperienceNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      if (!applicantName && user.displayName) setApplicantName(user.displayName);
      if (!applicantEmail && user.email) setApplicantEmail(user.email);
    }
  }, [user, applicantName, applicantEmail]);

  useEffect(() => {
    if (preselectedLitter) {
      setSelectedLitterChoice(preselectedLitter.id);
    }
  }, [preselectedLitter]);

  const handleGoogleSignIn = async () => {
    setAuthBusy(true);
    setFormError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Unable to sign in with Google.';
      setFormError(msg);
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const resolveSelectedLitter = (): { id: string; label: string } => {
    if (selectedLitterChoice === 'general-waitlist') {
      return { id: 'general-waitlist', label: 'General Ryman Waitlist (Next Suitable Pairing)' };
    }
    const found = litters.find((l) => l.id === selectedLitterChoice);
    if (!found) {
      return { id: 'general-waitlist', label: 'General Ryman Waitlist (Next Suitable Pairing)' };
    }
    return {
      id: found.isCatalogFallback ? 'general-waitlist' : found.id,
      label: `${found.title} (${found.seasonLabel})`.slice(0, BLUEPRINT_LIMITS.preferredLitterLabelMax),
    };
  };

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    if (!user) {
      await handleGoogleSignIn();
      return;
    }

    const cleanName = applicantName.trim().slice(0, BLUEPRINT_LIMITS.applicantNameMax);
    const cleanEmail = applicantEmail.trim().slice(0, BLUEPRINT_LIMITS.applicantEmailMax);
    const cleanPhone = phone.trim().slice(0, BLUEPRINT_LIMITS.phoneMax);
    const cleanCity = cityState.trim().slice(0, BLUEPRINT_LIMITS.cityStateMax);
    const cleanYard = yardFencing.trim().slice(0, BLUEPRINT_LIMITS.yardFencingMax);
    const cleanExp = experienceNotes.trim().slice(0, BLUEPRINT_LIMITS.experienceNotesMax);

    if (cleanName.length < BLUEPRINT_LIMITS.applicantNameMin) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError('Please provide a valid email address.');
      return;
    }
    if (cleanPhone.length < BLUEPRINT_LIMITS.phoneMin) {
      setFormError('Please enter a valid contact phone number.');
      return;
    }
    if (cleanCity.length < BLUEPRINT_LIMITS.cityStateMin) {
      setFormError('Please enter your city and state.');
      return;
    }
    if (cleanYard.length < BLUEPRINT_LIMITS.yardFencingMin) {
      setFormError('Please describe your yard or fencing situation.');
      return;
    }
    if (cleanExp.length < BLUEPRINT_LIMITS.experienceNotesMin) {
      setFormError('Please share at least a brief note on your home and setter or bird dog plans.');
      return;
    }

    const litterRef = resolveSelectedLitter();
    const docId = `app-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

    setSubmitting(true);
    try {
      await setDoc(doc(collection(db, 'applications'), docId), {
        applicantUid: user.uid,
        applicantName: cleanName,
        applicantEmail: cleanEmail,
        phone: cleanPhone,
        cityState: cleanCity,
        preferredLitterId: litterRef.id,
        preferredLitterLabel: litterRef.label,
        huntingFocus,
        preferredSex,
        yardFencing: cleanYard,
        experienceNotes: cleanExp,
        status: 'Submitted',
        breederNotes: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setPhone('');
      setCityState('');
      setYardFencing('');
      setExperienceNotes('');
      setFormSuccess(
        `Thank you, ${cleanName}. Your puppy waitlist application for "${litterRef.label}" has been received—Brock, Susan, Jordan, or Jessie will follow up with you directly.`
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `applications/${docId}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="apply" className="border-b border-[#E6E0D4] bg-[#FBF9F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E6E0D4]">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#78350F] mb-2">
              Waitlist Inquiry
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917]">
              Puppy Waitlist Application
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {isAdmin && (
              <div
                role="tablist"
                aria-label="Application workspace tabs"
                className="inline-flex p-1 bg-[#EBE6DF] border border-[#E6E0D4]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'apply'}
                  onClick={() => onTabChange('apply')}
                  className={`px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'apply'
                      ? 'bg-[#FBF9F5] text-[#1C1917]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  Waitlist Form
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'breeder'}
                  onClick={() => onTabChange('breeder')}
                  className={`px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'breeder'
                      ? 'bg-[#14532D] text-[#FBF9F5]'
                      : 'text-[#14532D] hover:bg-[#FBF9F5]'
                  }`}
                >
                  Breeder Desk ({allApplications.length})
                </button>
              </div>
            )}

            {authReady &&
              (user ? (
                <div className="flex items-center gap-3 text-xs text-[#57534E]">
                  <span className="truncate max-w-[180px]">{user.email}</span>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E6E0D4] bg-[#F7F4EE] text-[#1C1917] hover:bg-[#EBE6DF] whitespace-nowrap cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={authBusy}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-[#1C1917] bg-[#F7F4EE] text-[#1C1917] hover:bg-[#EBE6DF] whitespace-nowrap cursor-pointer disabled:opacity-60"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  {authBusy ? 'Signing In...' : 'Sign In with Google'}
                </button>
              ))}
          </div>
        </div>

        <div className="mt-10">
          {activeTab === 'breeder' && isAdmin ? (
            <BreederDesk
              applications={allApplications}
              litters={litters}
              hasLiveCatalog={hasLiveCatalog}
              onCatalogUpdated={onCatalogUpdated}
            />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-[#F7F4EE] border border-[#E6E0D4] p-6">
                  <h3 className="font-serif text-xl font-medium text-[#1C1917]">
                    How Our Waitlist Works
                  </h3>
                  <ol className="mt-4 space-y-4 text-sm text-[#57534E]">
                    <li>
                      <span className="font-mono text-xs text-[#78350F] mr-2">01.</span>
                      Share your household, yard, and upland hunting or companion plans below so we
                      understand what fits your home best.
                    </li>
                    <li>
                      <span className="font-mono text-xs text-[#78350F] mr-2">02.</span>
                      Brock, Susan, Jordan, or Jessie will review your inquiry and follow up by
                      phone or email to discuss upcoming pairings.
                    </li>
                    <li>
                      <span className="font-mono text-xs text-[#78350F] mr-2">03.</span>
                      Once puppies arrive and begin socialization, we match each home thoughtfully
                      around temperament and readiness.
                    </li>
                  </ol>
                </div>

                {!user && authReady && (
                  <div className="bg-[#F7F4EE] border border-[#E6E0D4] p-6">
                    <p className="text-sm text-[#1C1917] font-medium">
                      Why Google Sign-In is used to submit
                    </p>
                    <p className="mt-1.5 text-xs text-[#57534E] leading-relaxed">
                      Signing in with Google verifies your contact email and keeps your phone
                      number, address, and household notes private to our kennel stewards.
                    </p>
                  </div>
                )}
              </div>

              <form
                onSubmit={handleSubmitApplication}
                className="lg:col-span-8 bg-[#F7F4EE] border border-[#E6E0D4] p-6 sm:p-8 space-y-6"
              >
                {formError && (
                  <div
                    role="alert"
                    className="px-4 py-3 text-sm bg-[#9A3412]/10 border border-[#9A3412]/30 text-[#9A3412]"
                  >
                    {formError}
                  </div>
                )}
                {formSuccess && (
                  <div
                    role="status"
                    className="px-4 py-3 text-sm bg-[#14532D]/10 border border-[#14532D]/30 text-[#14532D]"
                  >
                    {formSuccess}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="app-name"
                      className="block text-xs uppercase tracking-wider text-[#57534E] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="app-name"
                      type="text"
                      required
                      maxLength={BLUEPRINT_LIMITS.applicantNameMax}
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#E6E0D4] text-[#1C1917] focus:outline-none focus:border-[#14532D]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="app-email"
                      className="block text-xs uppercase tracking-wider text-[#57534E] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="app-email"
                      type="email"
                      required
                      maxLength={BLUEPRINT_LIMITS.applicantEmailMax}
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#E6E0D4] text-[#1C1917] focus:outline-none focus:border-[#14532D]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="app-phone"
                      className="block text-xs uppercase tracking-wider text-[#57534E] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="app-phone"
                      type="tel"
                      required
                      maxLength={BLUEPRINT_LIMITS.phoneMax}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(859) 555-0192"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#E6E0D4] text-[#1C1917] tabular-nums focus:outline-none focus:border-[#14532D]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="app-city"
                      className="block text-xs uppercase tracking-wider text-[#57534E] mb-1.5"
                    >
                      City & State
                    </label>
                    <input
                      id="app-city"
                      type="text"
                      required
                      maxLength={BLUEPRINT_LIMITS.cityStateMax}
                      value={cityState}
                      onChange={(e) => setCityState(e.target.value)}
                      placeholder="Lexington, KY"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#E6E0D4] text-[#1C1917] focus:outline-none focus:border-[#14532D]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="app-litter"
                      className="block text-xs uppercase tracking-wider text-[#57534E] mb-1.5"
                    >
                      Preferred Planned Litter
                    </label>
                    <select
                      id="app-litter"
                      value={selectedLitterChoice}
                      onChange={(e) => setSelectedLitterChoice(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#E6E0D4] text-[#1C1917] focus:outline-none focus:border-[#14532D]"
                    >
                      <option value="general-waitlist">
                        General Ryman Waitlist (Next Suitable Pairing)
                      </option>
                      {litters.map((litter) => (
                        <option key={litter.id} value={litter.id}>
                          {litter.title} · {litter.seasonLabel} ({litter.openSpots} spots open)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="app-focus"
                      className="block text-xs uppercase tracking-wider text-[#57534E] mb-1.5"
                    >
                      Primary Lifestyle & Field Focus
                    </label>
                    <select
                      id="app-focus"
                      value={huntingFocus}
                      onChange={(e) => setHuntingFocus(e.target.value as HuntingFocus)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#E6E0D4] text-[#1C1917] focus:outline-none focus:border-[#14532D]"
                    >
                      <option value="Both Field & Family">Both Field & Family</option>
                      <option value="Upland Hunting">Upland Hunting</option>
                      <option value="Family Companion">Family Companion</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="app-sex"
                      className="block text-xs uppercase tracking-wider text-[#57534E] mb-1.5"
                    >
                      Sex & Mature Size Preference
                    </label>
                    <select
                      id="app-sex"
                      value={preferredSex}
                      onChange={(e) => setPreferredSex(e.target.value as PreferredSex)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#E6E0D4] text-[#1C1917] focus:outline-none focus:border-[#14532D]"
                    >
                      <option value="No Preference">No Preference</option>
                      <option value="Female (50-55 lbs)">Female (50-55 lbs)</option>
                      <option value="Male (65-75 lbs)">Male (65-75 lbs)</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="app-yard"
                      className="block text-xs uppercase tracking-wider text-[#57534E] mb-1.5"
                    >
                      Home, Yard & Fencing Setup
                    </label>
                    <input
                      id="app-yard"
                      type="text"
                      required
                      maxLength={BLUEPRINT_LIMITS.yardFencingMax}
                      value={yardFencing}
                      onChange={(e) => setYardFencing(e.target.value)}
                      placeholder="e.g., Half-acre fenced yard near woodland trails; dog lives indoors"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#E6E0D4] text-[#1C1917] focus:outline-none focus:border-[#14532D]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="app-notes"
                      className="block text-xs uppercase tracking-wider text-[#57534E] mb-1.5"
                    >
                      Tell Us About Your Household & Bird Dog Experience
                    </label>
                    <textarea
                      id="app-notes"
                      rows={4}
                      required
                      maxLength={BLUEPRINT_LIMITS.experienceNotesMax}
                      value={experienceNotes}
                      onChange={(e) => setExperienceNotes(e.target.value)}
                      placeholder="Share your family schedule, any prior sporting breeds, and what upland birds or trails you hope to share with a Ryman setter..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#E6E0D4] text-[#1C1917] focus:outline-none focus:border-[#14532D]"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E6E0D4] flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#57534E]">
                    {user
                      ? `Submitting as ${user.email}`
                      : 'You will sign in with Google when submitting'}
                  </span>
                  <button
                    type="submit"
                    disabled={submitting || authBusy}
                    className="px-6 py-3 text-sm font-medium bg-[#14532D] text-[#FBF9F5] hover:bg-[#14532D]/90 transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
                  >
                    {submitting
                      ? 'Submitting Application...'
                      : user
                        ? 'Submit Puppy Application'
                        : 'Sign In & Submit Application'}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
