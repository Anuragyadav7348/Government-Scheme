import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import ServiceCard from '../components/ServiceCard';
import { EmptyState } from '../components/StateFeedback';
import { popularServices } from '../data/verifiedData';

export default function ServicesPage() {
  const { language, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('');

  const categories = useMemo(
    () => Array.from(new Set(popularServices.map((s) => s.category))),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return popularServices.filter((s) => {
      const matchCat = !selectedCat || s.category === selectedCat;
      const matchQ =
        !q ||
        s.nameEn.toLowerCase().includes(q) ||
        s.nameHi.toLowerCase().includes(q) ||
        s.descEn.toLowerCase().includes(q) ||
        s.officialDomain.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [query, selectedCat]);

  return (
    <div className="bg-surface py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
          <h1 className="text-2xl font-extrabold text-navy-800 sm:text-3xl">
            {t.sections.officialPortals.title}
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-600">
            {t.sections.officialPortals.subtitle}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  language === 'hi'
                    ? 'आधार, पैन, यूपी ई-डिस्ट्रिक्ट, आयुष्मान खोजें...'
                    : 'Search Aadhaar, PAN, UP e-District, Ayushman...'
                }
                aria-label="Search government portals"
                className="w-full rounded-xl border border-slate-300 bg-surface py-2.5 pl-10 pr-9 text-sm font-medium text-slate-900 focus:border-navy-600 focus:bg-white focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-2.5 rounded p-0.5 text-slate-400 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCat('')}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  selectedCat === ''
                    ? 'bg-navy-700 text-white'
                    : 'bg-surface text-slate-700 hover:bg-navy-50'
                }`}
              >
                {language === 'hi' ? 'सभी' : 'All'}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    selectedCat === cat
                      ? 'bg-navy-700 text-white'
                      : 'bg-surface text-slate-700 hover:bg-navy-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title={t.common.noResults}
            actionLabel={t.common.clearFilters}
            onAction={() => {
              setQuery('');
              setSelectedCat('');
            }}
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
