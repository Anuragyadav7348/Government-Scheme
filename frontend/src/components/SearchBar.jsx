import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ExternalLink, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  farmerPortals,
  jobPortals,
  latestSchemes,
  popularServices,
  studentPortals,
} from '../data/verifiedData';

const QUICK_TAGS = ['Aadhaar', 'PAN', 'Scholarship', 'PM Kisan', 'Ayushman', 'UP e-District'];

export default function SearchBar({ schemesSource = latestSchemes, onSearchSubmit }) {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  const searchableItems = useMemo(() => {
    const schemeEntries = schemesSource.map((s) => ({
      id: `scheme-${s.slug || s.id}`,
      kind: 'scheme',
      badge: language === 'hi' ? 'योजना गाइड' : 'Scheme Guide',
      title: language === 'hi' ? s.nameHi : s.nameEn,
      altTitle: language === 'hi' ? s.nameEn : s.nameHi,
      desc: language === 'hi' ? s.summaryHi : s.summaryEn,
      internalPath: `/schemes/${s.slug || s.id}`,
      officialUrl: s.officialUrl,
      officialDomain: s.officialDomain,
    }));

    const normalizeExternal = (items, badge) =>
      items.map((item) => ({
        id: `${badge}-${item.id}`,
        kind: 'portal',
        badge,
        title: language === 'hi' ? item.nameHi : item.nameEn,
        altTitle: language === 'hi' ? item.nameEn : item.nameHi,
        desc: language === 'hi' ? item.descHi : item.descEn,
        officialUrl: item.officialUrl,
        officialDomain: item.officialDomain,
      }));

    return [
      ...schemeEntries,
      ...normalizeExternal(popularServices, language === 'hi' ? 'सरकारी पोर्टल' : 'Gov Portal'),
      ...normalizeExternal(studentPortals, language === 'hi' ? 'छात्र पोर्टल' : 'Student Portal'),
      ...normalizeExternal(farmerPortals, language === 'hi' ? 'किसान पोर्टल' : 'Farmer Portal'),
      ...normalizeExternal(jobPortals, language === 'hi' ? 'रोजगार पोर्टल' : 'Jobs Portal'),
    ];
  }, [language, schemesSource]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return searchableItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          (item.altTitle && item.altTitle.toLowerCase().includes(q)) ||
          (item.desc && item.desc.toLowerCase().includes(q)) ||
          item.officialDomain.toLowerCase().includes(q)
      )
      .slice(0, 7);
  }, [query, searchableItems]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (onSearchSubmit) {
      onSearchSubmit(trimmed);
      setFocused(false);
      return;
    }
    if (trimmed) {
      navigate(`/schemes?q=${encodeURIComponent(trimmed)}`);
      setFocused(false);
    } else {
      navigate('/schemes');
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <form
        role="search"
        onSubmit={handleSubmit}
        className="flex flex-col gap-2 rounded-2xl border-2 border-navy-200 bg-white p-2 shadow-card-hover transition-colors focus-within:border-saffron-500 sm:flex-row sm:items-center"
      >
        <div className="flex flex-1 items-center">
          <Search className="ml-3 h-5 w-5 shrink-0 text-navy-700" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 180)}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.hero.searchPlaceholder}
            aria-label={t.hero.searchPlaceholder}
            className="w-full bg-transparent px-3 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-base"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="mr-1 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <button
          type="submit"
          className="kamal-btn-primary shrink-0 px-6 py-3"
        >
          <span>{t.hero.searchButton}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>

      {/* Quick tags */}
      <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2 text-xs">
        <span className="font-semibold text-slate-500">{t.hero.quickTagsLabel}</span>
        {QUICK_TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => {
              setQuery(tag);
              setFocused(true);
            }}
            className="rounded-full border border-slate-200 bg-white px-3 py-1 font-semibold text-navy-700 shadow-sm transition-colors hover:border-saffron-400 hover:bg-saffron-50"
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Live Autocomplete */}
      {focused && query.trim().length > 0 && (
        <div
          role="region"
          aria-live="polite"
          className="absolute left-0 right-0 top-[70px] z-30 overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-2xl"
        >
          {matches.length > 0 ? (
            <ul className="divide-y divide-slate-100">
              {matches.map((item) => (
                <li key={item.id}>
                  {item.kind === 'scheme' ? (
                    <Link
                      to={item.internalPath}
                      className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-surface"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="rounded-md bg-navy-50 px-2 py-0.5 text-[10px] font-bold uppercase text-navy-700">
                            {item.badge}
                          </span>
                          <span className="truncate text-sm font-bold text-navy-800">
                            {item.title}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-slate-500">
                          {item.officialDomain} — {item.desc}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-navy-700" aria-hidden="true" />
                    </Link>
                  ) : (
                    <a
                      href={item.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-brand-50/60"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="rounded-md bg-brand-50 px-2 py-0.5 text-[10px] font-bold uppercase text-brand-800">
                            {item.badge}
                          </span>
                          <span className="truncate text-sm font-bold text-slate-900">
                            {item.title}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-slate-500">
                          {item.officialDomain} — {item.desc}
                        </p>
                      </div>
                      <ExternalLink className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-4 text-sm text-slate-600">{t.common.noResults}</p>
          )}
        </div>
      )}
    </div>
  );
}
