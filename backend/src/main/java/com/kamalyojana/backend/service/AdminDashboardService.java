package com.kamalyojana.backend.service;

import com.kamalyojana.backend.dto.AdminDashboardResponse;
import com.kamalyojana.backend.repository.AuditLogRepository;
import com.kamalyojana.backend.repository.CategoryRepository;
import com.kamalyojana.backend.repository.SavedSchemeRepository;
import com.kamalyojana.backend.repository.SchemeRepository;
import com.kamalyojana.backend.repository.UserRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class AdminDashboardService {

    private final SchemeRepository schemeRepository;
    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;
    private final SavedSchemeRepository savedSchemeRepository;
    private final AuditLogRepository auditLogRepository;

    public AdminDashboardService(
            SchemeRepository schemeRepository,
            CategoryRepository categoryRepository,
            UserRepository userRepository,
            SavedSchemeRepository savedSchemeRepository,
            AuditLogRepository auditLogRepository
    ) {
        this.schemeRepository = schemeRepository;
        this.categoryRepository = categoryRepository;
        this.userRepository = userRepository;
        this.savedSchemeRepository = savedSchemeRepository;
        this.auditLogRepository = auditLogRepository;
    }

    public AdminDashboardResponse getDashboardAnalytics() {
        long activeSchemes = schemeRepository.countByActiveTrue();
        long verifiedSchemes = schemeRepository.countByActiveTrueAndVerifiedTrue();
        long unverifiedSchemes = Math.max(0, activeSchemes - verifiedSchemes);

        List<AdminDashboardResponse.AuditLogEntry> logs = auditLogRepository.findTop20ByOrderByCreatedAtDesc().stream()
                .map(log -> new AdminDashboardResponse.AuditLogEntry(
                        log.getId(),
                        log.getActorEmail(),
                        log.getAction(),
                        log.getEntityType(),
                        log.getEntityId(),
                        log.getDetails(),
                        log.getCreatedAt()
                ))
                .toList();

        return new AdminDashboardResponse(
                activeSchemes,
                verifiedSchemes,
                unverifiedSchemes,
                categoryRepository.count(),
                userRepository.count(),
                savedSchemeRepository.count(),
                logs
        );
    }
}
