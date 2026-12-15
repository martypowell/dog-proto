import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { KennelLogo } from './KennelLogo';

interface TopBarProps {
  onNavigate: (sectionId: string) => void;
  onApplyClick: () => void;
}

const NAV_ITEMS = [
  { id: 'philosophy', label: 'Philosophy' },
  { id: 'setters', label: 'Our Setters' },
  { id: 'litters', label: 'Litters' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'kennels', label: 'Kennels' },
];

export function TopBar({ onNavigate, onApplyClick }: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F4EE]/95 backdrop-blur-sm border-b border-[#E6E0D4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line setter mark + heading text */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('top');
          }}
          className="inline-flex items-center gap-3 font-serif text-lg sm:text-xl lg:text-2xl font-medium tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B43812]"
        >
          <KennelLogo className="h-8 sm:h-9 w-auto shrink-0" />
          <span>Flanagan Springs Kennel</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#57534E]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="py-1.5 hover:text-[#1C1917] hover:underline underline-offset-4 decoration-[#B43812] decoration-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B43812]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onApplyClick();
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium bg-[#B43812] text-[#FBF9F5] hover:bg-[#9B2F0E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B43812] cursor-pointer"
          >
            Apply for Puppy
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#1C1917] border border-[#E6E0D4] bg-[#FBF9F5] hover:bg-[#EBE6DF] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E6E0D4] bg-[#FBF9F5] px-4 py-4 space-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="block py-2.5 px-2 text-sm font-medium text-[#1C1917] border-b border-[#E6E0D4]/60 last:border-b-0"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onApplyClick();
            }}
            className="w-full mt-2 px-4 py-2.5 text-sm font-medium bg-[#B43812] text-[#FBF9F5] hover:bg-[#9B2F0E] transition-colors whitespace-nowrap cursor-pointer"
          >
            Apply for Puppy
          </button>
        </div>
      )}
    </header>
  );
}
