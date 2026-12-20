package com.kamalyojana.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record CategoryRequest(
        @NotBlank(message = "Category slug is required")
        @Pattern(regexp = "^[a-z0-9-]+$", message = "Slug must contain lowercase letters, numbers, or hyphens only")
        @Size(max = 80)
        String slug,

        @NotBlank(message = "English category name is required")
        @Size(max = 120)
        String nameEn,

        @NotBlank(message = "Hindi category name is required")
        @Size(max = 160)
        String nameHi,

        @Size(max = 500)
        String descriptionEn,

        @Size(max = 500)
        String descriptionHi,

        Integer displayOrder,
        Boolean active
) {}
