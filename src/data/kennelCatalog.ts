import type { ImageKey, PlannedLitter, SetterProfile } from '../types/kennel';

export const EDITORIAL_IMAGES: Record<ImageKey, { src: string; alt: string; caption: string }> = {
  hero: {
    src: '/src/assets/images/hero_upland_setter_1796743390756.jpg',
    alt: 'Ryman-type blue belton English Setter standing alert in golden Kentucky meadow grass at dawn',
    caption: 'Fig. 1 — Morning field work in Kentucky bluegrass pasture, foot-hunting range.',
  },
  sire: {
    src: '/src/assets/images/setter_sire_portrait_1796743391311.jpg',
    alt: 'Orange belton Ryman-type English Setter sire seated beside an aged timber barn',
    caption: 'Fig. 2 — Classic large-framed orange belton sire showing broad chest and gentle expression.',
  },
  dam: {
    src: '/src/assets/images/setter_dam_portrait_1796743391673.jpg',
    alt: 'Tricolor blue belton Ryman-type English Setter female standing along a limestone creek bed',
    caption: 'Fig. 3 — Tricolor blue belton dam photographed beside a Winchester limestone creek.',
  },
  puppies: {
    src: '/src/assets/images/setter_puppies_crate_1796743391094.jpg',
    alt: 'Three Ryman English Setter puppies resting on a wool blanket on a sunlit farmhouse porch',
    caption: 'Fig. 4 — Home-raised littermates resting after morning yard socialization at 8 weeks.',
  },
  landscape: {
    src: '/src/assets/images/kentucky_field_landscape_1796743391794.jpg',
    alt: 'Misty sunrise over rolling Kentucky pastures, woodland edges, and creek valley',
    caption: 'Fig. 5 — Bluegrass ridges and hardwood edges where our setters learn wild bird scents.',
  },
};

export const PHILOSOPHY_PILLARS = [
  {
    index: '01',
    title: 'Gentle Household Personality',
    summary:
      'Every pairing begins with temperament. Our setters live alongside our families—calm indoors, affectionate with children, and deeply bonded to their people.',
  },
  {
    index: '02',
    title: 'Natural Upland Instinct',
    summary:
      'Bred for honest foot-hunting speed and close-working range, keeping the handler naturally in sight through eastern grouse coverts and western grass.',
  },
  {
    index: '03',
    title: 'Equine-Informed Conformation',
    summary:
      'Drawing from decades in equine genetics, we select for balanced shoulder layback, clean bone, lung capacity, and sound movement built to hunt all day.',
  },
  {
    index: '04',
    title: 'Verified Health & Longevity',
    summary:
      'Breeding dogs undergo comprehensive orthopedic and hereditary screening prior to pairing so puppies begin life with a sound structural foundation.',
  },
  {
    index: '05',
    title: 'Willing Biddability',
    summary:
      'A classic Ryman setter wants to work with you rather than ahead of you—soft-natured, eager to please, and responsive to quiet voice or whistle cues.',
  },
];

export const PUPPY_RAISING_PROTOCOLS = [
  {
    title: 'Family Home Socialization',
    detail:
      'Puppies are whelped and raised inside our family homes with daily handling, household sounds, and safe outdoor exploration.',
  },
  {
    title: 'Overnight Crate Trained by 9 Weeks',
    detail:
      'Before going home, each puppy begins gentle individual crate introduction so transitions into new homes are calm and predictable.',
  },
  {
    title: 'BAER Hearing Tested',
    detail:
      'Every puppy receives formal BAER auditory testing alongside age-appropriate vaccinations, deworming, and dewclaw removal.',
  },
  {
    title: 'Microchipped & Health Packet',
    detail:
      'Puppies leave with permanent microchip registration, veterinary exam records, three-generation pedigree notes, and lifetime breeder guidance.',
  },
];

