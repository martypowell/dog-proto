import { Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  FORM_LIMITS,
  type HuntingFocus,
  type PlannedLitter,
  type PreferredSex,
  type WaitlistInquiry,
} from '../types/kennel';

interface ApplicationAndTrackerProps {
  litters: PlannedLitter[];
  preselectedLitter: PlannedLitter | null;
}

const STORAGE_KEY = 'flanagan_springs_waitlist_inquiries';

function loadSavedInquiries(): WaitlistInquiry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function buildMailtoHref(inquiry: WaitlistInquiry): string {
  const subject = encodeURIComponent(
    `Puppy Waitlist Inquiry — ${inquiry.applicantName} (${inquiry.preferredLitterLabel})`
  );
  const body = encodeURIComponent(
    [
      `Name: ${inquiry.applicantName}`,
      `Email: ${inquiry.applicantEmail}`,
      `Phone: ${inquiry.phone}`,
      `City & State: ${inquiry.cityState}`,
      `Preferred Litter: ${inquiry.preferredLitterLabel}`,
      `Primary Focus: ${inquiry.huntingFocus}`,
      `Sex & Mature Size Preference: ${inquiry.preferredSex}`,
      `Home, Yard & Fencing: ${inquiry.yardFencing}`,
      '',
      'Household & Bird Dog Experience:',
      inquiry.experienceNotes,
    ].join('\n')
  );
  return `mailto:flanaganspringskennel@gmail.com?subject=${subject}&body=${body}`;
}

