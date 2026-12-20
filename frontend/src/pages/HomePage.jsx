import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  Bot,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  ExternalLink,
  Filter,
  GraduationCap,
  HeartPulse,
  Home,
  MapPin,
  ShieldCheck,
  Sparkles,
  Sprout,
  UserCheck,
  Users,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SearchBar from '../components/SearchBar';
import CategoryImageCard from '../components/CategoryImageCard';
import SchemeCard from '../components/SchemeCard';
import ServiceCard from '../components/ServiceCard';
import AdSlot from '../components/AdSlot';
import { EmptyState, ErrorNotice, SkeletonGrid } from '../components/StateFeedback';
import { fetchSchemes, mapBackendSchemeToCard, searchSchemes } from '../services/api';
import {
  announcements,
  heroBannerImage,
  latestSchemes,
  popularServices,
  schemeCategories,
  stateDirectories,
} from '../data/verifiedData';

const CATEGORY_ICONS = {
  student: GraduationCap,
  farmer: Sprout,
  'women-welfare': Users,
  employment: Briefcase,
  business: Building2,
  'senior-citizens': UserCheck,
  health: HeartPulse,
  housing: Home,
};

function SectionHeader({ icon: Icon, title, subtitle, linkTo, linkLabel }) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div>
        <div className="flex items-center gap-2.5">
          {Icon && (
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-navy-700 text-white shadow-sm">
              <Icon className="h-4 w-4 text-saffron-300" aria-hidden="true" />
            </span>
          )}
          <h2 className="text-xl font-extrabold tracking-tight text-navy-800 sm:text-2xl">
            {title}
          </h2>
        </div>
        {subtitle && <p className="mt-1.5 text-sm text-slate-600">{subtitle}</p>}
      </div>
      {linkTo && linkLabel && (
        <Link
          to={linkTo}
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-brand-700 transition-colors hover:text-navy-700"
        >
          <span>{linkLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export default function HomePage() {
  const { language, t } = useLanguage();
  const [heroImgError, setHeroImgError] = useState(false);
  const [schemes, setSchemes] = useState(latestSchemes);
  const [loadingSchemes, setLoadingSchemes] = useState(true);
  const [apiNotice, setApiNotice] = useState(false);

  // Eligibility checker state
  const [eligState, setEligState] = useState('Uttar Pradesh');
  const [eligCategory, setEligCategory] = useState('');
  const [eligAge, setEligAge] = useState('');
  const [eligGender, setEligGender] = useState('');
  const [eligLoading, setEligLoading] = useState(false);
  const [eligResults, setEligResults] = useState(latestSchemes.slice(0, 3));

  const loadSchemes = useCallback(async () => {
    setLoadingSchemes(true);
    setApiNotice(false);
    try {
      const data = await fetchSchemes();
      if (Array.isArray(data) && data.length > 0) {
        const mapped = data.map(mapBackendSchemeToCard);
        setSchemes(mapped);
        setEligResults(mapped.slice(0, 3));
      }
    } catch {
      setApiNotice(true);
    } finally {
      setLoadingSchemes(false);
    }
  }, []);

  useEffect(() => {
    loadSchemes();
  }, [loadSchemes]);

  const runEligibilityCheck = async (e) => {
    e.preventDefault();
    setEligLoading(true);

    const localFilter = (list) =>
      list.filter((s) => {
        const matchState =
          !eligState || s.state === eligState || s.state === 'All India';
        const matchCat =
          !eligCategory ||
          s.categorySlug === eligCategory ||
          s.category.toLowerCase().includes(eligCategory.toLowerCase());
        const matchGender =
          !eligGender ||
          !s.genderEligibility ||
          s.genderEligibility === 'All' ||
          s.genderEligibility.toLowerCase() === eligGender.toLowerCase();
        const matchAge =
          !eligAge ||
          !s.ageGroup ||
          s.ageGroup.toLowerCase().includes(eligAge.toLowerCase()) ||
          s.ageGroup === 'All Ages';
        return matchState && matchCat && matchGender && matchAge;
      });

    try {
      const data = await searchSchemes({
        state: eligState || undefined,
        category: eligCategory || undefined,
        ageGroup: eligAge || undefined,
        gender: eligGender || undefined,
      });
      if (Array.isArray(data)) {
        setEligResults(data.map(mapBackendSchemeToCard));
      } else {
        setEligResults(localFilter(schemes));
      }
    } catch {
      setEligResults(localFilter(schemes));
    } finally {
      setEligLoading(false);
    }
  };

  const resetEligibility = () => {
    setEligState('Uttar Pradesh');
    setEligCategory('');
    setEligAge('');
    setEligGender('');
    setEligResults(schemes.slice(0, 3));
  };

  const quickPrompts =
    language === 'hi'
      ? [
          'किसानों के लिए कौन सी योजनाएं हैं?',
          'छात्रवृत्ति के लिए आवश्यक दस्तावेज',
          'आवास और स्टार्टअप योजनाएं',
        ]
      : [
          'Which schemes support farmers in India?',
          'Documents needed for UP Scholarship',
          'Housing, Startup & Senior Pension portals',
        ];

  return (
    <div className="bg-surface">
      {/* FULL-BLEED PHOTOGRAPHIC HERO SECTION */}
      <section className="relative overflow-hidden bg-navy-900 py-16 sm:py-24">
        {!heroImgError && (
          <img
            src={heroBannerImage}
            alt="Indian agriculture and public welfare empowerment"
            decoding="async"
            onError={() => setHeroImgError(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        )}
        {/* Dark Navy gradient overlay for crisp text readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-navy-900/75 to-navy-950/90"
        />

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold text-saffron-200 backdrop-blur">
            <ShieldCheck className="h-4 w-4 text-brand-300" aria-hidden="true" />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="animate-fade-up mx-auto mt-5 max-w-4xl text-3xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-5xl sm:leading-[1.14]">
            {t.hero.heading}
          </h1>

          <p className="animate-fade-up mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-100 sm:text-lg">
            {t.hero.subheading}
          </p>

          {/* Prominent Search Bar */}
          <div className="mt-8">
            <SearchBar schemesSource={schemes} />
          </div>

          {/* Primary Hero Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/schemes"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-700 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-brand-950/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-800"
            >
              <span>{t.hero.ctaSchemes}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="#eligibility-checker"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-saffron-500 px-6 py-3.5 text-sm font-extrabold text-navy-950 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-saffron-400"
            >
              <Filter className="h-4 w-4" aria-hidden="true" />
              <span>{t.hero.ctaEligibility}</span>
            </a>
          </div>

          {/* Trust & Coverage Strip */}
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
            {t.hero.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/20 bg-white/10 p-4 text-white backdrop-blur-md"
              >
                <p className="text-xl font-extrabold text-saffron-300">{stat.value}</p>
                <p className="mt-0.5 text-xs font-semibold text-slate-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 8 IMAGE-BASED CATEGORY CARDS */}
        <section className="py-14">
          <SectionHeader
            icon={Compass}
            title={t.sections.categories.title}
            subtitle={t.sections.categories.subtitle}
            linkTo="/schemes"
            linkLabel={t.sections.popularSchemes.viewAll}
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {schemeCategories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.slug] || Sparkles;
              const count = schemes.filter(
                (s) =>
                  s.categorySlug === cat.slug ||
                  s.category.toLowerCase() === cat.filterValue.toLowerCase()
              ).length;

              return (
                <CategoryImageCard
                  key={cat.slug}
                  category={cat}
                  icon={Icon}
                  count={count}
                />
              );
            })}
          </div>
        </section>

        {/* POPULAR GOVERNMENT SCHEMES WITH COMPLETE SCHEME CARDS */}
        <section className="border-t border-slate-200/80 py-12">
          <SectionHeader
            icon={CheckCircle2}
            title={t.sections.popularSchemes.title}
            subtitle={t.sections.popularSchemes.subtitle}
            linkTo="/schemes"
            linkLabel={t.sections.popularSchemes.viewAll}
          />

          {apiNotice && (
            <ErrorNotice
              message={t.common.errorRetry}
              retryLabel={t.common.retryBtn}
              onRetry={loadSchemes}
            />
          )}

          {loadingSchemes ? (
            <SkeletonGrid count={6} />
          ) : schemes.length === 0 ? (
            <EmptyState title={t.common.noResults} />
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {schemes.slice(0, 6).map((scheme) => (
                <SchemeCard key={scheme.id} scheme={scheme} />
              ))}
            </div>
          )}
        </section>

        {/* INTERACTIVE ELIGIBILITY CHECKER */}
        <section
          id="eligibility-checker"
          className="my-4 rounded-3xl border border-navy-100 bg-white p-6 shadow-card sm:p-8"
        >
          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 lg:flex-row lg:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-saffron-50 px-3 py-1 text-xs font-bold text-saffron-700 ring-1 ring-saffron-200">
                <Filter className="h-3.5 w-3.5" aria-hidden="true" />
                {t.sections.eligibility.badge}
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-navy-800">
                {t.sections.eligibility.title}
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-slate-600">
                {t.sections.eligibility.subtitle}
              </p>
            </div>
            <p className="max-w-sm rounded-xl border border-slate-200 bg-surface px-3.5 py-2.5 text-xs leading-relaxed text-slate-600">
              {t.sections.eligibility.disclaimer}
            </p>
          </div>

          <form onSubmit={runEligibilityCheck} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label htmlFor="elig-state" className="block text-xs font-bold text-navy-700">
                {t.sections.eligibility.stateLabel}
              </label>
              <select
                id="elig-state"
                value={eligState}
                onChange={(e) => setEligState(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-surface px-3 py-2.5 text-sm font-medium text-slate-800 focus:border-navy-600 focus:outline-none"
              >
                <option value="">All States / India</option>
                <option value="Uttar Pradesh">Uttar Pradesh</option>
                <option value="All India">All India (Central)</option>
              </select>
            </div>

            <div>
              <label htmlFor="elig-cat" className="block text-xs font-bold text-navy-700">
                {t.sections.eligibility.categoryLabel}
              </label>
              <select
                id="elig-cat"
                value={eligCategory}
                onChange={(e) => setEligCategory(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-surface px-3 py-2.5 text-sm font-medium text-slate-800 focus:border-navy-600 focus:outline-none"
              >
                <option value="">All Categories</option>
                {schemeCategories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {language === 'hi' ? c.nameHi : c.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="elig-age" className="block text-xs font-bold text-navy-700">
                {t.sections.eligibility.ageLabel}
              </label>
              <select
                id="elig-age"
                value={eligAge}
                onChange={(e) => setEligAge(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-surface px-3 py-2.5 text-sm font-medium text-slate-800 focus:border-navy-600 focus:outline-none"
              >
                <option value="">Any Age</option>
                <option value="Student">Students / Youth</option>
                <option value="18+">18+ Adults</option>
                <option value="60+">60+ Senior Citizens</option>
              </select>
            </div>

            <div>
              <label htmlFor="elig-gender" className="block text-xs font-bold text-navy-700">
                {t.sections.eligibility.genderLabel}
              </label>
              <select
                id="elig-gender"
                value={eligGender}
                onChange={(e) => setEligGender(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-surface px-3 py-2.5 text-sm font-medium text-slate-800 focus:border-navy-600 focus:outline-none"
              >
                <option value="">All</option>
                <option value="Female">Female / Women</option>
                <option value="All">General / All</option>
              </select>
            </div>

            <div className="flex items-end gap-2">
              <button type="submit" className="kamal-btn-primary flex-1 py-2.5 text-xs sm:text-sm">
                {t.sections.eligibility.findButton}
              </button>
              <button
                type="button"
                onClick={resetEligibility}
                className="kamal-btn-outline px-3 py-2.5 text-xs"
              >
                {t.sections.eligibility.resetButton}
              </button>
            </div>
          </form>

          <div className="mt-7">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-navy-700">
              {t.sections.eligibility.resultsTitle} ({eligResults.length})
            </h3>
            {eligLoading ? (
              <SkeletonGrid count={3} />
            ) : eligResults.length === 0 ? (
              <EmptyState
                title={t.common.noResults}
                actionLabel={t.common.clearFilters}
                onAction={resetEligibility}
              />
            ) : (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {eligResults.slice(0, 3).map((scheme) => (
                  <SchemeCard key={`elig-${scheme.id}`} scheme={scheme} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* STATE-WISE SCHEME DISCOVERY */}
        <section className="py-12">
          <SectionHeader
            icon={MapPin}
            title={t.sections.stateDiscovery.title}
            subtitle={t.sections.stateDiscovery.subtitle}
          />
          <div className="grid gap-5 md:grid-cols-3">
            {stateDirectories.map((dir) => (
              <article key={dir.id} className="kamal-card flex flex-col justify-between p-6">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-saffron-50 px-3 py-1 text-[11px] font-bold text-saffron-700 ring-1 ring-saffron-200">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {language === 'hi' ? dir.badgeHi : dir.badgeEn}
                  </span>
                  <h3 className="mt-3 text-lg font-extrabold text-navy-800">
                    {language === 'hi' ? dir.nameHi : dir.nameEn}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {language === 'hi' ? dir.summaryHi : dir.summaryEn}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
                  <Link
                    to={
                      dir.id === 'all-india'
                        ? '/schemes?state=All+India'
                        : '/schemes?state=Uttar+Pradesh'
                    }
                    className="kamal-btn-outline flex-1 px-3 py-2 text-xs"
                  >
                    <span>{t.sections.stateDiscovery.exploreBtn}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={dir.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kamal-btn-primary flex-1 px-3 py-2 text-xs"
                  >
                    <span>{dir.portalDomain}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* OFFICIAL GOVERNMENT PORTAL LINKS */}
        <section className="border-t border-slate-200/80 py-12">
          <SectionHeader
            icon={ShieldCheck}
            title={t.sections.officialPortals.title}
            subtitle={t.sections.officialPortals.subtitle}
            linkTo="/services"
            linkLabel={t.sections.officialPortals.viewAll}
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {popularServices.slice(0, 8).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </section>

        <AdSlot slotName="homepage-mid" />

        {/* GOVERNMENT SCHEMES ASSISTANT */}
        <section className="my-6 overflow-hidden rounded-3xl bg-gradient-to-br from-navy-800 via-navy-700 to-navy-900 p-6 text-white shadow-card-hover sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-saffron-300 ring-1 ring-white/15">
                <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                {t.sections.aiFinder.badge}
              </span>
              <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">
                {t.sections.aiFinder.title}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200">
                {t.sections.aiFinder.subtitle}
              </p>
              <p className="mt-4 rounded-xl border border-white/15 bg-white/5 p-3 text-xs text-slate-200">
                {t.sections.aiFinder.disclaimer}
              </p>
              <Link
                to="/ai-assistant"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-saffron-500 px-6 py-3 text-sm font-bold text-navy-950 shadow-sm transition-colors hover:bg-saffron-400"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{t.sections.aiFinder.launchCta}</span>
              </Link>
            </div>

            <div className="rounded-2xl bg-white p-5 text-slate-900 shadow-xl lg:col-span-5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-navy-700">
                {t.sections.aiFinder.quickPromptsLabel}
              </p>
              <div className="mt-3 space-y-2.5">
                {quickPrompts.map((prompt) => (
                  <Link
                    key={prompt}
                    to={`/ai-assistant?q=${encodeURIComponent(prompt)}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-surface px-4 py-3 text-xs font-semibold text-navy-800 transition-colors hover:border-saffron-400 hover:bg-saffron-50"
                  >
                    <span>{prompt}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PLATFORM UPDATES & ADVISORIES */}
        <section className="py-12">
          <SectionHeader
            icon={Bell}
            title={t.sections.announcements.title}
            subtitle={t.sections.announcements.subtitle}
          />
          <div className="grid gap-4 md:grid-cols-3">
            {announcements.map((item) => (
              <article key={item.id} className="kamal-card flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full bg-navy-50 px-2.5 py-0.5 font-bold text-navy-700">
                      {language === 'hi' ? item.tagHi : item.tagEn}
                    </span>
                    <span className="font-medium text-slate-500">{item.date}</span>
                  </div>
                  <p className="mt-3 text-sm font-semibold leading-relaxed text-slate-800">
                    {language === 'hi' ? item.titleHi : item.titleEn}
                  </p>
                </div>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 hover:text-navy-700"
                >
                  <span>
                    {t.common.visitOfficial} ({item.domain})
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
