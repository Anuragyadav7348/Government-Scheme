import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SchemeCard from '../components/SchemeCard';
import { EmptyState, ErrorNotice, SkeletonGrid } from '../components/StateFeedback';
import { mapBackendSchemeToCard, searchSchemes } from '../services/api';
import { latestSchemes, schemeCategories } from '../data/verifiedData';

export default function SchemesPage() {
  const { language, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [stateScope, setStateScope] = useState(searchParams.get('state') || '');
  const [gender, setGender] = useState(searchParams.get('gender') || '');

  const [schemes, setSchemes] = useState(latestSchemes);
  const [loading, setLoading] = useState(true);
  const [apiNotice, setApiNotice] = useState(false);

  const filterLocally = useCallback(
    (list) =>
      list.filter((s) => {
        const qLower = query.trim().toLowerCase();
        const matchQ =
          !qLower ||
          s.nameEn.toLowerCase().includes(qLower) ||
          s.nameHi.toLowerCase().includes(qLower) ||
          s.summaryEn.toLowerCase().includes(qLower) ||
          s.summaryHi.toLowerCase().includes(qLower) ||
          s.officialDomain.toLowerCase().includes(qLower);

        const matchCat =
          !category ||
          s.categorySlug === category ||
          s.category.toLowerCase() === category.toLowerCase();

        const matchState =
          !stateScope || s.state === stateScope || s.state === 'All India';

        const matchGender =
          !gender ||
          !s.genderEligibility ||
          s.genderEligibility === 'All' ||
          s.genderEligibility.toLowerCase() === gender.toLowerCase();

        return matchQ && matchCat && matchState && matchGender;
      }),
    [query, category, stateScope, gender]
  );

  const loadFilteredSchemes = useCallback(async () => {
    setLoading(true);
    setApiNotice(false);
    try {
      const data = await searchSchemes({
        q: query.trim() || undefined,
        category: category || undefined,
        state: stateScope || undefined,
        gender: gender || undefined,
      });
      if (Array.isArray(data)) {
        setSchemes(data.map(mapBackendSchemeToCard));
      } else {
        setSchemes(filterLocally(latestSchemes));
      }
    } catch {
      setApiNotice(true);
      setSchemes(filterLocally(latestSchemes));
    } finally {
      setLoading(false);
    }
  }, [query, category, stateScope, gender, filterLocally]);

  useEffect(() => {
    loadFilteredSchemes();
  }, [loadFilteredSchemes]);

  useEffect(() => {
    const next = {};
    if (query.trim()) next.q = query.trim();
    if (category) next.category = category;
    if (stateScope) next.state = stateScope;
    if (gender) next.gender = gender;
    setSearchParams(next, { replace: true });
  }, [query, category, stateScope, gender, setSearchParams]);

  const clearAll = () => {
    setQuery('');
    setCategory('');
    setStateScope('');
    setGender('');
  };

  return (
    <div className="bg-surface py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
          <h1 className="text-2xl font-extrabold text-navy-800 sm:text-3xl">
            {language === 'hi' ? 'सरकारी योजना निर्देशिका' : 'Government Schemes Directory'}
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-600">
            {language === 'hi'
              ? 'राज्य, श्रेणी और कीवर्ड के आधार पर योजनाएं खोजें और सीधे आधिकारिक .gov.in पोर्टल पर जाएं।'
              : 'Search and filter central and state schemes by category, region, or keyword, then visit official .gov.in portals directly.'}
          </p>

          {/* Search & Filter Controls */}
          <div className="mt-6 grid gap-3 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <Search
                className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.hero.searchPlaceholder}
                aria-label="Filter schemes by keyword"
                className="w-full rounded-xl border border-slate-300 bg-surface py-2.5 pl-10 pr-9 text-sm font-medium text-slate-900 focus:border-navy-600 focus:bg-white focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear keyword"
                  className="absolute right-2.5 top-2.5 rounded p-0.5 text-slate-400 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="md:col-span-3">
              <select
                value={stateScope}
                onChange={(e) => setStateScope(e.target.value)}
                aria-label="Filter by state"
                className="w-full rounded-xl border border-slate-300 bg-surface px-3 py-2.5 text-sm font-medium text-slate-800 focus:border-navy-600 focus:bg-white focus:outline-none"
              >
                <option value="">{language === 'hi' ? 'सभी राज्य / भारत' : 'All States / India'}</option>
                <option value="Uttar Pradesh">Uttar Pradesh</option>
                <option value="All India">All India (Central)</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                aria-label="Filter by gender eligibility"
                className="w-full rounded-xl border border-slate-300 bg-surface px-3 py-2.5 text-sm font-medium text-slate-800 focus:border-navy-600 focus:bg-white focus:outline-none"
              >
                <option value="">{language === 'hi' ? 'सभी वर्ग' : 'All Genders'}</option>
                <option value="Female">{language === 'hi' ? 'महिलाएं' : 'Female / Women'}</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <button
                type="button"
                onClick={clearAll}
                className="kamal-btn-outline w-full py-2.5 text-xs"
              >
                <Filter className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.common.clearFilters}</span>
              </button>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory('')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                category === ''
                  ? 'bg-navy-700 text-white'
                  : 'bg-surface text-slate-700 hover:bg-navy-50 hover:text-navy-700'
              }`}
            >
              {language === 'hi' ? 'सभी श्रेणियां' : 'All Categories'}
            </button>
            {schemeCategories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setCategory(cat.slug)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  category === cat.slug
                    ? 'bg-navy-700 text-white'
                    : 'bg-surface text-slate-700 hover:bg-navy-50 hover:text-navy-700'
                }`}
              >
                {language === 'hi' ? cat.nameHi : cat.nameEn}
              </button>
            ))}
          </div>
        </div>

        {apiNotice && (
          <ErrorNotice
            message={t.common.errorRetry}
            retryLabel={t.common.retryBtn}
            onRetry={loadFilteredSchemes}
          />
        )}

        {loading ? (
          <SkeletonGrid count={6} />
        ) : schemes.length === 0 ? (
          <EmptyState
            title={t.common.noResults}
            actionLabel={t.common.clearFilters}
            onAction={clearAll}
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {schemes.map((scheme) => (
              <SchemeCard key={scheme.id} scheme={scheme} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
