package com.kamalyojana.backend.dto;

import java.time.Instant;

public record SavedSchemeResponse(
        Long id,
        String notes,
        Instant savedAt,
        SchemeResponse scheme
) {}
