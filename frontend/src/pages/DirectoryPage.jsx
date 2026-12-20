import { useEffect, useState } from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import ServiceCard from '../components/ServiceCard';
import SchemeCard from '../components/SchemeCard';
import { fetchSchemes, mapBackendSchemeToCard } from '../services/api';
import {
  farmerPortals,
  jobPortals,
  latestSchemes,
  popularServices,
  studentPortals,
} from '../data/verifiedData';

/**
 * Modular preview pages for navigation routes in Phase 1.
 * Full database-backed search, filters, Gemini AI chat, and forms are added in Phases 3–5.
 */
export default function DirectoryPage({ section }) {
  const { language, t } = useLanguage();

  const metaBySection = {
    schemes: {
      titleEn: 'Government Schemes Directory',
      titleHi: 'सरकारी योजना निर्देशिका',
      descEn: 'Verified central and Uttar Pradesh welfare schemes with eligibility and required documents.',
      descHi: 'सत्यापित केंद्रीय और उत्तर प्रदेश जनकल्याणकारी योजनाओं की पात्रता एवं दस्तावेज सूची।',
    },
    services: {
      titleEn: 'Government Services Directory',
      titleHi: 'सरकारी सेवा निर्देशिका',
      descEn: 'Direct verified official portals for identity, UP e-District, health, education, and financial services.',
      descHi: 'पहचान, यूपी ई-डिस्ट्रिक्ट, स्वास्थ्य, शिक्षा और वित्तीय सेवाओं के सत्यापित आधिकारिक पोर्टल।',
    },
    students: {
      titleEn: 'Student Services & Scholarships',
      titleHi: 'छात्र सेवाएं एवं छात्रवृत्ति',
      descEn: 'Official portals for National Scholarship Portal, UP Scholarship, and DigiLocker.',
      descHi: 'राष्ट्रीय छात्रवृत्ति पोर्टल, यूपी छात्रवृत्ति और डिजिलॉकर के आधिकारिक लिंक।',
    },
    farmers: {
      titleEn: 'Farmer Services & UP Krishi Portals',
      titleHi: 'किसान सेवाएं एवं कृषि पोर्टल',
      descEn: 'Official portals for PM-KISAN, Soil Health Card, UP Bhulekh, and PM Fasal Bima Yojana.',
      descHi: 'पीएम-किसान, मृदा स्वास्थ्य कार्ड, यूपी भूलेख और फसल बीमा के आधिकारिक पोर्टल।',
    },
    jobs: {
      titleEn: 'Government Jobs & Employment Portals',
      titleHi: 'सरकारी नौकरी एवं रोजगार पोर्टल',
      descEn: 'Official central and Uttar Pradesh employment exchanges and recruitment commissions.',
      descHi: 'केंद्रीय और उत्तर प्रदेश रोजगार पंजीकरण एवं भर्ती आयोग पोर्टल।',
    },
    ai: {
      titleEn: 'Government Schemes Assistant & Finder',
      titleHi: 'Government Schemes सहायक एवं योजना फाइंडर',
      descEn: 'Interactive bilingual scheme finder backed by verified portal information.',
      descHi: 'सत्यापित पोर्टल जानकारी पर आधारित द्विभाषी योजना फाइंडर।',
    },
    about: {
      titleEn: 'About Government Schemes',
      titleHi: 'Government Schemes के बारे में',
      descEn: 'An independent Indian public-help platform simplifying access to verified government portals.',
      descHi: 'एक स्वतंत्र जन-सहायता मंच जो सत्यापित सरकारी पोर्टल तक पहुंच आसान बनाता है।',
    },
    contact: {
      titleEn: 'Contact & Feedback',
      titleHi: 'संपर्क एवं सुझाव',
      descEn: 'Report broken official links, suggest verified schemes, or share user feedback.',
      descHi: 'टूटे हुए लिंक की रिपोर्ट करें, योजना सुझाएं या अपनी प्रतिक्रिया साझा करें।',
    },
    privacy: {
      titleEn: 'Privacy & Cookie Policy',
      titleHi: 'गोपनीयता एवं कुकी नीति',
      descEn: 'We never collect Aadhaar numbers, PAN numbers, or government portal credentials.',
      descHi: 'हम कभी भी आधार नंबर, पैन नंबर या सरकारी पोर्टल पासवर्ड एकत्र नहीं करते।',
    },
    disclaimer: {
      titleEn: 'Platform Disclaimer',
      titleHi: 'प्लेटफॉर्म अस्वीकरण',
      descEn: 'Government Schemes is a private independent information platform, not an official government website.',
      descHi: 'Government Schemes एक स्वतंत्र निजी सूचना मंच है, कोई आधिकारिक सरकारी वेबसाइट नहीं।',
    },
  };

  const meta = metaBySection[section] || metaBySection.about;
  const [schemes, setSchemes] = useState(latestSchemes);

  useEffect(() => {
    if (section !== 'schemes') return;
    let active = true;
    fetchSchemes()
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setSchemes(data.map(mapBackendSchemeToCard));
        }
      })
      .catch(() => {
        // Retain verified static fallback data when backend server is offline
      });
    return () => {
      active = false;
    };
  }, [section]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-3xl border border-brand-100 bg-brand-50/60 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {language === 'hi' ? meta.titleHi : meta.titleEn}
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-600">
              {language === 'hi' ? meta.descHi : meta.descEn}
            </p>
          </div>
          <Link
            to="/"
            className="rounded-xl border border-brand-300 bg-white px-4 py-2 text-xs font-semibold text-brand-800 hover:bg-brand-50"
          >
            ← {t.nav.home}
          </Link>
        </div>
        <p className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-medium text-brand-800 shadow-sm">
          <ShieldCheck className="h-4 w-4 text-brand-600" aria-hidden="true" />
          {t.common.comingInNextPhase}
        </p>
      </div>

      {section === 'schemes' && (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {schemes.map((s) => (
            <SchemeCard key={s.id} scheme={s} />
          ))}
        </div>
      )}

      {section === 'services' && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {popularServices.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      )}

      {(section === 'students' || section === 'farmers' || section === 'jobs') && (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {(section === 'students'
            ? studentPortals
            : section === 'farmers'
              ? farmerPortals
              : jobPortals
          ).map((item) => (
            <article key={item.id} className="kamal-card flex flex-col justify-between p-5">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {language === 'hi' ? item.nameHi : item.nameEn}
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  {language === 'hi' ? item.descHi : item.descEn}
                </p>
              </div>
              <a
                href={item.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-700 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-800"
              >
                <span>{t.common.visitOfficial} ({item.officialDomain})</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      )}

      {(section === 'ai' ||
        section === 'about' ||
        section === 'contact' ||
        section === 'privacy' ||
        section === 'disclaimer') && (
        <div className="kamal-card p-6 sm:p-8">
          <h2 className="text-lg font-bold text-slate-900">{t.footer.disclaimerTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.footer.disclaimerBody}</p>
        </div>
      )}
    </div>
  );
}
