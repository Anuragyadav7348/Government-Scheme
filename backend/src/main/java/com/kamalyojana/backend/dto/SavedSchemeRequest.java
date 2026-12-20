package com.kamalyojana.backend.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record SavedSchemeRequest(
        @NotNull(message = "Scheme ID is required")
        Long schemeId,

        @Size(max = 500, message = "Notes must not exceed 500 characters")
        String notes
) {}
