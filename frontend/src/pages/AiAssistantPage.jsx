import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Bot, ExternalLink, Send, ShieldAlert, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { mapBackendSchemeToCard, searchSchemes } from '../services/api';
import { latestSchemes, popularServices } from '../data/verifiedData';

function matchQueryLocally(query, schemesPool) {
  const q = query.trim().toLowerCase();
  const tokens = q.split(/\s+/).filter((w) => w.length > 1);

  const keywordSynonyms = [
    { keys: ['kisan', 'farmer', 'krishi', 'किसान', 'खेती', 'फसल'], target: 'farmer' },
    { keys: ['student', 'scholarship', 'study', 'छात्र', 'छात्रवृत्ति', 'पढ़ाई'], target: 'student' },
    { keys: ['woman', 'women', 'girl', 'mahila', 'महिला', 'बेटी', 'उज्ज्वला', 'सुमंगला'], target: 'women' },
    { keys: ['senior', 'old', 'pension', 'वृद्ध', 'पेंशन', 'बुजुर्ग'], target: 'senior' },
    { keys: ['health', 'hospital', 'ayushman', 'स्वास्थ्य', 'आयुष्मान', 'इलाज'], target: 'health' },
    { keys: ['job', 'employment', 'career', 'रोजगार', 'नौकरी', 'भर्ती'], target: 'employment' },
  ];

  const expanded = [...tokens];
  for (const syn of keywordSynonyms) {
    if (syn.keys.some((k) => q.includes(k))) {
      expanded.push(syn.target);
    }
  }

  const matchedSchemes = schemesPool.filter((s) => {
    const haystack = [
      s.nameEn,
      s.nameHi,
      s.summaryEn,
      s.summaryHi,
      s.category,
      s.categorySlug,
      s.state,
      s.eligibilityEn,
    ]
      .join(' ')
      .toLowerCase();
    return expanded.some((tok) => haystack.includes(tok));
  });

  const matchedServices = popularServices.filter((srv) => {
    const haystack = [srv.nameEn, srv.nameHi, srv.descEn, srv.descHi, srv.category]
      .join(' ')
      .toLowerCase();
    return expanded.some((tok) => haystack.includes(tok));
  });

  return {
    schemes: matchedSchemes.slice(0, 4),
    services: matchedServices.slice(0, 3),
  };
}