export const KENNEL_HOUSEHOLDS = [
  {
    region: 'Central Kentucky',
    cityState: 'Winchester, KY',
    stewards: 'Brock & Susan Daugherty',
    address: '102 Rosebud Lane, Winchester, KY 40391',
    contacts: [
      { label: 'Brock', phone: '859-595-2242', href: 'tel:+18595952242' },
      { label: 'Susan', phone: '859-745-2702', href: 'tel:+18597452702' },
    ],
  },
  {
    region: 'Western Kentucky',
    cityState: 'Sedalia, KY',
    stewards: 'Jordan & Jessie Madding',
    address: '9231 SR 381, Sedalia, KY 42079',
    contacts: [
      { label: 'Jordan', phone: '270-970-3177', href: 'tel:+12709703177' },
      { label: 'Jessie', phone: '270-970-3020', href: 'tel:+12709703020' },
    ],
  },
];

export const FIELD_DISPATCHES = [
  {
    handle: '@flanaganspringskennel',
    season: 'Autumn Coverts',
    title: 'Close-Working Foot Range in Heavy Timber',
    excerpt:
      'Ryman-type setters naturally check back to the bell and stay within comfortable gun range through thick creek bottoms and autumn edges.',
  },
  {
    handle: '@flanaganspringskennel',
    season: 'Whelping Room Notes',
    title: 'Early Neurological & Scent Introduction',
    excerpt:
      'From week three onward, pups explore grass, gravel, and feathered wings on the porch before beginning quiet overnight crate routines.',
  },
  {
    handle: '@flanaganspringskennel',
    season: 'Western Bird Country',
    title: 'Substantial Bone for Prairie & Mountain Miles',
    excerpt:
      'Our 50–55 lb females and 65–75 lb males carry the coat, endurance, and steady demeanor required for multi-day upland trips out west.',
  },
];

export const OWNER_TESTIMONIALS = [
  {
    quote:
      'Our male arrived at nine weeks already comfortable sleeping quietly in his crate overnight. By his second autumn in Michigan alder thickets, he held wild woodcock naturally at fifty yards and settled calmly at our feet the moment we came inside.',
    ownerName: 'Thomas Caldwell',
    location: 'Traverse City, MI',
    dogDetail: 'Boone Lineage',
    imageSrc: '/src/assets/images/testimonial_woodcock_setter_1796746620966.jpg',
    imageAlt: 'Orange belton Ryman English Setter pointing in autumn Michigan alder woods',
  },
  {
    quote:
      'Brock and Susan matched us with a female suited for both weekend quail walks and a busy household with young kids. She has a gentle, biddable temperament indoors and checks back effortlessly whenever we hunt heavy brush.',
    ownerName: 'Rachel & Mark Whitaker',
    location: 'Lexington, KY',
    dogDetail: 'Winchester Litter',
    imageSrc: '/src/assets/images/testimonial_family_setter_1796746619831.jpg',
    imageAlt: 'Blue belton Ryman English Setter resting peacefully beside a sunlit stone hearth',
  },
  {
    quote:
      'What sets Flanagan Springs apart is the structural soundness and communication. From BAER testing updates to guidance through our pup’s first Montana grouse season, Jordan and the kennel team have been a steady resource every step.',
    ownerName: 'David Holloway',
    location: 'Bozeman, MT',
    dogDetail: 'Sedalia Litter',
    imageSrc: '/src/assets/images/testimonial_montana_setter_1796746622244.jpg',
    imageAlt: 'Tricolor Ryman English Setter standing alert on a golden Montana upland ridge',
  },
];

