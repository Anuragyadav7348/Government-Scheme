package com.kamalyojana.backend.entity;

import jakarta.persistence.*;
import java.time.Instant;

/**
 * Citizen's guided application assistance record (draft or prepared for official portal).
 * Never claims direct submission to government servers without authorized official integration.
 */
@Entity
@Table(name = "scheme_applications", indexes = {
        @Index(name = "idx_app_user", columnList = "user_id"),
        @Index(name = "idx_app_status", columnList = "status")
})
public class SchemeApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.EAGER, optional = false)
    @JoinColumn(name = "scheme_id", nullable = false)
    private Scheme scheme;

    @Column(nullable = false, length = 30)
    private String status = "DRAFT";

    @Column(name = "applicant_name", nullable = false, length = 120)
    private String applicantName;

    @Column(name = "guardian_name", length = 120)
    private String guardianName;

    @Column(name = "date_of_birth", length = 20)
    private String dateOfBirth;

    @Column(length = 30)
    private String gender;

    @Column(name = "mobile_number", length = 15)
    private String mobileNumber;

    @Column(name = "category_group", length = 40)
    private String categoryGroup;

    @Column(nullable = false, length = 80)
    private String state = "Uttar Pradesh";

    @Column(length = 100)
    private String district;

    @Column(name = "block_or_tehsil", length = 100)
    private String blockOrTehsil;

    @Column(name = "village_or_ward", length = 120)
    private String villageOrWard;

    @Column(length = 10)
    private String pincode;

    @Column(name = "annual_family_income", length = 60)
    private String annualFamilyIncome;

    @Column(length = 80)
    private String occupation;

    @Column(name = "ration_card_holder", nullable = false)
    private boolean rationCardHolder = false;

    @Column(name = "eligibility_notes", length = 500)
    private String eligibilityNotes;

    @Column(name = "reuse_profile_consent", nullable = false)
    private boolean reuseProfileConsent = false;

    @Column(name = "step_completed", nullable = false)
    private int stepCompleted = 1;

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

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public Scheme getScheme() {
        return scheme;
    }

    public void setScheme(Scheme scheme) {
        this.scheme = scheme;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getApplicantName() {
        return applicantName;
    }

    public void setApplicantName(String applicantName) {
        this.applicantName = applicantName;
    }

    public String getGuardianName() {
        return guardianName;
    }

    public void setGuardianName(String guardianName) {
        this.guardianName = guardianName;
    }

    public String getDateOfBirth() {
        return dateOfBirth;
    }

    public void setDateOfBirth(String dateOfBirth) {
        this.dateOfBirth = dateOfBirth;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getMobileNumber() {
        return mobileNumber;
    }

    public void setMobileNumber(String mobileNumber) {
        this.mobileNumber = mobileNumber;
    }

    public String getCategoryGroup() {
        return categoryGroup;
    }

    public void setCategoryGroup(String categoryGroup) {
        this.categoryGroup = categoryGroup;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getDistrict() {
        return district;
    }

    public void setDistrict(String district) {
        this.district = district;
    }

    public String getBlockOrTehsil() {
        return blockOrTehsil;
    }

    public void setBlockOrTehsil(String blockOrTehsil) {
        this.blockOrTehsil = blockOrTehsil;
    }

    public String getVillageOrWard() {
        return villageOrWard;
    }

    public void setVillageOrWard(String villageOrWard) {
        this.villageOrWard = villageOrWard;
    }

    public String getPincode() {
        return pincode;
    }

    public void setPincode(String pincode) {
        this.pincode = pincode;
    }

    public String getAnnualFamilyIncome() {
        return annualFamilyIncome;
    }

    public void setAnnualFamilyIncome(String annualFamilyIncome) {
        this.annualFamilyIncome = annualFamilyIncome;
    }

    public String getOccupation() {
        return occupation;
    }

    public void setOccupation(String occupation) {
        this.occupation = occupation;
    }

    public boolean isRationCardHolder() {
        return rationCardHolder;
    }

    public void setRationCardHolder(boolean rationCardHolder) {
        this.rationCardHolder = rationCardHolder;
    }

    public String getEligibilityNotes() {
        return eligibilityNotes;
    }

    public void setEligibilityNotes(String eligibilityNotes) {
        this.eligibilityNotes = eligibilityNotes;
    }

    public boolean isReuseProfileConsent() {
        return reuseProfileConsent;
    }

    public void setReuseProfileConsent(boolean reuseProfileConsent) {
        this.reuseProfileConsent = reuseProfileConsent;
    }

    public int getStepCompleted() {
        return stepCompleted;
    }

    public void setStepCompleted(int stepCompleted) {
        this.stepCompleted = stepCompleted;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }
}
