import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Globe, Info, Menu, Sparkles, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useLanguage } from '../context/LanguageContext';

export default function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/schemes', label: t.nav.schemes },
    { to: '/services', label: t.nav.services },
    { to: '/students', label: t.nav.students },
    { to: '/farmers', label: t.nav.farmers },
    { to: '/jobs', label: t.nav.jobs },
    { to: '/ai-assistant', label: t.nav.aiAssistant, highlight: true },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-navy-700 focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t.header.skipToContent}
      </a>

      {/* Top Independent Platform Notice Bar */}
      <div className="bg-navy-900 px-4 py-1.5 text-center text-[11px] font-medium text-slate-100 sm:text-xs">
        <span className="inline-flex items-center justify-center gap-1.5">
          <Info className="h-3.5 w-3.5 shrink-0 text-saffron-400" aria-hidden="true" />
          <span>{t.independentNotice}</span>
        </span>
      </div>

      {/* Saffron -> White -> Green accent bar */}
      <div className="flex h-1 w-full" aria-hidden="true">
        <div className="flex-1 bg-saffron-500" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-brand-700" />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Prominent Government Schemes Branding */}
        <Link to="/" className="group flex shrink-0 items-center gap-3">
          <BrandLogo className="h-11 w-11 shadow-sm transition-transform duration-200 group-hover:scale-105 sm:h-12 sm:w-12" />
          <div className="leading-none">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-extrabold tracking-tight text-navy-800 sm:text-xl">
                Government <span className="text-brand-700">Schemes</span>
              </span>
              <span className="hidden rounded-md bg-saffron-50 px-1.5 py-0.5 text-[10px] font-bold text-saffron-700 ring-1 ring-saffron-200 md:inline-block">
                India Portal Guide
              </span>
            </div>
            <span className="mt-1 block text-[11px] font-semibold text-slate-600">
              {t.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                [
                  'inline-flex items-center gap-1 rounded-xl px-2.5 py-2 text-xs font-bold transition-all duration-150 2xl:px-3 2xl:text-sm',
                  item.highlight && !isActive
                    ? 'bg-saffron-50 text-saffron-700 ring-1 ring-saffron-200 hover:bg-saffron-100'
                    : '',
                  isActive
                    ? 'bg-navy-700 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-surface hover:text-navy-800',
                ].join(' ')
              }
            >
              {item.highlight && <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Language Toggle & Mobile Menu Button */}
        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label={t.header.langLabel}
            className="inline-flex items-center rounded-xl border border-slate-200 bg-surface p-0.5 text-xs font-bold"
          >
            <Globe className="ml-2 mr-1 hidden h-3.5 w-3.5 text-navy-700 sm:inline" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`rounded-lg px-2.5 py-1.5 transition-colors ${
                language === 'en'
                  ? 'bg-navy-700 text-white shadow-sm'
                  : 'text-slate-600 hover:text-navy-800'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('hi')}
              aria-pressed={language === 'hi'}
              className={`rounded-lg px-2.5 py-1.5 transition-colors ${
                language === 'hi'
                  ? 'bg-navy-700 text-white shadow-sm'
                  : 'text-slate-600 hover:text-navy-800'
              }`}
            >
              हिन्दी
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-navy-700 hover:bg-surface xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg xl:hidden"
        >
          <div className="mb-3 flex items-center gap-2 rounded-xl bg-navy-50 px-3 py-2 text-xs font-bold text-navy-800">
            <BrandLogo className="h-7 w-7" />
            <span>Government Schemes — सरकारी योजनाएं</span>
          </div>
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  [
                    'flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors',
                    isActive
                      ? 'bg-navy-700 text-white'
                      : 'text-slate-700 hover:bg-surface hover:text-navy-700',
                  ].join(' ')
                }
              >
                {item.highlight && <Sparkles className="h-4 w-4 text-saffron-500" aria-hidden="true" />}
                <span>{item.label}</span>
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
