package com.kamalyojana.backend.dto;

import java.time.Instant;
import java.util.List;

public record AdminDashboardResponse(
        long totalActiveSchemes,
        long totalVerifiedSchemes,
        long totalUnverifiedSchemes,
        long totalCategories,
        long totalUsers,
        long totalSavedSchemes,
        List<AuditLogEntry> recentAuditLogs
) {
    public record AuditLogEntry(
            Long id,
            String actorEmail,
            String action,
            String entityType,
            String entityId,
            String details,
            Instant createdAt
    ) {}
}