export function ApplicationAndTracker({
  litters,
  preselectedLitter,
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

  const [formError, setFormError] = useState<string | null>(null);
  const [submittedInquiry, setSubmittedInquiry] = useState<WaitlistInquiry | null>(null);

  useEffect(() => {
    if (preselectedLitter) {
      setSelectedLitterChoice(preselectedLitter.id);
    }
  }, [preselectedLitter]);

  const resolveSelectedLitter = (): { id: string; label: string } => {
    if (selectedLitterChoice === 'general-waitlist') {
      return { id: 'general-waitlist', label: 'General Ryman Waitlist (Next Suitable Pairing)' };
    }
    const found = litters.find((l) => l.id === selectedLitterChoice);
    if (!found) {
      return { id: 'general-waitlist', label: 'General Ryman Waitlist (Next Suitable Pairing)' };
    }
    return {
      id: found.id,
      label: `${found.title} (${found.seasonLabel})`.slice(0, FORM_LIMITS.preferredLitterLabelMax),
    };
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmittedInquiry(null);

    const cleanName = applicantName.trim().slice(0, FORM_LIMITS.applicantNameMax);
    const cleanEmail = applicantEmail.trim().slice(0, FORM_LIMITS.applicantEmailMax);
    const cleanPhone = phone.trim().slice(0, FORM_LIMITS.phoneMax);
    const cleanCity = cityState.trim().slice(0, FORM_LIMITS.cityStateMax);
    const cleanYard = yardFencing.trim().slice(0, FORM_LIMITS.yardFencingMax);
    const cleanExp = experienceNotes.trim().slice(0, FORM_LIMITS.experienceNotesMax);

    if (cleanName.length < FORM_LIMITS.applicantNameMin) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError('Please provide a valid email address.');
      return;
    }
    if (cleanPhone.length < FORM_LIMITS.phoneMin) {
      setFormError('Please enter a valid contact phone number.');
      return;
    }
    if (cleanCity.length < FORM_LIMITS.cityStateMin) {
      setFormError('Please enter your city and state.');
      return;
    }
    if (cleanYard.length < FORM_LIMITS.yardFencingMin) {
      setFormError('Please describe your yard or fencing situation.');
      return;
    }
    if (cleanExp.length < FORM_LIMITS.experienceNotesMin) {
      setFormError('Please share at least a brief note on your home and setter or bird dog plans.');
      return;
    }

    const litterRef = resolveSelectedLitter();
    const inquiry: WaitlistInquiry = {
      id: `inq-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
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
      submittedAtIso: new Date().toISOString(),
    };

    try {
      const existing = loadSavedInquiries();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([inquiry, ...existing].slice(0, 10)));
    } catch {
      // Ignore storage quota errors cleanly
    }

    setSubmittedInquiry(inquiry);
    setPhone('');
    setCityState('');
    setYardFencing('');
    setExperienceNotes('');
  };

  return (
    <section id="apply" className="border-b border-[#E6E0D4] bg-[#FBF9F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="pb-8 border-b border-[#E6E0D4]">
          <p className="text-xs tracking-widest uppercase text-[#B43812] font-medium mb-2">
            Waitlist Inquiry
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917]">
            Puppy Waitlist Application
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#F7F4EE] border border-[#E6E0D4] p-6">
              <h3 className="font-serif text-xl font-medium text-[#1C1917]">
                How Our Waitlist Works
              </h3>
              <ol className="mt-4 space-y-4 text-sm text-[#57534E]">
                <li>
                  <span className="font-mono text-xs font-medium text-[#B43812] mr-2">01.</span>
                  Share your household, yard, and upland hunting or companion plans below so we
                  understand what fits your home best.
                </li>
                <li>
                  <span className="font-mono text-xs font-medium text-[#B43812] mr-2">02.</span>
                  Brock, Susan, Jordan, or Jessie will review your inquiry and follow up by phone or
                  email to discuss upcoming pairings.
                </li>
                <li>
                  <span className="font-mono text-xs font-medium text-[#B43812] mr-2">03.</span>
                  Once puppies arrive and begin socialization, we match each home thoughtfully around
                  temperament and readiness.
                </li>
              </ol>
            </div>

            <div className="bg-[#F7F4EE] border border-[#E6E0D4] p-6">
              <p className="text-sm text-[#1C1917] font-medium">Direct Kennel Contact</p>
              <p className="mt-1.5 text-xs text-[#57534E] leading-relaxed">
                Prefer to reach out directly? Email{' '}
                <a
                  href="mailto:flanaganspringskennel@gmail.com"
                  className="text-[#14532D] underline underline-offset-2"
                >
                  flanaganspringskennel@gmail.com
                </a>{' '}
                anytime with questions about upcoming litters or field lineage.
              </p>
            </div>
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

            {submittedInquiry && (
              <div
                role="status"
                className="p-4 text-sm bg-[#14532D]/10 border border-[#14532D]/30 text-[#14532D] space-y-3"
              >
                <p>
                  Thank you, {submittedInquiry.applicantName}. Your waitlist inquiry for &ldquo;
                  {submittedInquiry.preferredLitterLabel}&rdquo; is ready to send to the kennel.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoHref(submittedInquiry)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#14532D] text-[#FBF9F5] hover:bg-[#14532D]/90 transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Send Inquiry via Email
                  </a>
                  <span className="text-xs text-[#14532D]/80">
                    Opens your email app pre-filled to flanaganspringskennel@gmail.com
                  </span>
                </div>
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
                  maxLength={FORM_LIMITS.applicantNameMax}
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#E6E0D4] text-[#1C1917] focus:outline-none focus:border-[#B43812]"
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
                  maxLength={FORM_LIMITS.applicantEmailMax}
                  value={applicantEmail}
                  onChange={(e) => setApplicantEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#E6E0D4] text-[#1C1917] focus:outline-none focus:border-[#B43812]"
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
                  maxLength={FORM_LIMITS.phoneMax}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(859) 555-0192"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#E6E0D4] text-[#1C1917] tabular-nums focus:outline-none focus:border-[#B43812]"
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
                  maxLength={FORM_LIMITS.cityStateMax}
                  value={cityState}
                  onChange={(e) => setCityState(e.target.value)}
                  placeholder="Lexington, KY"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#E6E0D4] text-[#1C1917] focus:outline-none focus:border-[#B43812]"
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
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#E6E0D4] text-[#1C1917] focus:outline-none focus:border-[#B43812]"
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
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#E6E0D4] text-[#1C1917] focus:outline-none focus:border-[#B43812]"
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
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#E6E0D4] text-[#1C1917] focus:outline-none focus:border-[#B43812]"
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
                  maxLength={FORM_LIMITS.yardFencingMax}
                  value={yardFencing}
                  onChange={(e) => setYardFencing(e.target.value)}
                  placeholder="e.g., Half-acre fenced yard near woodland trails; dog lives indoors"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#E6E0D4] text-[#1C1917] focus:outline-none focus:border-[#B43812]"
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
                  maxLength={FORM_LIMITS.experienceNotesMax}
                  value={experienceNotes}
                  onChange={(e) => setExperienceNotes(e.target.value)}
                  placeholder="Share your family schedule, any prior sporting breeds, and what upland birds or trails you hope to share with a Ryman setter..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#E6E0D4] text-[#1C1917] focus:outline-none focus:border-[#B43812]"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#E6E0D4] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#57534E]">
                No account required · Direct inquiry to Brock, Susan, Jordan & Jessie
              </span>
              <button
                type="submit"
                className="px-6 py-3 text-sm font-medium bg-[#B43812] text-[#FBF9F5] hover:bg-[#9B2F0E] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B43812]"
              >
                Prepare Waitlist Application
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
