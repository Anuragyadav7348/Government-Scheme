import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function CategoryImageCard({ category, icon: Icon, count }) {
  const { language, t } = useLanguage();
  const [imgError, setImgError] = useState(false);

  return (
    <Link
      to={`/schemes?category=${encodeURIComponent(category.slug)}`}
      className="group relative flex min-h-[220px] flex-col justify-end overflow-hidden rounded-2xl border border-slate-200 bg-navy-900 p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
    >
      {/* Background photograph with lazy loading and smooth hover zoom */}
      {!imgError && category.imageUrl ? (
        <img
          src={category.imageUrl}
          alt={language === 'hi' ? category.nameHi : category.nameEn}
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div
          className={`absolute inset-0 bg-gradient-to-br ${category.fallbackGradient || 'from-navy-800 to-brand-800'}`}
          aria-hidden="true"
        />
      )}

      {/* Rich readability overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/55 to-navy-900/20 transition-opacity duration-300 group-hover:from-navy-950/95"
        aria-hidden="true"
      />

      {/* Top icon & count */}
      <div className="relative mb-auto flex items-center justify-between gap-2">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-navy-800 shadow-sm backdrop-blur">
          {Icon && <Icon className="h-5 w-5" aria-hidden="true" />}
        </span>
        {typeof count === 'number' && (
          <span className="rounded-full bg-saffron-500 px-2.5 py-0.5 text-[11px] font-extrabold text-navy-950 shadow-sm">
            {count} {language === 'hi' ? 'योजना' : count === 1 ? 'Scheme' : 'Schemes'}
          </span>
        )}
      </div>

      {/* Foreground title, short description & Explore button */}
      <div className="relative mt-6">
        <h3 className="text-lg font-extrabold leading-snug text-white">
          {language === 'hi' ? category.nameHi : category.nameEn}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-200">
          {language === 'hi' ? category.descHi : category.descEn}
        </p>
        <span className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-extrabold text-navy-800 transition-colors group-hover:bg-brand-700 group-hover:text-white">
          <span>{t.sections.categories.exploreBtn}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