export default function AiAssistantPage() {
  const { language, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const initialQ = searchParams.get('q') || '';

  const [input, setInput] = useState(initialQ);
  const [schemesPool, setSchemesPool] = useState(latestSchemes);
  const [messages, setMessages] = useState(() => [
    {
      id: 'welcome',
      role: 'assistant',
      text:
        language === 'hi'
          ? 'नमस्ते! मैं Government Schemes सहायक हूँ। आप हिंदी या अंग्रेजी में छात्रवृत्ति, किसान योजना, महिला कल्याण, रोजगार, स्टार्टअप, आवास, पेंशन या सरकारी पोर्टल के बारे में पूछ सकते हैं।'
          : 'Hello! I am the Government Schemes Assistant. Ask me in English or simple Hindi about schemes, eligibility criteria, required documents, or which official .gov.in portal to visit.',
      schemes: [],
      services: [],
    },
  ]);

  useEffect(() => {
    searchSchemes()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setSchemesPool(data.map(mapBackendSchemeToCard));
        }
      })
      .catch(() => {
        // Keep verified offline dataset
      });
  }, []);

  const handleAsk = async (queryText) => {
    const trimmed = queryText.trim();
    if (!trimmed) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    let matches = matchQueryLocally(trimmed, schemesPool);
    try {
      const apiResults = await searchSchemes({ q: trimmed });
      if (Array.isArray(apiResults) && apiResults.length > 0) {
        matches = {
          schemes: apiResults.slice(0, 4).map(mapBackendSchemeToCard),
          services: matches.services,
        };
      }
    } catch {
      // Fallback to local matches
    }

    const foundCount = matches.schemes.length + matches.services.length;
    const replyText =
      foundCount > 0
        ? language === 'hi'
          ? `आपके प्रश्न "${trimmed}" के आधार पर हमारे सत्यापित डेटाबेस में ${foundCount} संभावित प्रासंगिक परिणाम मिले हैं। अंतिम पात्रता के लिए कृपया आधिकारिक .gov.in पोर्टल अवश्य देखें।`
          : `Based on "${trimmed}", I found ${foundCount} potentially relevant entries in our informational directory. Please verify final eligibility directly on the official .gov.in portal.`
        : language === 'hi'
          ? `"${trimmed}" के लिए मेरे डेटाबेस में सटीक जानकारी उपलब्ध नहीं है। कृपया "किसान", "छात्रवृत्ति", "महिला", "पेंशन" या "आयुष्मान" जैसे शब्दों से पूछें।`
          : `I do not have verified information for "${trimmed}" in our current directory. Try asking about "PM Kisan", "UP Scholarship", "Ayushman", "Women", or "Senior Pension".`;

    setMessages((prev) => [
      ...prev,
      {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: replyText,
        schemes: matches.schemes,
        services: matches.services,
      },
    ]);
  };

  useEffect(() => {
    if (initialQ) {
      handleAsk(initialQ);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const suggestions =
    language === 'hi'
      ? ['किसान योजनाएं', 'यूपी छात्रवृत्ति दस्तावेज', 'आयुष्मान भारत कार्ड', 'वरिष्ठ नागरिक पेंशन']
      : ['PM Kisan eligibility', 'UP Scholarship documents', 'Ayushman Bharat portal', 'Senior citizen pension'];

  return (
    <div className="bg-surface py-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-navy-700 text-saffron-300">
              <Bot className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-2xl font-extrabold text-navy-800">{t.sections.aiFinder.title}</h1>
              <p className="mt-1 text-sm text-slate-600">{t.sections.aiFinder.subtitle}</p>
            </div>
          </div>
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-saffron-200 bg-saffron-50 px-3.5 py-2.5 text-xs text-navy-900">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-saffron-700" aria-hidden="true" />
            <p>{t.sections.aiFinder.disclaimer}</p>
          </div>
        </div>

        {/* Chat Container */}
        <div className="rounded-3xl border border-slate-200 bg-white shadow-card">
          <div className="max-h-[460px] space-y-4 overflow-y-auto p-5 sm:p-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm sm:max-w-[80%] ${
                    msg.role === 'user'
                      ? 'bg-navy-700 text-white'
                      : 'border border-slate-200 bg-surface text-slate-800'
                  }`}
                >
                  <p className="leading-relaxed">{msg.text}</p>

                  {msg.schemes && msg.schemes.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {msg.schemes.map((s) => (
                        <div
                          key={s.id}
                          className="rounded-xl border border-slate-200 bg-white p-3 text-xs"
                        >
                          <p className="font-extrabold text-navy-800">
                            {language === 'hi' ? s.nameHi : s.nameEn}
                          </p>
                          <p className="mt-1 text-slate-600">
                            <span className="font-semibold">{t.common.requiredDocs}: </span>
                            {(s.docs || []).join(', ')}
                          </p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            <Link
                              to={`/schemes/${s.slug || s.id}`}
                              className="inline-flex items-center gap-1 font-bold text-navy-700 hover:underline"
                            >
                              <span>{t.common.viewDetails}</span>
                              <ArrowRight className="h-3 w-3" aria-hidden="true" />
                            </Link>
                            <a
                              href={s.officialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-bold text-brand-700 hover:underline"
                            >
                              <span>{s.officialDomain}</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {msg.services && msg.services.length > 0 && (
                    <div className="mt-2 space-y-2">
                      {msg.services.map((srv) => (
                        <a
                          key={srv.id}
                          href={srv.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between rounded-xl border border-brand-200 bg-brand-50/60 px-3 py-2 text-xs font-bold text-brand-900 hover:bg-brand-100"
                        >
                          <span>{language === 'hi' ? srv.nameHi : srv.nameEn}</span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Suggestions & Input */}
          <div className="border-t border-slate-200 p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => handleAsk(s)}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-surface px-3 py-1 text-xs font-semibold text-navy-700 hover:border-saffron-400 hover:bg-saffron-50"
                >
                  <Sparkles className="h-3 w-3 text-saffron-600" aria-hidden="true" />
                  <span>{s}</span>
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAsk(input);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  language === 'hi'
                    ? 'योजना, दस्तावेज या पोर्टल के बारे में पूछें...'
                    : 'Ask about a scheme, eligibility, or official portal...'
                }
                aria-label="Ask Government Schemes Assistant"
                className="flex-1 rounded-xl border border-slate-300 bg-surface px-4 py-2.5 text-sm font-medium text-slate-900 focus:border-navy-600 focus:bg-white focus:outline-none"
              />
              <button type="submit" className="kamal-btn-primary px-5">
                <Send className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{language === 'hi' ? 'पूछें' : 'Ask'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