export const DEFAULT_SETTERS: SetterProfile[] = [
  {
    id: 'boone-ryman-sire',
    registeredName: 'Flanagan Springs Boone of Rosebud',
    callName: 'Boone',
    role: 'Sire',
    sex: 'Male',
    color: 'Orange Belton',
    weightLbs: '70 lbs',
    lineNote: 'Old-line Ryman with selective Laverick outcross',
    kennelLocation: 'Winchester, KY',
    fieldStyle:
      'Methodical foot-hunting pace with a natural 40-to-80 yard range in grouse woods and rolling quail edges. Holds a steady, classic standing point.',
    temperament:
      'Deeply affectionate house companion with a calm off-switch indoors. Patient around family members and steady when traveling.',
    healthClearances: 'OFA Hips Good · OFA Elbows Normal · BAER Normal',
    imageKey: 'sire',
    sortOrder: 1,
    isCatalogFallback: true,
  },
  {
    id: 'laurel-ryman-dam',
    registeredName: 'Flanagan Springs Laurel Creek',
    callName: 'Laurel',
    role: 'Dam',
    sex: 'Female',
    color: 'Tricolor Blue Belton',
    weightLbs: '53 lbs',
    lineNote: 'Classic Ryman foundation bloodline',
    kennelLocation: 'Winchester, KY',
    fieldStyle:
      'Biddable, nose-driven bird finder who works tangles and creek-side cover quietly without range drift. Natural backer and gentle retriever.',
    temperament:
      'Attentive, soft-eyed, and responsive to quiet voice cues. Thrives in an active household and settles peacefully beside the hearth.',
    healthClearances: 'OFA Hips Good · OFA Thyroid Normal · BAER Normal',
    imageKey: 'dam',
    sortOrder: 2,
    isCatalogFallback: true,
  },
  {
    id: 'sawyer-field-sire',
    registeredName: 'Flanagan Springs Jackson Purchase',
    callName: 'Sawyer',
    role: 'Sire',
    sex: 'Male',
    color: 'Blue Belton',
    weightLbs: '68 lbs',
    lineNote: 'Ryman / Laverick structural blend',
    kennelLocation: 'Sedalia, KY',
    fieldStyle:
      'Broad-chested endurance dog built for multi-day upland hunts in heavy western grass and eastern hardwood ridges alike.',
    temperament:
      'Confident, social, and even-keeled around other sporting dogs and young children.',
    healthClearances: 'OFA Hips Excellent · Elbows Normal · BAER Normal',
    imageKey: 'hero',
    sortOrder: 3,
    isCatalogFallback: true,
  },
  {
    id: 'clover-foundation-dam',
    registeredName: 'Flanagan Springs Bluegrass Clover',
    callName: 'Clover',
    role: 'Foundation',
    sex: 'Female',
    color: 'Chestnut & White Belton',
    weightLbs: '52 lbs',
    lineNote: 'Heritage Ryman matron',
    kennelLocation: 'Sedalia, KY',
    fieldStyle:
      'Intuitive woodcock and quail dog who hunts for the gun and checks in naturally every few minutes.',
    temperament:
      'Nurturing mother and easy-going companion whose daughters carry her hallmark gentle expression and clean coat.',
    healthClearances: 'OFA Hips Good · Cardiac Normal · BAER Normal',
    imageKey: 'puppies',
    sortOrder: 4,
    isCatalogFallback: true,
  },
];

export const DEFAULT_LITTERS: PlannedLitter[] = [
  {
    id: 'spring-2027-boone-laurel',
    title: 'Boone × Laurel Pairing',
    sireName: 'Boone (70 lb Orange Belton)',
    damName: 'Laurel (53 lb Blue Belton)',
    seasonLabel: 'Spring 2027',
    expectedDate: 'Whelping projected April 2027',
    kennelLocation: 'Winchester, KY',
    status: 'Confirmed',
    waitlistCapacity: 8,
    openSpots: 3,
    breedingNotes:
      'Combining Boone’s clean shoulder layback and heavy bone with Laurel’s quiet nose and close range. Expecting orange belton and tricolor pups suited for both field and family homes.',
    isCatalogFallback: true,
  },
  {
    id: 'autumn-2027-sawyer-clover',
    title: 'Sawyer × Clover Pairing',
    sireName: 'Sawyer (68 lb Blue Belton)',
    damName: 'Clover (52 lb Chestnut Belton)',
    seasonLabel: 'Autumn 2027',
    expectedDate: 'Breeding planned Summer 2027',
    kennelLocation: 'Sedalia, KY',
    status: 'Planning',
    waitlistCapacity: 8,
    openSpots: 5,
    breedingNotes:
      'Planned pairing out of our Sedalia household emphasizing biddable temperaments, thick protective feathering, and tireless foot-hunting stamina.',
    isCatalogFallback: true,
  },
];
