package com.kamalyojana.backend.dto;

import java.time.Instant;
import java.util.Set;

public record UserProfileResponse(
        Long id,
        String fullName,
        String email,
        String state,
        String occupation,
        String preferredLanguage,
        Set<String> roles,
        Instant createdAt
) {}
