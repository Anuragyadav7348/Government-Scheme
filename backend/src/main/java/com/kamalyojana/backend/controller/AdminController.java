package com.kamalyojana.backend.controller;

import com.kamalyojana.backend.dto.AdminDashboardResponse;
import com.kamalyojana.backend.dto.CategoryRequest;
import com.kamalyojana.backend.dto.CategoryResponse;
import com.kamalyojana.backend.dto.SchemeRequest;
import com.kamalyojana.backend.dto.SchemeResponse;
import com.kamalyojana.backend.service.AdminDashboardService;
import com.kamalyojana.backend.service.CategoryService;
import com.kamalyojana.backend.service.SchemeService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminDashboardService adminDashboardService;
    private final SchemeService schemeService;
    private final CategoryService categoryService;

    public AdminController(
            AdminDashboardService adminDashboardService,
            SchemeService schemeService,
            CategoryService categoryService
    ) {
        this.adminDashboardService = adminDashboardService;
        this.schemeService = schemeService;
        this.categoryService = categoryService;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<AdminDashboardResponse> dashboard() {
        return ResponseEntity.ok(adminDashboardService.getDashboardAnalytics());
    }

    @PostMapping("/schemes")
    public ResponseEntity<SchemeResponse> createScheme(
            @Valid @RequestBody SchemeRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(schemeService.createScheme(request, authentication.getName()));
    }

    @PutMapping("/schemes/{id}")
    public ResponseEntity<SchemeResponse> updateScheme(
            @PathVariable Long id,
            @Valid @RequestBody SchemeRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(schemeService.updateScheme(id, request, authentication.getName()));
    }

    @PatchMapping("/schemes/{id}/verify")
    public ResponseEntity<SchemeResponse> verifyScheme(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean verified,
            Authentication authentication
    ) {
        return ResponseEntity.ok(schemeService.verifyScheme(id, verified, authentication.getName()));
    }

    @DeleteMapping("/schemes/{id}")
    public ResponseEntity<Void> deleteScheme(
            @PathVariable Long id,
            Authentication authentication
    ) {
        schemeService.deleteScheme(id, authentication.getName());
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/categories")
    public ResponseEntity<CategoryResponse> createCategory(
            @Valid @RequestBody CategoryRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(categoryService.createCategory(request, authentication.getName()));
    }

    @PutMapping("/categories/{id}")
    public ResponseEntity<CategoryResponse> updateCategory(
            @PathVariable Long id,
            @Valid @RequestBody CategoryRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(categoryService.updateCategory(id, request, authentication.getName()));
    }

    @DeleteMapping("/categories/{id}")
    public ResponseEntity<Void> deleteCategory(
            @PathVariable Long id,
            Authentication authentication
    ) {
        categoryService.deleteCategory(id, authentication.getName());
        return ResponseEntity.noContent().build();
    }
}
