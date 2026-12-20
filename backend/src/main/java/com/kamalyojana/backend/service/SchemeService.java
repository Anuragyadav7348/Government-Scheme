package com.kamalyojana.backend.service;

import com.kamalyojana.backend.dto.SchemeRequest;
import com.kamalyojana.backend.dto.SchemeResponse;
import com.kamalyojana.backend.entity.AuditLog;
import com.kamalyojana.backend.entity.Category;
import com.kamalyojana.backend.entity.Scheme;
import com.kamalyojana.backend.exception.BadRequestException;
import com.kamalyojana.backend.exception.DuplicateResourceException;
import com.kamalyojana.backend.exception.ResourceNotFoundException;
import com.kamalyojana.backend.repository.AuditLogRepository;
import com.kamalyojana.backend.repository.CategoryRepository;
import com.kamalyojana.backend.repository.SchemeRepository;
import jakarta.persistence.criteria.Predicate;
import java.net.URI;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SchemeService {

    private final SchemeRepository schemeRepository;
    private final CategoryRepository categoryRepository;
    private final CategoryService categoryService;
    private final AuditLogRepository auditLogRepository;

    public SchemeService(
            SchemeRepository schemeRepository,
            CategoryRepository categoryRepository,
            CategoryService categoryService,
            AuditLogRepository auditLogRepository
    ) {
        this.schemeRepository = schemeRepository;
        this.categoryRepository = categoryRepository;
        this.categoryService = categoryService;
        this.auditLogRepository = auditLogRepository;
    }

    public List<SchemeResponse> getAllActiveSchemes() {
        return schemeRepository.findByActiveTrueOrderByUpdatedAtDesc().stream()
                .map(this::toResponse)
                .toList();
    }

    public SchemeResponse getSchemeByIdOrSlug(String idOrSlug) {
        Scheme scheme;
        if (idOrSlug.chars().allMatch(Character::isDigit)) {
            long id = Long.parseLong(idOrSlug);
            scheme = schemeRepository.findById(id)
                    .filter(Scheme::isActive)
                    .orElseThrow(() -> new ResourceNotFoundException("Scheme not found: " + idOrSlug));
        } else {
            scheme = schemeRepository.findBySlugIgnoreCase(idOrSlug)
                    .filter(Scheme::isActive)
                    .orElseThrow(() -> new ResourceNotFoundException("Scheme not found: " + idOrSlug));
        }
        return toResponse(scheme);
    }

    public List<SchemeResponse> searchSchemes(
            String query,
            String categorySlug,
            String stateScope,
            String ageGroup,
            String incomeGroup,
            String genderEligibility,
            Boolean verifiedOnly
    ) {
        Specification<Scheme> spec = (root, cq, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            predicates.add(cb.isTrue(root.get("active")));

            if (Boolean.TRUE.equals(verifiedOnly)) {
                predicates.add(cb.isTrue(root.get("verified")));
            }
            if (categorySlug != null && !categorySlug.isBlank()) {
                predicates.add(cb.equal(cb.lower(root.get("category").get("slug")), categorySlug.trim().toLowerCase()));
            }
            if (stateScope != null && !stateScope.isBlank()) {
                String stateLower = stateScope.trim().toLowerCase();
                predicates.add(cb.or(
                        cb.equal(cb.lower(root.get("stateScope")), stateLower),
                        cb.equal(cb.lower(root.get("stateScope")), "all india")
                ));
            }
            if (ageGroup != null && !ageGroup.isBlank()) {
                predicates.add(cb.like(cb.lower(root.get("ageGroup")), "%" + ageGroup.trim().toLowerCase() + "%"));
            }
            if (incomeGroup != null && !incomeGroup.isBlank()) {
                predicates.add(cb.like(cb.lower(root.get("incomeGroup")), "%" + incomeGroup.trim().toLowerCase() + "%"));
            }
            if (genderEligibility != null && !genderEligibility.isBlank()) {
                String g = genderEligibility.trim().toLowerCase();
                predicates.add(cb.or(
                        cb.equal(cb.lower(root.get("genderEligibility")), g),
                        cb.equal(cb.lower(root.get("genderEligibility")), "all")
                ));
            }
            if (query != null && !query.isBlank()) {
                String pattern = "%" + query.trim().toLowerCase() + "%";
                predicates.add(cb.or(
                        cb.like(cb.lower(root.get("nameEn")), pattern),
                        cb.like(cb.lower(root.get("nameHi")), pattern),
                        cb.like(cb.lower(root.get("summaryEn")), pattern),
                        cb.like(cb.lower(root.get("summaryHi")), pattern),
                        cb.like(cb.lower(root.get("officialDomain")), pattern),
                        cb.like(cb.lower(root.get("stateScope")), pattern)
                ));
            }
            return cb.and(predicates.toArray(Predicate[]::new));
        };

        return schemeRepository.findAll(spec, Sort.by(Sort.Direction.DESC, "updatedAt")).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public SchemeResponse createScheme(SchemeRequest request, String adminEmail) {
        String slug = request.slug().trim().toLowerCase();
        if (schemeRepository.existsBySlugIgnoreCase(slug)) {
            throw new DuplicateResourceException("Scheme slug already exists: " + slug);
        }
        Category category = categoryRepository.findById(request.categoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + request.categoryId()));

        Scheme scheme = new Scheme();
        applyRequest(scheme, request, slug, category);
        Scheme saved = schemeRepository.save(scheme);

        auditLogRepository.save(new AuditLog(
                adminEmail, "CREATE_SCHEME", "SCHEME", String.valueOf(saved.getId()), saved.getSlug()
        ));
        return toResponse(saved);
    }

    @Transactional
    public SchemeResponse updateScheme(Long id, SchemeRequest request, String adminEmail) {
        Scheme scheme = schemeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Scheme not found: " + id));
        String slug = request.slug().trim().toLowerCase();
        if (!scheme.getSlug().equalsIgnoreCase(slug) && schemeRepository.existsBySlugIgnoreCase(slug)) {
            throw new DuplicateResourceException("Scheme slug already exists: " + slug);
        }
        Category category = categoryRepository.findById(request.categoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + request.categoryId()));

        applyRequest(scheme, request, slug, category);
        Scheme saved = schemeRepository.save(scheme);

        auditLogRepository.save(new AuditLog(
                adminEmail, "UPDATE_SCHEME", "SCHEME", String.valueOf(saved.getId()), saved.getSlug()
        ));
        return toResponse(saved);
    }

    @Transactional
    public SchemeResponse verifyScheme(Long id, boolean verified, String adminEmail) {
        Scheme scheme = schemeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Scheme not found: " + id));
        scheme.setVerified(verified);
        scheme.setLastVerifiedAt(verified ? LocalDate.now() : null);
        Scheme saved = schemeRepository.save(scheme);

        auditLogRepository.save(new AuditLog(
                adminEmail,
                verified ? "VERIFY_SCHEME_URL" : "UNVERIFY_SCHEME_URL",
                "SCHEME",
                String.valueOf(saved.getId()),
                saved.getOfficialDomain()
        ));
        return toResponse(saved);
    }

    @Transactional
    public void deleteScheme(Long id, String adminEmail) {
        Scheme scheme = schemeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Scheme not found: " + id));
        scheme.setActive(false);
        schemeRepository.save(scheme);

        auditLogRepository.save(new AuditLog(
                adminEmail, "DEACTIVATE_SCHEME", "SCHEME", String.valueOf(id), scheme.getSlug()
        ));
    }

    public SchemeResponse toResponse(Scheme s) {
        List<String> docs = Arrays.stream(s.getRequiredDocuments().split(","))
                .map(String::trim)
                .filter(d -> !d.isEmpty())
                .toList();

        return new SchemeResponse(
                s.getId(),
                s.getSlug(),
                s.getNameEn(),
                s.getNameHi(),
                s.getSummaryEn(),
                s.getSummaryHi(),
                s.getBenefitsEn(),
                s.getBenefitsHi(),
                s.getEligibilityEn(),
                s.getEligibilityHi(),
                s.getApplicationProcessEn(),
                s.getApplicationProcessHi(),
                docs,
                s.getStateScope(),
                s.getAgeGroup(),
                s.getIncomeGroup(),
                s.getGenderEligibility(),
                s.getOfficialUrl(),
                s.getOfficialDomain(),
                s.getSourceAuthority(),
                s.isVerified(),
                s.getLastVerifiedAt(),
                s.isActive(),
                categoryService.toResponse(s.getCategory()),
                s.getUpdatedAt()
        );
    }

    private void applyRequest(Scheme scheme, SchemeRequest request, String slug, Category category) {
        String domain = extractHost(request.officialUrl().trim());
        scheme.setSlug(slug);
        scheme.setNameEn(request.nameEn().trim());
        scheme.setNameHi(request.nameHi().trim());
        scheme.setSummaryEn(request.summaryEn().trim());
        scheme.setSummaryHi(request.summaryHi().trim());
        scheme.setBenefitsEn(request.benefitsEn());
        scheme.setBenefitsHi(request.benefitsHi());
        scheme.setEligibilityEn(request.eligibilityEn().trim());
        scheme.setEligibilityHi(request.eligibilityHi().trim());
        scheme.setApplicationProcessEn(request.applicationProcessEn());
        scheme.setApplicationProcessHi(request.applicationProcessHi());
        scheme.setRequiredDocuments(request.requiredDocuments().trim());
        scheme.setStateScope(request.stateScope().trim());
        scheme.setAgeGroup(request.ageGroup() != null && !request.ageGroup().isBlank() ? request.ageGroup().trim() : "All Ages");
        scheme.setIncomeGroup(request.incomeGroup() != null && !request.incomeGroup().isBlank() ? request.incomeGroup().trim() : "As per official norms");
        scheme.setGenderEligibility(request.genderEligibility() != null && !request.genderEligibility().isBlank() ? request.genderEligibility().trim() : "All");
        scheme.setOfficialUrl(request.officialUrl().trim());
        scheme.setOfficialDomain(domain);
        scheme.setSourceAuthority(request.sourceAuthority().trim());
        scheme.setCategory(category);

        boolean verified = Boolean.TRUE.equals(request.verified());
        scheme.setVerified(verified);
        scheme.setLastVerifiedAt(verified ? LocalDate.now() : null);
        scheme.setActive(request.active() == null || request.active());
    }

    private String extractHost(String url) {
        try {
            URI uri = URI.create(url);
            String host = uri.getHost();
            if (host == null || host.isBlank()) {
                throw new BadRequestException("Official URL must include a valid domain host");
            }
            return host.startsWith("www.") ? host.substring(4) : host;
        } catch (IllegalArgumentException ex) {
            throw new BadRequestException("Invalid official URL format");
        }
    }
}
