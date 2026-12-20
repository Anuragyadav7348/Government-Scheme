import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileText,
  Info,
  ShieldAlert,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { EmptyState, SkeletonGrid } from '../components/StateFeedback';
import { fetchSchemeBySlug, mapBackendSchemeToCard } from '../services/api';
import { latestSchemes } from '../data/verifiedData';

export default function SchemeDetailPage() {
  const { slug } = useParams();
  const { language, t } = useLanguage();
  const [scheme, setScheme] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);

    const localMatch = latestSchemes.find(
      (s) => s.slug === slug || s.id === slug
    );

    fetchSchemeBySlug(slug)
      .then((data) => {
        if (active && data) {
          setScheme(mapBackendSchemeToCard(data));
        }
      })
      .catch(() => {
        if (active) {
          setScheme(localMatch || null);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <SkeletonGrid count={1} />
      </div>
    );
  }

  if (!scheme) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <EmptyState
          title={
            language === 'hi'
              ? 'यह योजना हमारे डेटाबेस में नहीं मिली।'
              : 'Scheme guide not found in our directory.'
          }
          actionLabel={t.nav.schemes}
          onAction={() => window.history.back()}
        />
      </div>
    );
  }

  const title = language === 'hi' ? scheme.nameHi : scheme.nameEn;
  const summary = language === 'hi' ? scheme.summaryHi : scheme.summaryEn;
  const benefits = language === 'hi' ? scheme.benefitsHi || scheme.summaryHi : scheme.benefitsEn || scheme.summaryEn;
  const eligibility = language === 'hi' ? scheme.eligibilityHi : scheme.eligibilityEn;
  const process =
    language === 'hi'
      ? scheme.processHi || 'आधिकारिक पोर्टल पर जाकर ऑनलाइन आवेदन व दस्तावेज सत्यापन पूरा करें।'
      : scheme.processEn || 'Visit the official government portal linked on this page and complete registration with required KYC documents.';

  return (
    <div className="bg-surface py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/schemes"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-bold text-navy-700 hover:text-brand-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.nav.schemes}</span>
        </Link>

        {/* Informational Header Card */}
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-navy-50 px-3 py-1 text-xs font-bold text-navy-700">
                {scheme.category}
              </span>
              <span className="rounded-full bg-saffron-50 px-3 py-1 text-xs font-bold text-saffron-700">
                {scheme.state}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-surface px-3 py-1 text-xs font-semibold text-slate-700">
                <BookOpen className="h-3.5 w-3.5 text-navy-700" aria-hidden="true" />
                {t.common.infoSummaryBadge}
              </span>
            </div>

            {scheme.lastUpdated && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {t.common.lastUpdated}: {scheme.lastUpdated}
              </span>
            )}
          </div>

          <h1 className="mt-4 text-2xl font-extrabold text-navy-800 sm:text-3xl">{title}</h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">{summary}</p>

          {/* Clearly separated Official Portal Callout */}
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border-2 border-brand-200 bg-brand-50/60 p-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-brand-800">
                {t.common.officialLinkBadge}
              </p>
              <p className="mt-1 text-sm font-bold text-navy-900">
                {scheme.sourceAuthority || scheme.officialDomain}
              </p>
              <p className="text-xs text-slate-600">{scheme.officialUrl}</p>
            </div>
            <a
              href={scheme.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-700 px-6 py-3.5 text-sm font-extrabold text-white shadow-md shadow-brand-700/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-800 hover:shadow-lg"
            >
              <span>{t.common.applyNow}</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Detail Sections */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-surface p-5">
              <h2 className="flex items-center gap-2 text-base font-extrabold text-navy-800">
                <CheckCircle2 className="h-4 w-4 text-brand-700" aria-hidden="true" />
                {t.common.benefits}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{benefits}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-surface p-5">
              <h2 className="flex items-center gap-2 text-base font-extrabold text-navy-800">
                <Info className="h-4 w-4 text-saffron-600" aria-hidden="true" />
                {t.common.eligibility}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{eligibility}</p>
              {(scheme.ageGroup || scheme.incomeGroup) && (
                <p className="mt-3 text-xs font-semibold text-navy-700">
                  {scheme.ageGroup} • {scheme.incomeGroup}
                </p>
              )}
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="flex items-center gap-2 text-base font-extrabold text-navy-800">
                <FileText className="h-4 w-4 text-navy-700" aria-hidden="true" />
                {t.common.requiredDocs}
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {(scheme.docs || []).map((doc) => (
                  <li key={doc} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-brand-700" aria-hidden="true" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="text-base font-extrabold text-navy-800">{t.common.process}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{process}</p>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-saffron-200 bg-saffron-50 p-4 text-xs text-navy-900">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-saffron-700" aria-hidden="true" />
            <p>{t.footer.disclaimerBody}</p>
          </div>
        </article>
      </div>
    </div>
  );
}
