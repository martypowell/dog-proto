import { ArrowRight, ExternalLink, Mail, MapPin, Phone, Play } from 'lucide-react';
import { useState } from 'react';
import {
  EDITORIAL_IMAGES,
  FIELD_DISPATCHES,
  KENNEL_HOUSEHOLDS,
  OWNER_TESTIMONIALS,
  PHILOSOPHY_PILLARS,
  PUPPY_RAISING_PROTOCOLS,
} from '../data/kennelCatalog';
import type { PlannedLitter, SetterProfile } from '../types/kennel';
import { EditorialImage } from './EditorialImage';
import { KennelLogo } from './KennelLogo';

const YOUTUBE_VIDEO_ID = '6w-53tOiOFU';
const YOUTUBE_WATCH_URL = `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`;

interface HeroSectionProps {
  openWaitlistCount: number;
  onExploreSetters: () => void;
  onApplyClick: () => void;
}

export function HeroSection({
  openWaitlistCount,
  onExploreSetters,
  onApplyClick,
}: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-[#E6E0D4]">
      {/* Atmospheric Editorial Hero with Ryman Setter Backdrop */}
      <div className="relative bg-[#1C1917] overflow-hidden">
        <img
          src={EDITORIAL_IMAGES.hero.src}
          alt={EDITORIAL_IMAGES.hero.alt}
          referrerPolicy="no-referrer"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/92 via-[#1C1917]/68 to-[#1C1917]/25"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs tracking-widest uppercase text-[#E6E0D4] mb-3">
              Winchester & Sedalia, Kentucky · Ryman-Type English Setters
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-medium leading-[1.08] tracking-tight text-[#FBF9F5]">
              Close-working upland setters raised beside the family hearth.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#EBE6DF] leading-relaxed max-w-xl">
              Flanagan Springs Kennel develops old-fashioned, foot-speed Ryman-type English
              Setters—balancing natural bird instinct and durable field conformation with gentle,
              biddable household temperaments.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onApplyClick}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#14532D] text-[#FBF9F5] border border-[#14532D] hover:bg-[#14532D]/90 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Apply for Puppy Waitlist
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onExploreSetters}
                className="inline-flex items-center px-5 py-2.5 text-sm font-medium border border-[#FBF9F5]/40 bg-[#1C1917]/45 text-[#FBF9F5] hover:bg-[#1C1917]/75 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Meet Our Setters
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width operational utility ribbon */}
      <div className="bg-[#F7F4EE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div>
            <p className="text-xs uppercase tracking-wider text-[#57534E]">Breed Focus</p>
            <p className="mt-1 text-sm font-medium text-[#1C1917]">
              Ryman-Type · Selective Laverick Outcross
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-[#57534E]">Mature Build</p>
            <p className="mt-1 text-sm font-medium text-[#1C1917] tabular-nums">
              Females 50–55 lbs · Males 65–75 lbs
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-[#57534E]">Puppy Readiness</p>
            <p className="mt-1 text-sm font-medium text-[#1C1917]">
              BAER Tested · Crate Trained by 9 Weeks
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-[#57534E]">Seasonal Waitlist</p>
            <p className="mt-1 text-sm font-medium text-[#14532D] tabular-nums">
              {openWaitlistCount > 0
                ? `${openWaitlistCount} Open Waitlist Reservations`
                : 'General Waitlist Open'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PhilosophySection() {
  const [playingFieldFilm, setPlayingFieldFilm] = useState(false);

  return (
    <section id="philosophy" className="border-b border-[#E6E0D4] bg-[#FBF9F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-widest uppercase text-[#78350F] mb-3">
              Breeding Philosophy
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917] leading-tight">
              Five equally weighted standards behind every pairing.
            </h2>
            <p className="mt-6 text-base text-[#1C1917]/85 leading-relaxed first-letter:text-5xl first-letter:font-serif first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
              Drawing from decades working with equine genetics and traditional upland bird dogs,
              we evaluate every sire and dam through a balanced five-part standard. Whether a
              puppy hunts eastern grouse coverts, heavy western grass, or spends weekends beside
              the family porch, its foundation begins with sound structure and steady temperament.
            </p>

            <div className="mt-8 bg-[#F7F4EE] border border-[#E6E0D4] p-3">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs tracking-wider uppercase text-[#78350F] font-medium">
                  Field Film · Wyoming Upland Hunt
                </span>
                <a
                  href={YOUTUBE_WATCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  Watch on YouTube
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="relative w-full aspect-video overflow-hidden bg-[#1C1917] border border-[#E6E0D4]">
                {playingFieldFilm ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0`}
                    title="Wyoming Upland Hunting: Flanagan Springs Kennel English Setters"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlayingFieldFilm(true)}
                    aria-label="Play Wyoming Upland Hunting film featuring Flanagan Springs Kennel"
                    className="group relative w-full h-full block text-left cursor-pointer"
                  >
                    <img
                      src={EDITORIAL_IMAGES.landscape.src}
                      alt="Wyoming Upland Hunting film preview featuring Flanagan Springs Kennel English Setters"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-85 group-hover:opacity-95 transition-opacity duration-200"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/80 via-[#1C1917]/20 to-transparent"
                    />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-12 h-12 flex items-center justify-center bg-[#FBF9F5] text-[#1C1917] border border-[#E6E0D4] group-hover:scale-105 transition-transform duration-200">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </span>
                    <span className="absolute bottom-2.5 left-3 right-3 text-xs text-[#FBF9F5] font-medium leading-snug">
                      See our close-working Ryman setters in Wyoming sage grouse country
                    </span>
                  </button>
                )}
              </div>
              <p className="mt-2.5 text-xs font-serif italic text-[#57534E]">
                Feature by Alpha Dog Nutrition highlighting Susan and Flanagan Springs setters in
                the field.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#E6E0D4] border-y border-[#E6E0D4]">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div key={pillar.index} className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                <div className="sm:col-span-2 font-mono text-sm text-[#78350F] tabular-nums pt-0.5">
                  {pillar.index}.
                </div>
                <div className="sm:col-span-10">
                  <h3 className="font-serif text-xl font-medium text-[#1C1917]">{pillar.title}</h3>
                  <p className="mt-1.5 text-sm sm:text-base text-[#57534E] leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface SettersShowcaseProps {
  setters: SetterProfile[];
  loading: boolean;
  onSelectSetter: (setter: SetterProfile) => void;
}

export function SettersShowcase({
  setters,
  loading,
  onSelectSetter,
}: SettersShowcaseProps) {
  const [filter, setFilter] = useState<'all' | 'sires' | 'dams'>('all');

  const filteredSetters = setters.filter((s) => {
    if (filter === 'sires') return s.sex === 'Male';
    if (filter === 'dams') return s.sex === 'Female';
    return true;
  });

  return (
    <section id="setters" className="border-b border-[#E6E0D4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#E6E0D4]">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#78350F] mb-2">
              Kennel Roster
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917]">
              Our Ryman-Type English Setters
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter setters by sex"
            className="inline-flex items-center gap-1 p-1 bg-[#EBE6DF] border border-[#E6E0D4] self-start sm:self-auto"
          >
            {(
              [
                { key: 'all', label: 'All Setters' },
                { key: 'sires', label: 'Sires' },
                { key: 'dams', label: 'Dams' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={filter === tab.key}
                onClick={() => setFilter(tab.key)}
                className={`px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.key
                    ? 'bg-[#FBF9F5] text-[#1C1917]'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="bg-[#FBF9F5] border border-[#E6E0D4] p-6 animate-pulse h-96"
              />
            ))}
          </div>
        ) : filteredSetters.length === 0 ? (
          <div className="mt-10 bg-[#FBF9F5] border border-[#E6E0D4] p-10 text-center">
            <p className="font-serif text-xl text-[#1C1917]">No setters match this filter.</p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredSetters.map((setter) => (
              <article
                key={setter.id}
                className="bg-[#FBF9F5] border border-[#E6E0D4] flex flex-col justify-between"
              >
                <div>
                  <EditorialImage
                    imageKey={setter.imageKey}
                    aspectClassName="aspect-[4/3]"
                  />
                  <div className="p-6">
                    <div className="text-xs text-[#57534E] flex flex-wrap items-center gap-2 mb-2">
                      <span>{setter.role}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{setter.weightLbs}</span>
                      <span aria-hidden="true">·</span>
                      <span>{setter.color}</span>
                      <span aria-hidden="true">·</span>
                      <span>{setter.kennelLocation}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-[#1C1917]">
                      {setter.callName}
                    </h3>
                    <p className="text-xs text-[#57534E] mt-0.5">{setter.registeredName}</p>
                    <p className="mt-4 text-sm text-[#57534E] leading-relaxed">
                      {setter.fieldStyle}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-[#E6E0D4] flex items-center justify-between gap-4">
                  <span className="text-xs text-[#14532D] font-medium truncate">
                    {setter.healthClearances}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectSetter(setter)}
                    className="text-sm font-medium text-[#1C1917] hover:text-[#14532D] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Inspect Pedigree
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

interface LittersAndCareSectionProps {
  litters: PlannedLitter[];
  loading: boolean;
  onInquireLitter: (litter: PlannedLitter) => void;
}

export function LittersAndCareSection({
  litters,
  loading,
  onInquireLitter,
}: LittersAndCareSectionProps) {
  return (
    <section id="litters" className="border-b border-[#E6E0D4] bg-[#FBF9F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="pb-8 border-b border-[#E6E0D4] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#78350F] mb-2">
              Seasonal Breeding Schedule
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917]">
              Planned Litters & Waitlist Availability
            </h2>
          </div>
          <p className="text-sm text-[#57534E] max-w-md">
            Each litter is planned around health clearances and family readiness. Select a pairing
            below to reserve your place on the waitlist.
          </p>
        </div>

        {loading ? (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#F7F4EE] border border-[#E6E0D4] p-6 h-64 animate-pulse" />
            <div className="bg-[#F7F4EE] border border-[#E6E0D4] p-6 h-64 animate-pulse" />
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {litters.map((litter) => (
              <article
                key={litter.id}
                className="bg-[#F7F4EE] border border-[#E6E0D4] p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs text-[#57534E] flex flex-wrap items-center gap-2 mb-3">
                    <span className="font-medium text-[#78350F]">{litter.seasonLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{litter.status}</span>
                    <span aria-hidden="true">·</span>
                    <span>{litter.kennelLocation}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-medium text-[#1C1917]">
                    {litter.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#57534E]">{litter.expectedDate}</p>

                  <dl className="mt-5 grid grid-cols-2 gap-4 py-4 border-y border-[#E6E0D4]">
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#57534E]">Sire</dt>
                      <dd className="mt-1 text-sm font-medium text-[#1C1917]">
                        {litter.sireName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#57534E]">Dam</dt>
                      <dd className="mt-1 text-sm font-medium text-[#1C1917]">
                        {litter.damName}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-5 text-sm text-[#57534E] leading-relaxed">
                    {litter.breedingNotes}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E6E0D4] flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-[#1C1917] tabular-nums">
                    <span className="font-mono font-medium text-[#14532D]">
                      {litter.openSpots} of {litter.waitlistCapacity}
                    </span>{' '}
                    waitlist spots open
                  </div>
                  <button
                    type="button"
                    onClick={() => onInquireLitter(litter)}
                    className="px-4 py-2 text-sm font-medium bg-[#14532D] text-[#FBF9F5] hover:bg-[#14532D]/90 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Inquire for This Pairing
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Puppy Care & Early Socialization Protocol */}
        <div className="mt-16 pt-14 border-t border-[#E6E0D4] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <EditorialImage
              imageKey="puppies"
              aspectClassName="aspect-[4/3]"
              showCaption
            />
          </div>
          <div className="lg:col-span-6">
            <p className="text-xs tracking-widest uppercase text-[#78350F] mb-2">
              Early Raising Standard
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1917]">
              Prepared for both field and family from day one.
            </h3>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {PUPPY_RAISING_PROTOCOLS.map((item) => (
                <div key={item.title} className="border-t border-[#E6E0D4] pt-4">
                  <h4 className="font-serif text-lg font-medium text-[#1C1917]">{item.title}</h4>
                  <p className="mt-1.5 text-sm text-[#57534E] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="border-b border-[#E6E0D4] bg-[#F7F4EE]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="pb-8 border-b border-[#E6E0D4] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#78350F] mb-2">
              In Field & Home
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917]">
              Words from Flanagan Springs Owners
            </h2>
          </div>
          <p className="text-sm text-[#57534E] max-w-md">
            Stories from upland hunters and sporting families raising Ryman-type setters from our
            Winchester and Sedalia pairings.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {OWNER_TESTIMONIALS.map((item) => (
            <figure
              key={item.ownerName}
              className="m-0 bg-[#FBF9F5] border border-[#E6E0D4] flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EBE6DF] border-b border-[#E6E0D4]">
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 flex flex-col justify-between p-6 sm:p-7">
                <blockquote className="m-0 font-serif italic text-base sm:text-lg text-[#1C1917] leading-relaxed">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 pt-4 border-t border-[#E6E0D4] min-h-[4rem]">
                  <p className="text-sm font-medium text-[#1C1917]">{item.ownerName}</p>
                  <p className="mt-0.5 text-xs text-[#57534E]">
                    {item.location} · {item.dogDetail}
                  </p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FieldDispatchesAndContactSection() {
  return (
    <section id="kennels" className="border-b border-[#E6E0D4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* Field Dispatches / Instagram & Field Film */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E6E0D4]">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#78350F] mb-2">
              Field Journal & Film
            </p>
            <h2 className="font-serif text-3xl font-medium text-[#1C1917]">
              Dispatches from @flanaganspringskennel
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <a
              href={YOUTUBE_WATCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#78350F] hover:underline underline-offset-4 whitespace-nowrap"
            >
              Wyoming Upland Hunt Film
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.instagram.com/flanaganspringskennel/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D] hover:underline underline-offset-4 whitespace-nowrap"
            >
              Follow on Instagram
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {FIELD_DISPATCHES.map((dispatch) => (
            <article key={dispatch.title} className="bg-[#FBF9F5] border border-[#E6E0D4] p-6">
              <p className="text-xs text-[#57534E] mb-2">
                {dispatch.season} · {dispatch.handle}
              </p>
              <h3 className="font-serif text-xl font-medium text-[#1C1917]">{dispatch.title}</h3>
              <p className="mt-2.5 text-sm text-[#57534E] leading-relaxed">{dispatch.excerpt}</p>
            </article>
          ))}
        </div>

        {/* Two Kentucky Kennel Households */}
        <div className="mt-14 pt-12 border-t border-[#E6E0D4]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <KennelLogo className="h-12 sm:h-14 w-auto shrink-0" />
              <div>
                <p className="text-xs tracking-widest uppercase text-[#78350F] mb-1">
                  Kentucky Kennels
                </p>
                <h2 className="font-serif text-3xl font-medium text-[#1C1917]">
                  Reach Our Families Directly
                </h2>
              </div>
            </div>
            <a
              href="mailto:flanaganspringskennel@gmail.com"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1C1917] hover:text-[#14532D]"
            >
              <Mail className="w-4 h-4 text-[#78350F]" />
              flanaganspringskennel@gmail.com
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {KENNEL_HOUSEHOLDS.map((kennel) => (
              <div key={kennel.cityState} className="bg-[#FBF9F5] border border-[#E6E0D4] p-6 sm:p-8">
                <p className="text-xs text-[#78350F] uppercase tracking-wider mb-1">
                  {kennel.region} · {kennel.cityState}
                </p>
                <h3 className="font-serif text-2xl font-medium text-[#1C1917]">
                  {kennel.stewards}
                </h3>
                <p className="mt-2 text-sm text-[#57534E] flex items-start gap-2">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#78350F]" />
                  <span>{kennel.address}</span>
                </p>
                <div className="mt-5 pt-4 border-t border-[#E6E0D4] flex flex-wrap gap-6">
                  {kennel.contacts.map((person) => (
                    <a
                      key={person.label}
                      href={person.href}
                      className="inline-flex items-center gap-2 text-sm text-[#1C1917] hover:text-[#14532D] tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#78350F]" />
                      <span>
                        {person.label}: {person.phone}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
