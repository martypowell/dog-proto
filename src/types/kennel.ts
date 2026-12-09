export type SetterRole = 'Sire' | 'Dam' | 'Foundation';
export type SetterSex = 'Male' | 'Female';
export type KennelLocation = 'Winchester, KY' | 'Sedalia, KY';
export type ImageKey = 'sire' | 'dam' | 'hero' | 'puppies' | 'landscape';
export type LitterStatus = 'Planning' | 'Confirmed' | 'Expecting' | 'Puppies Home';
export type HuntingFocus = 'Upland Hunting' | 'Family Companion' | 'Both Field & Family';
export type PreferredSex = 'No Preference' | 'Male (65-75 lbs)' | 'Female (50-55 lbs)';
export type ApplicationStatus =
  | 'Submitted'
  | 'Under Review'
  | 'Waitlist Confirmed'
  | 'Matched'
  | 'Archived';

export interface SetterProfile {
  id: string;
  registeredName: string;
  callName: string;
  role: SetterRole;
  sex: SetterSex;
  color: string;
  weightLbs: string;
  lineNote: string;
  kennelLocation: KennelLocation;
  fieldStyle: string;
  temperament: string;
  healthClearances: string;
  imageKey: ImageKey;
  sortOrder: number;
  isCatalogFallback?: boolean;
}

export interface PlannedLitter {
  id: string;
  title: string;
  sireName: string;
  damName: string;
  seasonLabel: string;
  expectedDate: string;
  kennelLocation: KennelLocation;
  status: LitterStatus;
  waitlistCapacity: number;
  openSpots: number;
  breedingNotes: string;
  isCatalogFallback?: boolean;
}

export interface PuppyApplication {
  id: string;
  applicantUid: string;
  applicantName: string;
  applicantEmail: string;
  phone: string;
  cityState: string;
  preferredLitterId: string;
  preferredLitterLabel: string;
  huntingFocus: HuntingFocus;
  preferredSex: PreferredSex;
  yardFencing: string;
  experienceNotes: string;
  status: ApplicationStatus;
  breederNotes: string;
  createdAtMs: number;
  updatedAtMs: number;
}

/**
 * Validation constants synchronized verbatim with firebase-blueprint.json and firestore.rules
 */
export const BLUEPRINT_LIMITS = {
  idPattern: /^[a-zA-Z0-9_-]+$/,
  idMaxLength: 64,
  applicantNameMin: 2,
  applicantNameMax: 100,
  applicantEmailMin: 5,
  applicantEmailMax: 160,
  phoneMin: 7,
  phoneMax: 32,
  cityStateMin: 2,
  cityStateMax: 100,
  preferredLitterLabelMin: 2,
  preferredLitterLabelMax: 120,
  yardFencingMin: 2,
  yardFencingMax: 160,
  experienceNotesMin: 10,
  experienceNotesMax: 1200,
  breederNotesMax: 800,
  litterTitleMin: 3,
  litterTitleMax: 120,
  litterNotesMin: 5,
  litterNotesMax: 600,
} as const;
