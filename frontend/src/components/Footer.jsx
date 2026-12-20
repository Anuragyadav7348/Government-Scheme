import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t-4 border-saffron-500 bg-navy-900 text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Independent Disclaimer Banner */}
        <div className="mb-10 rounded-2xl border border-navy-600 bg-navy-800/80 p-5">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-saffron-400" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-bold text-white">{t.footer.disclaimerTitle}</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">{t.footer.disclaimerBody}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div>
            <div className="flex items-center gap-3">
              <BrandLogo className="h-12 w-12 shadow-md" />
              <div>
                <p className="text-lg font-extrabold tracking-tight text-white">
                  Government <span className="text-saffron-400">Schemes</span>
                </p>
                <p className="text-[11px] font-semibold text-brand-300">सरकारी योजनाएं</p>
              </div>
            </div>
            <p className="mt-3 text-xs font-semibold text-saffron-200">
              {t.tagline}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              {t.header.upFocusBadge} • Direct references to external .gov.in &amp; .nic.in portals.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li><Link to="/" className="transition-colors hover:text-saffron-300">{t.nav.home}</Link></li>
              <li><Link to="/schemes" className="transition-colors hover:text-saffron-300">{t.nav.schemes}</Link></li>
              <li><Link to="/services" className="transition-colors hover:text-saffron-300">{t.nav.services}</Link></li>
              <li><Link to="/ai-assistant" className="transition-colors hover:text-saffron-300">{t.nav.aiAssistant}</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.categories}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li><Link to="/schemes?category=student" className="transition-colors hover:text-saffron-300">{t.nav.students}</Link></li>
              <li><Link to="/schemes?category=farmer" className="transition-colors hover:text-saffron-300">{t.nav.farmers}</Link></li>
              <li><Link to="/schemes?category=women-welfare" className="transition-colors hover:text-saffron-300">Women Schemes</Link></li>
              <li><Link to="/schemes?category=housing" className="transition-colors hover:text-saffron-300">Housing Schemes</Link></li>
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.legal}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li><Link to="/about" className="transition-colors hover:text-saffron-300">{t.nav.about}</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-saffron-300">{t.nav.contact}</Link></li>
              <li><Link to="/privacy-policy" className="transition-colors hover:text-saffron-300">{t.footer.privacy}</Link></li>
              <li><Link to="/disclaimer" className="transition-colors hover:text-saffron-300">{t.footer.disclaimer}</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-navy-700 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
          <p>Bilingual EN/हिन्दी • Mobile-First • Independent Citizen Guide</p>
        </div>
      </div>
    </footer>
  );
}
