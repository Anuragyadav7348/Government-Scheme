package com.kamalyojana.backend.config;

import com.kamalyojana.backend.entity.Category;
import com.kamalyojana.backend.entity.Role;
import com.kamalyojana.backend.entity.Scheme;
import com.kamalyojana.backend.entity.User;
import com.kamalyojana.backend.repository.CategoryRepository;
import com.kamalyojana.backend.repository.RoleRepository;
import com.kamalyojana.backend.repository.SchemeRepository;
import com.kamalyojana.backend.repository.UserRepository;
import java.time.LocalDate;
import java.util.Set;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class DataSeeder implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final SchemeRepository schemeRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.seed.enabled:true}")
    private boolean seedEnabled;

    @Value("${app.admin.bootstrap-email:}")
    private String adminEmail;

    @Value("${app.admin.bootstrap-password:}")
    private String adminPassword;

    public DataSeeder(
            RoleRepository roleRepository,
            UserRepository userRepository,
            CategoryRepository categoryRepository,
            SchemeRepository schemeRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.roleRepository = roleRepository;
        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
        this.schemeRepository = schemeRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (!seedEnabled) {
            return;
        }

        Role userRole = roleRepository.findByName("ROLE_USER")
                .orElseGet(() -> roleRepository.save(new Role("ROLE_USER")));
        Role adminRole = roleRepository.findByName("ROLE_ADMIN")
                .orElseGet(() -> roleRepository.save(new Role("ROLE_ADMIN")));

        if (adminEmail != null && !adminEmail.isBlank() && adminPassword != null && !adminPassword.isBlank()) {
            if (!userRepository.existsByEmailIgnoreCase(adminEmail.trim())) {
                User admin = new User();
                admin.setFullName("Kamal Yojana Administrator");
                admin.setEmail(adminEmail.trim().toLowerCase());
                admin.setPasswordHash(passwordEncoder.encode(adminPassword));
                admin.setState("Uttar Pradesh");
                admin.setPreferredLanguage("en");
                admin.setRoles(Set.of(adminRole, userRole));
                userRepository.save(admin);
            }
        }

        if (categoryRepository.count() == 0) {
            Category farmer = createCat("farmer", "Farmer", "किसान कल्याण", "Agriculture & farmer welfare schemes", "कृषि एवं किसान कल्याण योजनाएं", 1);
            Category student = createCat("student", "Student", "छात्र एवं शिक्षा", "Scholarships & education support", "छात्रवृत्ति एवं शिक्षा सहायता", 2);
            Category women = createCat("women-welfare", "Women Welfare", "महिला कल्याण", "Women & girl-child welfare programs", "महिला एवं बालिका कल्याण योजनाएं", 3);
            Category financial = createCat("financial", "Financial", "वित्तीय समावेशन", "Banking & financial inclusion schemes", "बैंकिंग एवं वित्तीय समावेशन", 4);
            Category health = createCat("health", "Health", "स्वास्थ्य सेवाएं", "Public health assurance & digital health", "स्वास्थ्य सुरक्षा एवं आयुष्मान सेवाएं", 5);

            if (schemeRepository.count() == 0) {
                seedScheme("pm-kisan", "PM-KISAN Samman Nidhi", "पीएम-किसान सम्मान निधि",
                        "Income support scheme for eligible landholding farmer families as per official PM-KISAN guidelines.",
                        "पात्र भूमिधारक किसान परिवारों को आधिकारिक दिशानिर्देशों के अनुसार प्रत्यक्ष आय सहायता।",
                        "Direct benefit transfer support as notified by the Ministry of Agriculture & Farmers Welfare.",
                        "कृषि एवं किसान कल्याण मंत्रालय के नियमों के अनुसार प्रत्यक्ष लाभ अंतरण।",
                        "Eligible landholding farmer families meeting official exclusion/inclusion criteria.",
                        "आधिकारिक पात्रता मानदंडों को पूरा करने वाले भूमिधारक किसान परिवार।",
                        "Apply online via PM-KISAN portal or nearest CSC with e-KYC verification.",
                        "पीएम-किसान पोर्टल या नजदीकी CSC के माध्यम से ई-केवाईसी सहित आवेदन करें।",
                        "Aadhaar Card, Land Ownership Records (Khatauni), Bank Account (DBT-enabled)",
                        "All India", "18+ Years", "As per official exclusion norms", "All",
                        "https://pmkisan.gov.in/", "pmkisan.gov.in",
                        "Ministry of Agriculture & Farmers Welfare, Govt. of India", farmer);

                seedScheme("up-scholarship", "UP Scholarship & Fee Reimbursement", "यूपी छात्रवृत्ति एवं शुल्क प्रतिपूर्ति",
                        "Pre-matric and post-matric scholarship portal for eligible Uttar Pradesh students across categories.",
                        "उत्तर प्रदेश के पात्र छात्रों के लिए पूर्व-दशम एवं दशमोत्तर छात्रवृत्ति ऑनलाइन पोर्टल।",
                        "Scholarship and tuition fee reimbursement as per UP Social Welfare Department norms.",
                        "यूपी समाज कल्याण विभाग के नियमों के अनुसार छात्रवृत्ति एवं शुल्क प्रतिपूर्ति।",
                        "Students domiciled in UP enrolled in recognized institutions within official income limits.",
                        "मान्यता प्राप्त संस्थानों में अध्ययनरत यूपी के पात्र छात्र (आधिकारिक आय सीमा के भीतर)।",
                        "Register and submit academic/income details online at scholarship.up.gov.in and forward hard copy to institution.",
                        "scholarship.up.gov.in पर ऑनलाइन आवेदन करें और संस्थान में हार्ड कॉपी जमा करें।",
                        "Income Certificate, Caste Certificate (if applicable), Previous Marksheet, Fee Receipt",
                        "Uttar Pradesh", "School & College Students", "Within official category income ceiling", "All",
                        "https://scholarship.up.gov.in/", "scholarship.up.gov.in",
                        "Social Welfare Department, Government of Uttar Pradesh", student);

                seedScheme("pm-ujjwala", "Pradhan Mantri Ujjwala Yojana", "प्रधानमंत्री उज्ज्वला योजना",
                        "Clean cooking fuel (LPG connection) support for eligible adult women from low-income households.",
                        "पात्र निम्न-आय परिवारों की वयस्क महिलाओं को स्वच्छ रसोई गैस (LPG) कनेक्शन सहायता।",
                        "Deposit-free LPG connection assistance for eligible households.",
                        "पात्र परिवारों को जमानत-मुक्त एलपीजी कनेक्शन सहायता।",
                        "Adult women from eligible BPL / SECC / specified categories without an existing LPG connection.",
                        "आधिकारिक श्रेणियों की पात्र वयस्क महिलाएं जिनके पास पहले से एलपीजी कनेक्शन नहीं है।",
                        "Apply online via pmuy.gov.in or through nearest LPG distributor with KYC.",
                        "pmuy.gov.in या नजदीकी गैस वितरक के माध्यम से केवाईसी सहित आवेदन करें।",
                        "Aadhaar Card, Ration Card, Bank Account Details, Passport Photo",
                        "All India", "18+ Years", "Eligible Low-Income / SECC Households", "Female",
                        "https://www.pmuy.gov.in/", "pmuy.gov.in",
                        "Ministry of Petroleum & Natural Gas, Govt. of India", women);

                seedScheme("up-kanya-sumangala", "UP Mukhyamantri Kanya Sumangala Yojana", "यूपी मुख्यमंत्री कन्या सुमंगला योजना",
                        "Stage-wise financial assistance for the education and health milestones of girl children in Uttar Pradesh.",
                        "उत्तर प्रदेश में बालिकाओं की शिक्षा और स्वास्थ्य के विभिन्न चरणों पर चरणबद्ध आर्थिक सहायता।",
                        "Milestone-linked financial support across six educational and health stages.",
                        "शिक्षा और स्वास्थ्य के छह निर्धारित चरणों में चरणबद्ध आर्थिक सहायता।",
                        "UP resident families meeting official annual family income and child count criteria.",
                        "यूपी निवासी परिवार जो आधिकारिक वार्षिक आय व पात्रता शर्तें पूरी करते हों।",
                        "Register online at mksy.up.gov.in and upload milestone documents for district verification.",
                        "mksy.up.gov.in पर ऑनलाइन पंजीकरण करें और चरणबद्ध दस्तावेज अपलोड करें।",
                        "Domicile Certificate, Birth Certificate, Aadhaar / Identity Proof, Bank Passbook",
                        "Uttar Pradesh", "0-21 Years (Girl Child)", "Within official UP annual income ceiling", "Female",
                        "https://mksy.up.gov.in/", "mksy.up.gov.in",
                        "Women & Child Development Department, Govt. of Uttar Pradesh", women);

                seedScheme("pmfby", "Pradhan Mantri Fasal Bima Yojana", "प्रधानमंत्री फसल बीमा योजना",
                        "Crop insurance coverage protecting farmers against natural calamities, pests, and crop loss.",
                        "प्राकृतिक आपदाओं, कीटों और फसल नुकसान से किसानों को सुरक्षा देने वाली फसल बीमा योजना।",
                        "Comprehensive crop risk coverage from pre-sowing to post-harvest losses.",
                        "बुवाई से कटाई के बाद तक फसल जोखिम का व्यापक बीमा कवरेज।",
                        "Farmers including sharecroppers and tenant farmers growing notified crops in notified areas.",
                        "अधिसूचित क्षेत्रों में अधिसूचित फसलें उगाने वाले पात्र किसान व बटाईदार।",
                        "Enroll through pmfby.gov.in, bank branch, or CSC before seasonal cut-off dates.",
                        "मौसमी अंतिम तिथि से पहले pmfby.gov.in, बैंक या CSC के माध्यम से नामांकन करें।",
                        "Land / Cultivation Proof, Aadhaar Card, Bank Account, Sowing Certificate",
                        "All India", "18+ Years", "All Farmers", "All",
                        "https://pmfby.gov.in/", "pmfby.gov.in",
                        "Ministry of Agriculture & Farmers Welfare, Govt. of India", farmer);

                seedScheme("pmjdy", "Pradhan Mantri Jan Dhan Yojana", "प्रधानमंत्री जन धन योजना",
                        "Financial inclusion mission enabling zero-balance basic savings bank accounts and RuPay debit access.",
                        "वित्तीय समावेशन के अंतर्गत बेसिक बचत बैंक खाता एवं रुपे डेबिट कार्ड सुविधा।",
                        "Basic Savings Bank Deposit Account with RuPay debit card and DBT readiness.",
                        "रुपे डेबिट कार्ड और डीबीटी सुविधा युक्त बेसिक बचत बैंक खाता।",
                        "Indian citizens aged 10+ (minors via guardian) without an existing basic savings account.",
                        "10 वर्ष से अधिक आयु के भारतीय नागरिक (नाबालिग अभिभावक के माध्यम से)।",
                        "Visit any participating bank branch or Bank Mitra with officially valid KYC document.",
                        "किसी भी सहभागी बैंक शाखा या बैंक मित्र के पास वैध केवाईसी दस्तावेज के साथ जाएं।",
                        "Officially Valid Document (Aadhaar / Voter ID / Passport / Driving Licence)",
                        "All India", "10+ Years", "All Citizens", "All",
                        "https://pmjdy.gov.in/", "pmjdy.gov.in",
                        "Department of Financial Services, Ministry of Finance", financial);

                seedScheme("ayushman-bharat", "Ayushman Bharat PM-JAY", "आयुष्मान भारत प्रधानमंत्री जन आरोग्य योजना",
                        "Public health assurance portal to check beneficiary eligibility and download Ayushman Card.",
                        "पात्रता जांचने और आयुष्मान कार्ड डाउनलोड करने के लिए राष्ट्रीय स्वास्थ्य प्राधिकरण पोर्टल।",
                        "Cashless secondary and tertiary hospitalization coverage for eligible families as per NHA norms.",
                        "एनएचए नियमों के अनुसार पात्र परिवारों को सूचीबद्ध अस्पतालों में कैशलेस उपचार सुविधा।",
                        "Families listed under official SECC / state-notified eligible categories.",
                        "आधिकारिक SECC या राज्य द्वारा अधिसूचित पात्र श्रेणियों में शामिल परिवार।",
                        "Verify eligibility at beneficiary.nha.gov.in and complete e-KYC for Ayushman card.",
                        "beneficiary.nha.gov.in पर पात्रता जांचें और ई-केवाईसी द्वारा आयुष्मान कार्ड प्राप्त करें।",
                        "Aadhaar Card, Ration Card / Family ID",
                        "All India", "All Ages", "Eligible SECC / State Categories", "All",
                        "https://beneficiary.nha.gov.in/", "beneficiary.nha.gov.in",
                        "National Health Authority, Govt. of India", health);
            }
        }
    }

    private Category createCat(String slug, String nameEn, String nameHi, String descEn, String descHi, int order) {
        Category c = new Category();
        c.setSlug(slug);
        c.setNameEn(nameEn);
        c.setNameHi(nameHi);
        c.setDescriptionEn(descEn);
        c.setDescriptionHi(descHi);
        c.setDisplayOrder(order);
        c.setActive(true);
        return categoryRepository.save(c);
    }

    private void seedScheme(
            String slug,
            String nameEn,
            String nameHi,
            String summaryEn,
            String summaryHi,
            String benefitsEn,
            String benefitsHi,
            String eligibilityEn,
            String eligibilityHi,
            String processEn,
            String processHi,
            String docs,
            String stateScope,
            String ageGroup,
            String incomeGroup,
            String gender,
            String officialUrl,
            String domain,
            String authority,
            Category category
    ) {
        Scheme s = new Scheme();
        s.setSlug(slug);
        s.setNameEn(nameEn);
        s.setNameHi(nameHi);
        s.setSummaryEn(summaryEn);
        s.setSummaryHi(summaryHi);
        s.setBenefitsEn(benefitsEn);
        s.setBenefitsHi(benefitsHi);
        s.setEligibilityEn(eligibilityEn);
        s.setEligibilityHi(eligibilityHi);
        s.setApplicationProcessEn(processEn);
        s.setApplicationProcessHi(processHi);
        s.setRequiredDocuments(docs);
        s.setStateScope(stateScope);
        s.setAgeGroup(ageGroup);
        s.setIncomeGroup(incomeGroup);
        s.setGenderEligibility(gender);
        s.setOfficialUrl(officialUrl);
        s.setOfficialDomain(domain);
        s.setSourceAuthority(authority);
        s.setVerified(true);
        s.setLastVerifiedAt(LocalDate.of(2026, 12, 12));
        s.setActive(true);
        s.setCategory(category);
        schemeRepository.save(s);
    }
}
