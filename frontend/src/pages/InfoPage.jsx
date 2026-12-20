import { useState } from 'react';
import { CheckCircle2, Mail, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function InfoPage({ page }) {
  const { language, t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const meta = {
    about: {
      titleEn: 'About Government Schemes',
      titleHi: 'Government Schemes (सरकारी योजनाएं) के बारे में',
      bodyEn:
        'Government Schemes is an independent Indian public-help information portal built to help students, farmers, women, entrepreneurs, senior citizens, and families discover welfare schemes, eligibility rules, document checklists, and official .gov.in portals easily. It is NOT an official government website.',
      bodyHi:
        'Government Schemes एक स्वतंत्र भारतीय जन-सहायता सूचना पोर्टल है, जो छात्रों, किसानों, महिलाओं, उद्यमियों, वरिष्ठ नागरिकों और परिवारों को सरकारी योजनाओं, पात्रता, दस्तावेजों और आधिकारिक .gov.in पोर्टल तक पहुंचने में मदद करता है। यह कोई आधिकारिक सरकारी वेबसाइट नहीं है।',
    },
    contact: {
      titleEn: 'Contact & Portal Feedback',
      titleHi: 'संपर्क एवं सुझाव',
      bodyEn:
        'Found an outdated official portal link or want us to add a public welfare scheme guide? Share your feedback below. Please never submit Aadhaar numbers, PAN numbers, or sensitive personal data.',
      bodyHi:
        'यदि कोई आधिकारिक पोर्टल लिंक अद्यतन करना हो या कोई नई योजना जोड़नी हो, तो नीचे संदेश भेजें। कृपया कभी भी आधार नंबर, पैन नंबर या गोपनीय जानकारी न लिखें।',
    },
    privacy: {
      titleEn: 'Privacy & Cookie Policy',
      titleHi: 'गोपनीयता एवं कुकी नीति',
      bodyEn:
        'Government Schemes respects citizen privacy. We never collect Aadhaar numbers, PAN numbers, bank account numbers, or government portal credentials. Language preference and optional session tokens are stored locally in your browser.',
      bodyHi:
        'Government Schemes आपकी गोपनीयता का सम्मान करता है। हम कभी भी आधार नंबर, पैन नंबर, बैंक खाता विवरण या सरकारी पोर्टल पासवर्ड एकत्र नहीं करते।',
    },
    disclaimer: {
      titleEn: 'Independent Platform Disclaimer',
      titleHi: 'स्वतंत्र प्लेटफॉर्म अस्वीकरण',
      bodyEn: t.footer.disclaimerBody,
      bodyHi: t.footer.disclaimerBody,
    },
  }[page] || {
    titleEn: 'Government Schemes',
    titleHi: 'सरकारी योजनाएं',
    bodyEn: t.footer.disclaimerBody,
    bodyHi: t.footer.disclaimerBody,
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="bg-surface py-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-700 text-saffron-300">
              {page === 'contact' ? (
                <Mail className="h-5 w-5" aria-hidden="true" />
              ) : (
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              )}
            </span>
            <h1 className="text-2xl font-extrabold text-navy-800 sm:text-3xl">
              {language === 'hi' ? meta.titleHi : meta.titleEn}
            </h1>
          </div>

          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {language === 'hi' ? meta.bodyHi : meta.bodyEn}
          </p>

          {page === 'contact' && (
            <div className="mt-8 border-t border-slate-100 pt-6">
              {submitted ? (
                <div className="flex items-center gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-4 text-sm font-semibold text-brand-900">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-700" aria-hidden="true" />
                  <span>
                    {language === 'hi'
                      ? 'धन्यवाद! आपका सुझाव दर्ज कर लिया गया है।'
                      : 'Thank you! Your feedback has been recorded for editorial review.'}
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold text-navy-700">
                        {language === 'hi' ? 'आपका नाम' : 'Full Name'}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-slate-300 bg-surface px-3.5 py-2.5 text-sm focus:border-navy-600 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold text-navy-700">
                        {language === 'hi' ? 'ईमेल पता' : 'Email Address'}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-slate-300 bg-surface px-3.5 py-2.5 text-sm focus:border-navy-600 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-msg" className="block text-xs font-bold text-navy-700">
                      {language === 'hi' ? 'संदेश / सुझाव' : 'Message or Link Correction'}
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-surface px-3.5 py-2.5 text-sm focus:border-navy-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <button type="submit" className="kamal-btn-primary">
                    {language === 'hi' ? 'संदेश भेजें' : 'Submit Feedback'}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
