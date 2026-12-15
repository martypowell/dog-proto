import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { SetterProfile } from '../types/kennel';
import { EditorialImage } from './EditorialImage';

interface SetterDetailDrawerProps {
  setter: SetterProfile | null;
  onClose: () => void;
  onInquire: () => void;
}

export function SetterDetailDrawer({ setter, onClose, onInquire }: SetterDetailDrawerProps) {
  useEffect(() => {
    if (!setter) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setter, onClose]);

  if (!setter) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-end bg-[#1C1917]/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="setter-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl h-full overflow-y-auto bg-[#FBF9F5] border-l border-[#E6E0D4] p-6 sm:p-8 flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E6E0D4]">
            <div>
              <p className="text-xs tracking-widest uppercase text-[#B43812] font-medium mb-1.5">
                {setter.role} · {setter.sex} · {setter.kennelLocation}
              </p>
              <h2
                id="setter-drawer-title"
                className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1917]"
              >
                {setter.callName}
              </h2>
              <p className="text-sm text-[#57534E] mt-1">{setter.registeredName}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close setter profile"
              className="w-10 h-10 shrink-0 inline-flex items-center justify-center border border-[#E6E0D4] text-[#57534E] hover:text-[#1C1917] hover:bg-[#EBE6DF] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-6">
            <EditorialImage
              imageKey={setter.imageKey}
              aspectClassName="aspect-[4/3]"
              showCaption
              customCaption={`${setter.registeredName} — ${setter.color}`}
            />
          </div>

          <dl className="mt-6 divide-y divide-[#E6E0D4] border-y border-[#E6E0D4]">
            <div className="py-3.5 grid grid-cols-3 gap-4">
              <dt className="text-xs uppercase tracking-wider text-[#57534E]">Weight & Coat</dt>
              <dd className="col-span-2 text-sm text-[#1C1917] tabular-nums">
                {setter.weightLbs} · {setter.color}
              </dd>
            </div>
            <div className="py-3.5 grid grid-cols-3 gap-4">
              <dt className="text-xs uppercase tracking-wider text-[#57534E]">Bloodline</dt>
              <dd className="col-span-2 text-sm text-[#1C1917]">{setter.lineNote}</dd>
            </div>
            <div className="py-3.5 grid grid-cols-3 gap-4">
              <dt className="text-xs uppercase tracking-wider text-[#57534E]">Field Style</dt>
              <dd className="col-span-2 text-sm text-[#1C1917] leading-relaxed">
                {setter.fieldStyle}
              </dd>
            </div>
            <div className="py-3.5 grid grid-cols-3 gap-4">
              <dt className="text-xs uppercase tracking-wider text-[#57534E]">Temperament</dt>
              <dd className="col-span-2 text-sm text-[#1C1917] leading-relaxed">
                {setter.temperament}
              </dd>
            </div>
            <div className="py-3.5 grid grid-cols-3 gap-4">
              <dt className="text-xs uppercase tracking-wider text-[#57534E]">Clearances</dt>
              <dd className="col-span-2 text-sm text-[#14532D] font-medium">
                {setter.healthClearances}
              </dd>
            </div>
          </dl>
        </div>

        <div className="pt-6 mt-6 border-t border-[#E6E0D4] flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-[#57534E]">
            Raised at {setter.kennelLocation}
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onInquire();
            }}
            className="px-5 py-2.5 text-sm font-medium bg-[#B43812] text-[#FBF9F5] hover:bg-[#9B2F0E] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B43812]"
          >
            Inquire About Upcoming Litters
          </button>
        </div>
      </div>
    </div>
  );
}
