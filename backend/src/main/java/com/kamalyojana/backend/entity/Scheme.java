package com.kamalyojana.backend.entity;

import jakarta.persistence.*;
import java.time.Instant;
import java.time.LocalDate;

@Entity
@Table(name = "schemes", indexes = {
        @Index(name = "idx_schemes_slug", columnList = "slug", unique = true),
        @Index(name = "idx_schemes_state", columnList = "state_scope"),
        @Index(name = "idx_schemes_active_verified", columnList = "active, verified")
})
public class Scheme {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 120)
    private String slug;

    @Column(name = "name_en", nullable = false, length = 200)
    private String nameEn;

    @Column(name = "name_hi", nullable = false, length = 250)
    private String nameHi;

    @Column(name = "summary_en", nullable = false, columnDefinition = "TEXT")
    private String summaryEn;

    @Column(name = "summary_hi", nullable = false, columnDefinition = "TEXT")
    private String summaryHi;

    @Column(name = "benefits_en", columnDefinition = "TEXT")
    private String benefitsEn;

    @Column(name = "benefits_hi", columnDefinition = "TEXT")
    private String benefitsHi;

    @Column(name = "eligibility_en", nullable = false, columnDefinition = "TEXT")
    private String eligibilityEn;

    @Column(name = "eligibility_hi", nullable = false, columnDefinition = "TEXT")
    private String eligibilityHi;

    @Column(name = "application_process_en", columnDefinition = "TEXT")
    private String applicationProcessEn;

    @Column(name = "application_process_hi", columnDefinition = "TEXT")
    private String applicationProcessHi;

    @Column(name = "required_documents", nullable = false, length = 1000)
    private String requiredDocuments;

    @Column(name = "state_scope", nullable = false, length = 100)
    private String stateScope = "All India";

    @Column(name = "age_group", nullable = false, length = 80)
    private String ageGroup = "All Ages";

    @Column(name = "income_group", nullable = false, length = 100)
    private String incomeGroup = "As per official norms";

    @Column(name = "gender_eligibility", nullable = false, length = 60)
    private String genderEligibility = "All";

    @Column(name = "official_url", nullable = false, length = 500)
    private String officialUrl;

    @Column(name = "official_domain", nullable = false, length = 150)
    private String officialDomain;

    @Column(name = "source_authority", nullable = false, length = 200)
    private String sourceAuthority;

    @Column(nullable = false)
    private boolean verified = false;

    @Column(name = "last_verified_at")
    private LocalDate lastVerifiedAt;

    @Column(nullable = false)
    private boolean active = true;

    @ManyToOne(fetch = FetchType.EAGER, optional = false)
    @JoinColumn(name = "category_id", nullable = false)
    private Category category;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        this.createdAt = now;
        this.updatedAt = now;
    }

    @PreUpdate
    void onUpdate() {
        this.updatedAt = Instant.now();
    }

    public Long getId() {
        return id;
    }

    public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

    public String getNameEn() {
        return nameEn;
    }

    public void setNameEn(String nameEn) {
        this.nameEn = nameEn;
    }

    public String getNameHi() {
        return nameHi;
    }

    public void setNameHi(String nameHi) {
        this.nameHi = nameHi;
    }

    public String getSummaryEn() {
        return summaryEn;
    }

    public void setSummaryEn(String summaryEn) {
        this.summaryEn = summaryEn;
    }

    public String getSummaryHi() {
        return summaryHi;
    }

    public void setSummaryHi(String summaryHi) {
        this.summaryHi = summaryHi;
    }

    public String getBenefitsEn() {
        return benefitsEn;
    }

    public void setBenefitsEn(String benefitsEn) {
        this.benefitsEn = benefitsEn;
    }

    public String getBenefitsHi() {
        return benefitsHi;
    }

    public void setBenefitsHi(String benefitsHi) {
        this.benefitsHi = benefitsHi;
    }

    public String getEligibilityEn() {
        return eligibilityEn;
    }

    public void setEligibilityEn(String eligibilityEn) {
        this.eligibilityEn = eligibilityEn;
    }

    public String getEligibilityHi() {
        return eligibilityHi;
    }

    public void setEligibilityHi(String eligibilityHi) {
        this.eligibilityHi = eligibilityHi;
    }

    public String getApplicationProcessEn() {
        return applicationProcessEn;
    }

    public void setApplicationProcessEn(String applicationProcessEn) {
        this.applicationProcessEn = applicationProcessEn;
    }

    public String getApplicationProcessHi() {
        return applicationProcessHi;
    }

    public void setApplicationProcessHi(String applicationProcessHi) {
        this.applicationProcessHi = applicationProcessHi;
    }

    public String getRequiredDocuments() {
        return requiredDocuments;
    }

    public void setRequiredDocuments(String requiredDocuments) {
        this.requiredDocuments = requiredDocuments;
    }

    public String getStateScope() {
        return stateScope;
    }

    public void setStateScope(String stateScope) {
        this.stateScope = stateScope;
    }

    public String getAgeGroup() {
        return ageGroup;
    }

    public void setAgeGroup(String ageGroup) {
        this.ageGroup = ageGroup;
    }

    public String getIncomeGroup() {
        return incomeGroup;
    }

    public void setIncomeGroup(String incomeGroup) {
        this.incomeGroup = incomeGroup;
    }

    public String getGenderEligibility() {
        return genderEligibility;
    }

    public void setGenderEligibility(String genderEligibility) {
        this.genderEligibility = genderEligibility;
    }

    public String getOfficialUrl() {
        return officialUrl;
    }

    public void setOfficialUrl(String officialUrl) {
        this.officialUrl = officialUrl;
    }

    public String getOfficialDomain() {
        return officialDomain;
    }

    public void setOfficialDomain(String officialDomain) {
        this.officialDomain = officialDomain;
    }

    public String getSourceAuthority() {
        return sourceAuthority;
    }

    public void setSourceAuthority(String sourceAuthority) {
        this.sourceAuthority = sourceAuthority;
    }

    public boolean isVerified() {
        return verified;
    }

    public void setVerified(boolean verified) {
        this.verified = verified;
    }

    public LocalDate getLastVerifiedAt() {
        return lastVerifiedAt;
    }

    public void setLastVerifiedAt(LocalDate lastVerifiedAt) {
        this.lastVerifiedAt = lastVerifiedAt;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }
}
