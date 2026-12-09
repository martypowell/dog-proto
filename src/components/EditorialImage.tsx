import { useState } from 'react';
import { EDITORIAL_IMAGES } from '../data/kennelCatalog';
import type { ImageKey } from '../types/kennel';

interface EditorialImageProps {
  imageKey: ImageKey;
  className?: string;
  aspectClassName?: string;
  fillHeight?: boolean;
  showCaption?: boolean;
  customCaption?: string;
  priority?: boolean;
}

export function EditorialImage({
  imageKey,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  fillHeight = false,
  showCaption = false,
  customCaption,
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);
  const asset = EDITORIAL_IMAGES[imageKey] ?? EDITORIAL_IMAGES.hero;
  const caption = customCaption ?? asset.caption;

  return (
    <figure className={`m-0 ${fillHeight ? 'h-full flex flex-col' : ''} ${className}`}>
      <div
        className={`relative w-full overflow-hidden bg-[#EBE6DF] border border-[#E6E0D4] ${
          fillHeight ? 'flex-1 min-h-[240px] sm:min-h-[320px]' : aspectClassName
        }`}
      >
        {!hasError ? (
          <img
            src={asset.src}
            alt={asset.alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setHasError(true)}
            className="w-full h-full object-cover transition-transform duration-300 ease-out"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EBE6DF] to-[#DFD8CC] text-[#57534E]">
            <svg
              aria-hidden="true"
              className="w-10 h-10 mb-3 text-[#78350F]/60"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
            >
              <path d="M4 17l5-5 4 4 3-3 4 4" />
              <rect x="3" y="4" width="18" height="16" rx="1" />
            </svg>
            <p className="font-serif text-sm text-[#1C1917] max-w-xs">{asset.alt}</p>
          </div>
        )}
      </div>
      {showCaption && (
        <figcaption className="mt-2.5 text-xs font-serif italic text-[#57534E]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
