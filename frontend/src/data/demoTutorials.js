/**
 * Sample/Demo data for the AI Form Filling Assistant tutorials.
 * SAFETY: Contains ONLY fictional sample/demo information.
 * Never collect or store real Aadhaar numbers, bank details, OTPs, or passwords.
 */

const STORAGE_KEY = 'gov_schemes_demo_videos_v1';

export const DEFAULT_DEMO_VIDEOS = [
  {
    id: 'scholarship-form',
    slug: 'scholarship-form',
    nameEn: 'Scholarship Application Form',
    nameHi: 'छात्रवृत्ति आवेदन फॉर्म (Scholarship)',
    category: 'Student Schemes',
    duration: '04:30',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1719159381981-1327b22aff9b?auto=format&fit=crop&w=1000&q=80',
    videoUrl: '',
    officialUrl: 'https://scholarship.up.gov.in/',
    officialDomain: 'scholarship.up.gov.in',
    summaryEn: 'Step-by-step demo guide showing how students register, prepare certificates, and preview their scholarship form.',
    summaryHi: 'छात्र कैसे पंजीकरण करें, प्रमाणपत्र तैयार करें और छात्रवृत्ति फॉर्म की जांच करें — सरल डेमो गाइड।',
    checklist: [
      { id: 'sch-1', en: 'Previous Year Marksheet (Copy)', hi: 'पिछली कक्षा की मार्कशीट (प्रति)' },
      { id: 'sch-2', en: 'Family Income Certificate', hi: 'परिवार का आय प्रमाण पत्र' },
      { id: 'sch-3', en: 'Caste Certificate (if applicable)', hi: 'जाति प्रमाण पत्र (यदि लागू हो)' },
      { id: 'sch-4', en: 'School/College Fee Receipt', hi: 'स्कूल/कॉलेज की फीस रसीद' },
      { id: 'sch-5', en: 'Recent Passport-Size Photo', hi: 'हाल की पासपोर्ट साइज फोटो' },
    ],
    steps: [
      {
        titleEn: 'Step 1: Open Official Portal & Select Registration',
        titleHi: 'कदम 1: आधिकारिक पोर्टल खोलें और रजिस्ट्रेशन चुनें',
        voiceHi: 'सबसे पहले आधिकारिक वेबसाइट scholarship.up.gov.in खोलें। वहां स्टूडेंट सेक्शन में जाकर नया रजिस्ट्रेशन चुनें। किसी अनजान वेबसाइट पर जानकारी न भरें।',
        voiceEn: 'First, open the official scholarship.up.gov.in website. Go to the Student section and choose Fresh Registration. Avoid unofficial sites.',
        sampleFieldLabel: 'Demo Category / वर्ग (उदाहरण)',
        sampleFieldValue: 'Post-Matric (Sample Student — Demo Only)',
        tipHi: 'केवल .gov.in वेबसाइट ही चुनें।',
        tipEn: 'Always verify the .gov.in domain before proceeding.',
      },
      {
        titleEn: 'Step 2: Fill Basic Student Details (Sample Preview)',
        titleHi: 'कदम 2: छात्र का बुनियादी विवरण भरें (केवल उदाहरण)',
        voiceHi: 'अब अपना नाम, जन्म तिथि और स्कूल का नाम बिल्कुल मार्कशीट के अनुसार भरें। स्पेलिंग की गलती से आवेदन रुक सकता है।',
        voiceEn: 'Enter your name, date of birth, and school name exactly as printed on your marksheet to avoid verification mismatches.',
        sampleFieldLabel: 'Applicant Name / आवेदक का नाम (डेमो)',
        sampleFieldValue: 'Ananya Verma (Sample Name)',
        tipHi: 'नाम और जन्म तिथि मार्कशीट से मिला लें।',
        tipEn: 'Double-check spelling against your marksheet.',
      },
      {
        titleEn: 'Step 3: Keep Certificates Ready Before Upload',
        titleHi: 'कदम 3: आय, जाति और फीस रसीद तैयार रखें',
        voiceHi: 'तीसरे कदम में आय प्रमाण पत्र, जाति प्रमाण पत्र यदि लागू हो, और फीस रसीद की साफ फोटो स्कैन करके तैयार रखें।',
        voiceEn: 'Keep clear PDF or image scans of your income certificate, caste certificate if applicable, and latest fee receipt ready.',
        sampleFieldLabel: 'Sample Document Status',
        sampleFieldValue: 'Income Certificate: Ready (PDF Demo)',
        tipHi: 'धुंधली फोटो अपलोड न करें।',
        tipEn: 'Ensure document scans are clear and readable.',
      },
      {
        titleEn: 'Step 4: Preview Form & Submit Only on Official Site',
        titleHi: 'कदम 4: फॉर्म जांचें और केवल आधिकारिक पोर्टल पर जमा करें',
        voiceHi: 'आखिरी कदम में पूरा फॉर्म ध्यान से पढ़ें। सब कुछ सही होने पर ही आधिकारिक सरकारी पोर्टल पर अंतिम सबमिट करें और प्रिंट आउट संभालकर रखें।',
        voiceEn: 'Carefully preview every detail. Submit only on the official government website and save the confirmation printout for your school.',
        sampleFieldLabel: 'Final Status (Demo Preview)',
        sampleFieldValue: 'Ready to Apply on scholarship.up.gov.in',
        tipHi: 'यहाँ केवल अभ्यास है; असली आवेदन सरकारी पोर्टल पर ही होता है।',
        tipEn: 'This is a practice tutorial; real submission happens on the official site.',
      },
    ],
  },
  {
    id: 'pm-kisan-registration',
    slug: 'pm-kisan-registration',
    nameEn: 'PM Kisan Registration',
    nameHi: 'पीएम किसान पंजीकरण (PM-KISAN)',
    category: 'Farmer Schemes',
    duration: '04:00',
    thumbnailUrl:
      'https://plus.unsplash.com/premium_photo-1682092016074-b136e1acb26e?auto=format&fit=crop&w=1000&q=80',
    videoUrl: '',
    officialUrl: 'https://pmkisan.gov.in/',
    officialDomain: 'pmkisan.gov.in',
    summaryEn: 'Learn how eligible farmers prepare land records and navigate the official PM-KISAN Farmers Corner.',
    summaryHi: 'पात्र किसान भाई-बहन खतौनी कैसे तैयार रखें और PM-KISAN पोर्टल पर पंजीकरण कैसे करें, सीखें।',
    checklist: [
      { id: 'pmk-1', en: 'Land Record / Khatauni Copy', hi: 'खसरा / खतौनी की नकल' },
      { id: 'pmk-2', en: 'Active Bank Account (DBT-enabled)', hi: 'सक्रिय बैंक खाता (DBT सक्षम)' },
      { id: 'pmk-3', en: 'Mobile Number for Official Portal OTP', hi: 'आधिकारिक पोर्टल OTP हेतु मोबाइल नंबर' },
      { id: 'pmk-4', en: 'Address Details (Village, Block, District)', hi: 'पता विवरण (गांव, ब्लॉक, जिला)' },
    ],
    steps: [
      {
        titleEn: 'Step 1: Visit PM-KISAN Farmers Corner',
        titleHi: 'कदम 1: PM-KISAN के Farmers Corner पर जाएं',
        voiceHi: 'आधिकारिक वेबसाइट pmkisan.gov.in खोलें। होम पेज पर Farmers Corner में New Farmer Registration विकल्प चुनें।',
        voiceEn: 'Open pmkisan.gov.in and select New Farmer Registration under Farmers Corner.',
        sampleFieldLabel: 'Farmer Type (Demo)',
        sampleFieldValue: 'Rural Farmer — Uttar Pradesh (Sample)',
        tipHi: 'किसी दलाल को पैसे न दें; पंजीकरण पोर्टल पर निःशुल्क है।',
        tipEn: 'Registration is free on the official portal or via authorized CSC.',
      },
      {
        titleEn: 'Step 2: Enter Rural/Urban & State Details',
        titleHi: 'कदम 2: ग्रामीण/शहरी और जिला चुनें',
        voiceHi: 'ग्रामीण या शहरी विकल्प चुनने के बाद अपना राज्य, जिला, तहसील और गांव का सही नाम चुनें।',
        voiceEn: 'Choose Rural or Urban, then select your state, district, tehsil, and village accurately.',
        sampleFieldLabel: 'Sample Village / गांव',
        sampleFieldValue: 'Rampur Demo Block, Lucknow (Sample)',
        tipHi: 'OTP केवल आधिकारिक सरकारी पोर्टल पर ही दर्ज करें।',
        tipEn: 'Enter OTP strictly on the official government website.',
      },
      {
        titleEn: 'Step 3: Check Land Record (Khatauni) Details',
        titleHi: 'कदम 3: खतौनी / जमीन का विवरण मिलाएं',
        voiceHi: 'अपनी खतौनी से खाता संख्या, खसरा संख्या और जमीन का क्षेत्रफल ध्यान से मिलाकर दर्ज करें।',
        voiceEn: 'Verify your Khata number, Khasra number, and land area directly from your official Khatauni record.',
        sampleFieldLabel: 'Land Record (Demo)',
        sampleFieldValue: 'Khata #0000 (Sample Placeholder)',
        tipHi: 'यूपी के किसान upbhulekh.gov.in से अपनी खतौनी देख सकते हैं।',
        tipEn: 'UP farmers can view land records on upbhulekh.gov.in.',
      },
      {
        titleEn: 'Step 4: Complete e-KYC on Official Portal / CSC',
        titleHi: 'कदम 4: आधिकारिक पोर्टल या CSC पर e-KYC पूरा करें',
        voiceHi: 'अंतिम चरण में आधिकारिक पोर्टल या नजदीकी जन सेवा केंद्र पर ई-केवाईसी पूरा करें ताकि आवेदन सत्यापित हो सके।',
        voiceEn: 'Complete e-KYC directly on pmkisan.gov.in or at your nearest authorized CSC centre.',
        sampleFieldLabel: 'Demo Status',
        sampleFieldValue: 'Checklist Complete — Visit pmkisan.gov.in',
        tipHi: 'इस डेमो में कोई असली बैंक या आधार नंबर नहीं लिया जाता।',
        tipEn: 'Never enter real Aadhaar or bank details inside demo tutorials.',
      },
    ],
  },
  {
    id: 'pm-awas-yojana',
    slug: 'pm-awas-yojana',
    nameEn: 'PM Awas Yojana Application',
    nameHi: 'पीएम आवास योजना आवेदन (PMAY)',
    category: 'Housing Schemes',
    duration: '04:15',
    thumbnailUrl:
      'https://plus.unsplash.com/premium_photo-1663040294799-04609cd9e92b?auto=format&fit=crop&w=1000&q=80',
    videoUrl: '',
    officialUrl: 'https://pmaymis.gov.in/',
    officialDomain: 'pmaymis.gov.in',
    summaryEn: 'Understand PMAY eligibility, required household documents, and how to locate Citizen Assessment on the official site.',
    summaryHi: 'पीएम आवास योजना की पात्रता, आवश्यक दस्तावेज और आधिकारिक पोर्टल पर आवेदन प्रक्रिया समझें।',
    checklist: [
      { id: 'pmay-1', en: 'Address Proof of Family', hi: 'परिवार का निवास प्रमाण पत्र' },
      { id: 'pmay-2', en: 'Family Income Certificate', hi: 'परिवार का आय प्रमाण पत्र' },
      { id: 'pmay-3', en: 'Bank Passbook (Front Page Copy)', hi: 'बैंक पासबुक (प्रथम पृष्ठ)' },
      { id: 'pmay-4', en: 'Passport-Size Photograph', hi: 'पासपोर्ट साइज फोटो' },
    ],
    steps: [
      {
        titleEn: 'Step 1: Verify Urban or Rural Scheme Type',
        titleHi: 'कदम 1: शहरी या ग्रामीण आवास योजना चुनें',
        voiceHi: 'पहले तय करें कि आप शहरी क्षेत्र में रहते हैं या ग्रामीण क्षेत्र में। शहरी आवास के लिए pmaymis.gov.in पोर्टल उपयोग होता है।',
        voiceEn: 'Confirm whether your household falls under Urban (pmaymis.gov.in) or Rural (Gram Panchayat/PMAY-G) implementation.',
        sampleFieldLabel: 'Housing Track (Demo)',
        sampleFieldValue: 'Urban / EWS Category (Sample)',
        tipHi: 'पक्का मकान न होने पर ही पात्रता लागू होती है।',
        tipEn: 'Eligibility applies to households without an existing pucca house.',
      },
      {
        titleEn: 'Step 2: Review Family & Income Details',
        titleHi: 'कदम 2: परिवार व वार्षिक आय विवरण तैयार रखें',
        voiceHi: 'परिवार के सभी सदस्यों का नाम और सही वार्षिक आय विवरण पहले से एक कागज पर लिखकर रखें।',
        voiceEn: 'Keep family member names and approximate annual family income handy before starting.',
        sampleFieldLabel: 'Annual Income (Demo)',
        sampleFieldValue: 'Below official EWS limit (Sample)',
        tipHi: 'गलत आय जानकारी से आवेदन अस्वीकृत हो सकता है।',
        tipEn: 'Provide accurate income details matching your certificate.',
      },
      {
        titleEn: 'Step 3: Apply at Official Portal or Local Body',
        titleHi: 'कदम 3: आधिकारिक वेबसाइट या नगर निकाय/CSC पर जाएं',
        voiceHi: 'सारे दस्तावेज साथ लेकर pmaymis.gov.in या अपने नजदीकी नगर पालिका या जन सेवा केंद्र में आवेदन दर्ज करें।',
        voiceEn: 'Submit your real application on pmaymis.gov.in or at your local Urban Local Body / CSC centre.',
        sampleFieldLabel: 'Official Portal',
        sampleFieldValue: 'pmaymis.gov.in',
        tipHi: 'केवल आधिकारिक रसीद ही अपने पास सुरक्षित रखें।',
        tipEn: 'Always keep your official assessment reference number.',
      },
    ],
  },
  {
    id: 'women-welfare-schemes',
    slug: 'women-welfare-schemes',
    nameEn: 'Women Government Schemes',
    nameHi: 'महिला कल्याण सरकारी योजनाएं (उज्ज्वला / सुमंगला)',
    category: 'Women Schemes',
    duration: '03:50',
    thumbnailUrl:
      'https://plus.unsplash.com/premium_photo-1683140908202-a8741a87045a?auto=format&fit=crop&w=1000&q=80',
    videoUrl: '',
    officialUrl: 'https://www.pmuy.gov.in/',
    officialDomain: 'pmuy.gov.in',
    summaryEn: 'Simple Hindi-first walkthrough for rural and urban women preparing forms for Ujjwala Yojana and welfare schemes.',
    summaryHi: 'ग्रामीण एवं शहरी महिलाओं के लिए उज्ज्वला और महिला कल्याण योजनाओं का फॉर्म भरने की आसान गाइड।',
    checklist: [
      { id: 'wom-1', en: 'Ration Card / Family ID Copy', hi: 'राशन कार्ड / परिवार आईडी' },
      { id: 'wom-2', en: 'Address / Domicile Proof', hi: 'निवास प्रमाण पत्र' },
      { id: 'wom-3', en: 'Personal Bank Account Details', hi: 'महिला आवेदक का बैंक खाता विवरण' },
      { id: 'wom-4', en: '2 Passport-Size Photographs', hi: '2 पासपोर्ट साइज फोटो' },
    ],
    steps: [
      {
        titleEn: 'Step 1: Choose the Right Official Women Portal',
        titleHi: 'कदम 1: सही आधिकारिक महिला कल्याण पोर्टल चुनें',
        voiceHi: 'रसोई गैस सहायता के लिए pmuy.gov.in और उत्तर प्रदेश बालिका योजना के लिए mksy.up.gov.in खोलें।',
        voiceEn: 'Visit pmuy.gov.in for clean cooking LPG support or mksy.up.gov.in for UP girl-child education assistance.',
        sampleFieldLabel: 'Selected Scheme (Demo)',
        sampleFieldValue: 'PM Ujjwala Yojana (Sample Guide)',
        tipHi: 'फॉर्म आवेदक महिला के नाम से ही होना चाहिए।',
        tipEn: 'Ensure the application is prepared in the eligible woman applicant name.',
      },
      {
        titleEn: 'Step 2: Keep Ration Card & Address Proof Ready',
        titleHi: 'कदम 2: राशन कार्ड और पता प्रमाण तैयार रखें',
        voiceHi: 'राशन कार्ड की प्रति और घर का पूरा पता साफ-साफ लिखकर रखें ताकि वितरक या अधिकारी आसानी से जांच सकें।',
        voiceEn: 'Keep your ration card and complete residential address ready for verification.',
        sampleFieldLabel: 'Sample Applicant',
        sampleFieldValue: 'Sunita Devi (Demo Example)',
        tipHi: 'किसी को भी OTP या पासवर्ड फोन पर न बताएं।',
        tipEn: 'Never share OTPs or passwords over phone calls.',
      },
      {
        titleEn: 'Step 3: Submit Through Official Portal / Gas Agency',
        titleHi: 'कदम 3: आधिकारिक पोर्टल या अधिकृत केंद्र पर जमा करें',
        voiceHi: 'दस्तावेज जांचने के बाद ही अधिकृत गैस वितरक या सरकारी वेबसाइट पर आवेदन पूरा करें।',
        voiceEn: 'Complete the actual submission only through pmuy.gov.in or your authorized LPG distributor.',
        sampleFieldLabel: 'Status (Demo)',
        sampleFieldValue: 'Prepared for Official Visit',
        tipHi: 'रसीद और पंजीकरण संख्या सुरक्षित रखें।',
        tipEn: 'Keep the acknowledgement slip safely.',
      },
    ],
  },
  {
    id: 'government-job-application',
    slug: 'government-job-application',
    nameEn: 'Government Job Application',
    nameHi: 'सरकारी नौकरी आवेदन (NCS / Sewayojan / SSC)',
    category: 'Employment Schemes',
    duration: '05:00',
    thumbnailUrl:
      'https://plus.unsplash.com/premium_photo-1683141172508-b67ca5f17194?auto=format&fit=crop&w=1000&q=80',
    videoUrl: '',
    officialUrl: 'https://www.ncs.gov.in/',
    officialDomain: 'ncs.gov.in',
    summaryEn: 'Step-by-step practice guide for registering as a job seeker and applying to official government vacancies.',
    summaryHi: 'जॉब सीकर पंजीकरण और आधिकारिक सरकारी भर्तियों में बिना गलती के आवेदन करने की प्रक्रिया सीखें।',
    checklist: [
      { id: 'job-1', en: '10th / 12th / Degree Marksheets', hi: '10वीं / 12वीं / स्नातक मार्कशीट' },
      { id: 'job-2', en: 'Updated Resume / Bio-data', hi: 'नवीनतम रिज्यूमे / बायोडाटा' },
      { id: 'job-3', en: 'Scanned Passport Photo & Signature', hi: 'स्कैन फोटो व हस्ताक्षर' },
      { id: 'job-4', en: 'Active Email & Mobile Number', hi: 'सक्रिय ईमेल और मोबाइल नंबर' },
    ],
    steps: [
      {
        titleEn: 'Step 1: Register on NCS / Official Recruitment Board',
        titleHi: 'कदम 1: आधिकारिक भर्ती पोर्टल पर रजिस्ट्रेशन करें',
        voiceHi: 'सबसे पहले ncs.gov.in, sewayojan.up.nic.in या ssc.gov.in जैसे आधिकारिक पोर्टल पर अपना नया खाता बनाएं।',
        voiceEn: 'Create your One-Time Registration (OTR) profile on ncs.gov.in, sewayojan.up.nic.in, or ssc.gov.in.',
        sampleFieldLabel: 'Portal Example (Demo)',
        sampleFieldValue: 'ncs.gov.in — Jobseeker Registration',
        tipHi: 'केवल आधिकारिक भर्ती नोटिफिकेशन पर भरोसा करें।',
        tipEn: 'Verify vacancy notices directly on .gov.in / .nic.in boards.',
      },
      {
        titleEn: 'Step 2: Enter Education & Skill Details Carefully',
        titleHi: 'कदम 2: शिक्षा और कौशल का सही विवरण भरें',
        voiceHi: 'अपनी पढ़ाई के अंक, पास करने का वर्ष और बोर्ड का नाम मार्कशीट के अनुसार सही-सही दर्ज करें।',
        voiceEn: 'Enter your board name, passing year, and percentage strictly as shown on official marksheets.',
        sampleFieldLabel: 'Sample Qualification',
        sampleFieldValue: '12th Pass / Graduate (Sample)',
        tipHi: 'आवेदन की अंतिम तिथि से पहले ही फॉर्म भरें।',
        tipEn: 'Apply well before the last date to avoid server congestion.',
      },
      {
        titleEn: 'Step 3: Review Photo, Signature & Official Fee Receipt',
        titleHi: 'कदम 3: फोटो, हस्ताक्षर जांचें और रसीद सहेजें',
        voiceHi: 'अंत में फोटो और हस्ताक्षर की साफ छवि जांचें। यदि कोई आधिकारिक शुल्क लागू हो तो केवल सरकारी पोर्टल पर ही भुगतान करें।',
        voiceEn: 'Verify photo/signature clarity and pay any applicable fee solely on the official recruitment portal.',
        sampleFieldLabel: 'Demo Practice Complete',
        sampleFieldValue: 'Ready for Official Portal Registration',
        tipHi: 'किसी अनजान लिंक से भुगतान न करें।',
        tipEn: 'Never pay recruitment fees via unofficial links or chat apps.',
      },
    ],
  },
];

export function loadDemoVideos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_DEMO_VIDEOS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_DEMO_VIDEOS;
  } catch {
    return DEFAULT_DEMO_VIDEOS;
  }
}

export function saveDemoVideos(videos) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(videos));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetDemoVideosToDefault() {
  saveDemoVideos(DEFAULT_DEMO_VIDEOS);
  return DEFAULT_DEMO_VIDEOS;
}
