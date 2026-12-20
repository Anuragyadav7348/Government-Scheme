package com.kamalyojana.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record SchemeRequest(
        @NotBlank(message = "Scheme slug is required")
        @Pattern(regexp = "^[a-z0-9-]+$", message = "Slug must contain lowercase letters, numbers, or hyphens only")
        @Size(max = 120)
        String slug,

        @NotBlank(message = "English scheme name is required")
        @Size(max = 200)
        String nameEn,

        @NotBlank(message = "Hindi scheme name is required")
        @Size(max = 250)
        String nameHi,

        @NotBlank(message = "English summary is required")
        String summaryEn,

        @NotBlank(message = "Hindi summary is required")
        String summaryHi,

        String benefitsEn,
        String benefitsHi,

        @NotBlank(message = "English eligibility criteria is required")
        String eligibilityEn,

        @NotBlank(message = "Hindi eligibility criteria is required")
        String eligibilityHi,

        String applicationProcessEn,
        String applicationProcessHi,

        @NotBlank(message = "Required documents list is required")
        @Size(max = 1000)
        String requiredDocuments,

        @NotBlank(message = "State scope is required")
        @Size(max = 100)
        String stateScope,

        @Size(max = 80)
        String ageGroup,

        @Size(max = 100)
        String incomeGroup,

        @Size(max = 60)
        String genderEligibility,

        @NotBlank(message = "Official government URL is required")
        @Pattern(regexp = "^https://.*", message = "Official URL must start with https://")
        @Size(max = 500)
        String officialUrl,

        @NotBlank(message = "Source authority name is required")
        @Size(max = 200)
        String sourceAuthority,

        @NotNull(message = "Category ID is required")
        Long categoryId,

        Boolean verified,
        Boolean active
) {}
