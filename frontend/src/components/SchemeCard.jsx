import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileText,
  ListChecks,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function SchemeCard({ scheme }) {
  const { language, t } = useLanguage();
  const title = language === 'hi' ? scheme.nameHi : scheme.nameEn;
  const summary = language === 'hi' ? scheme.summaryHi : scheme.summaryEn;
  const eligibility = language === 'hi' ? scheme.eligibilityHi : scheme.eligibilityEn;
  const benefits =
    language === 'hi'
      ? scheme.benefitsHi || scheme.summaryHi
      : scheme.benefitsEn || scheme.summaryEn;
  const process =
    language === 'hi'
      ? scheme.processHi || 'आधिकारिक पोर्टल पर जाकर ऑनलाइन पंजीकरण व आवेदन पूरा करें।'
      : scheme.processEn || 'Visit the official government portal to register and apply online.';
  const slug = scheme.slug || scheme.id;

  return (
    <article className="kamal-card flex flex-col justify-between p-5">
      <div>
        {/* Category & State Tags */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full bg-navy-50 px-2.5 py-0.5 text-[11px] font-bold text-navy-700">
              {scheme.category}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-saffron-50 px-2 py-0.5 text-[10px] font-semibold text-saffron-700">
              <BookOpen className="h-3 w-3" aria-hidden="true" />
              {t.common.infoSummaryBadge}
            </span>
          </div>
          <span className="rounded-full border border-slate-200 bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
            {scheme.state}
          </span>
        </div>

        {/* Name & Short Description */}
        <h3 className="mt-3 text-base font-extrabold leading-snug text-navy-800">
          <Link to={`/schemes/${slug}`} className="hover:text-brand-700">
            {title}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{summary}</p>

        {/* Full Requested Details: Eligibility, Benefits, Required Docs, Application Process */}
        <div className="mt-3.5 space-y-2 rounded-xl border border-slate-100 bg-surface p-3.5 text-xs">
          <p className="text-slate-700">
            <span className="font-bold text-navy-800">{t.common.eligibility}: </span>
            {eligibility}
          </p>
          <p className="flex items-start gap-1.5 text-slate-700">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-700" aria-hidden="true" />
            <span>
              <span className="font-bold text-navy-800">{t.common.benefits}: </span>
              {benefits}
            </span>
          </p>
          {scheme.docs && scheme.docs.length > 0 && (
            <p className="flex items-start gap-1.5 text-slate-700">
              <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-saffron-600" aria-hidden="true" />
              <span>
                <span className="font-bold text-navy-800">{t.common.requiredDocs}: </span>
                {scheme.docs.join(', ')}
              </span>
            </p>
          )}
          <p className="flex items-start gap-1.5 text-slate-700">
            <ListChecks className="mt-0.5 h-3.5 w-3.5 shrink-0 text-navy-700" aria-hidden="true" />
            <span className="line-clamp-2">
              <span className="font-bold text-navy-800">{t.common.process}: </span>
              {process}
            </span>
          </p>
        </div>
      </div>

      {/* Official Government Website Link & Clear Apply Now Button */}
      <div className="mt-4 border-t border-slate-100 pt-3.5">
        <p className="mb-3 truncate text-[11px] font-semibold text-slate-500">
          {t.common.officialLinkBadge}:{' '}
          <a
            href={scheme.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-navy-700 underline decoration-slate-300 hover:text-brand-700"
          >
            {scheme.officialDomain}
          </a>
        </p>

        <div className="flex flex-col gap-2 sm:flex-row">
          <Link
            to={`/schemes/${slug}`}
            className="kamal-btn-outline flex-1 px-3 py-2.5 text-xs"
          >
            <span>{t.common.viewDetails}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <a
            href={scheme.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-700 px-3.5 py-2.5 text-xs font-extrabold text-white shadow-md shadow-brand-700/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-800 hover:shadow-lg"
          >
            <span>{t.common.applyNow}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
