import { ExternalLink, FileText, Globe2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ServiceCard({ service }) {
  const { language, t } = useLanguage();
  const title = language === 'hi' ? service.nameHi : service.nameEn;
  const desc = language === 'hi' ? service.descHi : service.descEn;

  return (
    <article className="kamal-card flex flex-col justify-between p-5">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-bold text-brand-800">
            <Globe2 className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
            {t.common.officialLinkBadge}
          </span>
          <span className="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
            {service.scope}
          </span>
        </div>

        <h3 className="mt-3 text-base font-extrabold text-navy-800">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{desc}</p>

        {service.docs && (
          <div className="mt-3 rounded-xl border border-slate-100 bg-surface p-3">
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-navy-700">
              <FileText className="h-3.5 w-3.5 text-saffron-600" aria-hidden="true" />
              {t.common.requiredDocs}
            </p>
            <p className="mt-1 text-xs text-slate-700">{service.docs.join(' • ')}</p>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
        <span className="truncate text-[11px] font-semibold text-slate-500">
          {service.officialDomain}
        </span>
        <a
          href={service.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="kamal-btn-primary shrink-0 px-3.5 py-2 text-xs"
        >
          <span>{t.common.visitOfficial}</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
