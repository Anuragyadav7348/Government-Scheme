package com.kamalyojana.backend.entity;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.HashSet;
import java.util.Set;

/**
 * Citizen or administrator account.
 * Privacy rule: Never collect or store Aadhaar numbers, PAN numbers, or government portal credentials.
 */
@Entity
@Table(name = "users", indexes = {
        @Index(name = "idx_users_email", columnList = "email", unique = true)
})
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "full_name", nullable = false, length = 120)
    private String fullName;

    @Column(nullable = false, unique = true, length = 160)
    private String email;

    @Column(name = "password_hash", nullable = false, length = 255)
    private String passwordHash;

    @Column(length = 15)
    private String phone;

    @Column(length = 80)
    private String state = "Uttar Pradesh";

    @Column(length = 100)
    private String district;

    @Column(name = "block_or_tehsil", length = 100)
    private String blockOrTehsil;

    @Column(name = "village_or_ward", length = 120)
    private String villageOrWard;

    @Column(length = 10)
    private String pincode;

    @Column(length = 30)
    private String gender;

    @Column(name = "category_group", length = 40)
    private String categoryGroup;

    @Column(name = "annual_family_income", length = 60)
    private String annualFamilyIncome;

    @Column(length = 80)
    private String occupation;

    @Column(name = "profile_reuse_consent", nullable = false)
    private boolean profileReuseConsent = false;

    @Column(name = "preferred_language", nullable = false, length = 10)
    private String preferredLanguage = "hi";

    @Column(nullable = false)
    private boolean enabled = true;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "user_roles",
            joinColumns = @JoinColumn(name = "user_id"),
            inverseJoinColumns = @JoinColumn(name = "role_id")
    )
    private Set<Role> roles = new HashSet<>();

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

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPasswordHash() {
        return passwordHash;
    }

    public void setPasswordHash(String passwordHash) {
        this.passwordHash = passwordHash;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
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

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getCategoryGroup() {
        return categoryGroup;
    }

    public void setCategoryGroup(String categoryGroup) {
        this.categoryGroup = categoryGroup;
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

    public boolean isProfileReuseConsent() {
        return profileReuseConsent;
    }

    public void setProfileReuseConsent(boolean profileReuseConsent) {
        this.profileReuseConsent = profileReuseConsent;
    }

    public String getPreferredLanguage() {
        return preferredLanguage;
    }

    public void setPreferredLanguage(String preferredLanguage) {
        this.preferredLanguage = preferredLanguage;
    }

    public boolean isEnabled() {
        return enabled;
    }

    public void setEnabled(boolean enabled) {
        this.enabled = enabled;
    }

    public Set<Role> getRoles() {
        return roles;
    }

    public void setRoles(Set<Role> roles) {
        this.roles = roles;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }
}
