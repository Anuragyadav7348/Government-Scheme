import { ExternalLink, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ADSENSE_ENABLED = import.meta.env.VITE_ADSENSE_ENABLED === 'true';

/**
 * Non-intrusive, AdSense-compliant container.
 * Remains completely inactive until publisher approval & VITE_ADSENSE_ENABLED=true.
 * Separated by generous spacing from action buttons to prevent accidental clicks.
 */
export default function AdSlot({ slotName = 'content', className = '' }) {
  const { t } = useLanguage();

  if (ADSENSE_ENABLED) {
    return (
      <aside
        aria-label="Advertisement"
        className={`my-8 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center ${className}`}
      >
        <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-slate-400">
          Advertisement
        </p>
        <ins
          className="adsbygoogle block"
          data-ad-client={import.meta.env.VITE_ADSENSE_CLIENT_ID || ''}
          data-ad-slot={slotName}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </aside>
    );
  }

  return (
    <aside
      aria-label={t.sections.adSlot.label}
      className={`my-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-5 text-center ${className}`}
    >
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-1.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
          <Info className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
          {t.sections.adSlot.label} • [{slotName}]
        </span>
        <p className="text-xs text-slate-500">
          {t.sections.adSlot.inactiveNote}{' '}
          <span className="inline-flex items-center gap-0.5 font-medium text-slate-600">
            ads.txt ready <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </span>
        </p>
      </div>
    </aside>
  );
}
