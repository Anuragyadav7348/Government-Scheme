package com.kamalyojana.backend.dto;

public record CategoryResponse(
        Long id,
        String slug,
        String nameEn,
        String nameHi,
        String descriptionEn,
        String descriptionHi,
        int displayOrder,
        boolean active
) {}
