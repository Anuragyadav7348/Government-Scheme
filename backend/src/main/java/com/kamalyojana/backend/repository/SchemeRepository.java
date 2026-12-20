package com.kamalyojana.backend.repository;

import com.kamalyojana.backend.entity.Scheme;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface SchemeRepository extends JpaRepository<Scheme, Long>, JpaSpecificationExecutor<Scheme> {
    Optional<Scheme> findBySlugIgnoreCase(String slug);
    boolean existsBySlugIgnoreCase(String slug);
    List<Scheme> findByActiveTrueOrderByUpdatedAtDesc();
    long countByActiveTrue();
    long countByActiveTrueAndVerifiedTrue();
}
