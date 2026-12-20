import { useEffect, useState } from 'react';
import { Briefcase, ExternalLink, GraduationCap, Sprout } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SchemeCard from '../components/SchemeCard';
import { SkeletonGrid } from '../components/StateFeedback';
import { mapBackendSchemeToCard, searchSchemes } from '../services/api';
import {
  farmerPortals,
  jobPortals,
  latestSchemes,
  studentPortals,
} from '../data/verifiedData';

const HUB_CONFIG = {
  students: {
    icon: GraduationCap,
    categorySlug: 'student',
    titleEn: 'Student Services & Scholarships',
    titleHi: 'छात्र सेवाएं एवं छात्रवृत्ति',
    descEn: 'Official scholarship portals, academic document lockers, and student welfare schemes.',
    descHi: 'आधिकारिक छात्रवृत्ति पोर्टल, डिजिटल प्रमाणपत्र सेवाएं एवं छात्र कल्याण योजनाएं।',
    portals: studentPortals,
  },
  farmers: {
    icon: Sprout,
    categorySlug: 'farmer',
    titleEn: 'Farmer Services & Krishi Portals',
    titleHi: 'किसान सेवाएं एवं कृषि पोर्टल',
    descEn: 'Official portals for PM-KISAN, Soil Health Card, UP Bhulekh land records, and crop insurance.',
    descHi: 'पीएम-किसान, मृदा स्वास्थ्य कार्ड, यूपी भूलेख व फसल बीमा के आधिकारिक पोर्टल।',
    portals: farmerPortals,
  },
  jobs: {
    icon: Briefcase,
    categorySlug: 'employment',
    titleEn: 'Employment & Government Job Portals',
    titleHi: 'रोजगार एवं सरकारी भर्ती पोर्टल',
    descEn: 'Official employment registration exchanges and central/UP recruitment commission websites.',
    descHi: 'आधिकारिक राष्ट्रीय व यूपी रोजगार पंजीकरण एवं भर्ती आयोग पोर्टल।',
    portals: jobPortals,
  },
};

export default function AudienceHubPage({ hub }) {
  const { language, t } = useLanguage();
  const cfg = HUB_CONFIG[hub] || HUB_CONFIG.students;
  const Icon = cfg.icon;

  const [schemes, setSchemes] = useState(() =>
    latestSchemes.filter((s) => s.categorySlug === cfg.categorySlug)
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    searchSchemes({ category: cfg.categorySlug })
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setSchemes(data.map(mapBackendSchemeToCard));
        }
      })
      .catch(() => {
        if (active) {
          setSchemes(latestSchemes.filter((s) => s.categorySlug === cfg.categorySlug));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [cfg.categorySlug]);

  return (
    <div className="bg-surface py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-700 text-saffron-300">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-2xl font-extrabold text-navy-800 sm:text-3xl">
                {language === 'hi' ? cfg.titleHi : cfg.titleEn}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                {language === 'hi' ? cfg.descHi : cfg.descEn}
              </p>
            </div>
          </div>
        </div>

        {/* Official Portals */}
        <section className="mb-10">
          <h2 className="mb-4 text-lg font-extrabold text-navy-800">
            {t.sections.officialPortals.title}
          </h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {cfg.portals.map((portal) => (
              <article key={portal.id} className="kamal-card flex flex-col justify-between p-5">
                <div>
                  <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-bold text-brand-800">
                    {t.common.officialLinkBadge}
                  </span>
                  <h3 className="mt-3 text-base font-extrabold text-navy-800">
                    {language === 'hi' ? portal.nameHi : portal.nameEn}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {language === 'hi' ? portal.descHi : portal.descEn}
                  </p>
                </div>
                <a
                  href={portal.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kamal-btn-primary mt-4 px-3.5 py-2 text-xs"
                >
                  <span>{portal.officialDomain}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* Related Schemes */}
        <section>
          <h2 className="mb-4 text-lg font-extrabold text-navy-800">
            {t.sections.popularSchemes.title}
          </h2>
          {loading ? (
            <SkeletonGrid count={3} />
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {schemes.map((scheme) => (
                <SchemeCard key={scheme.id} scheme={scheme} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
