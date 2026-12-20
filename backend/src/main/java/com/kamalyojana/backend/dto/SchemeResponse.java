package com.kamalyojana.backend.dto;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;

public record SchemeResponse(
        Long id,
        String slug,
        String nameEn,
        String nameHi,
        String summaryEn,
        String summaryHi,
        String benefitsEn,
        String benefitsHi,
        String eligibilityEn,
        String eligibilityHi,
        String applicationProcessEn,
        String applicationProcessHi,
        List<String> requiredDocuments,
        String stateScope,
        String ageGroup,
        String incomeGroup,
        String genderEligibility,
        String officialUrl,
        String officialDomain,
        String sourceAuthority,
        boolean verified,
        LocalDate lastVerifiedAt,
        boolean active,
        CategoryResponse category,
        Instant updatedAt
) {}
