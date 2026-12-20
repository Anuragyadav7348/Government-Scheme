package com.kamalyojana.backend.service;

import com.kamalyojana.backend.dto.CategoryRequest;
import com.kamalyojana.backend.dto.CategoryResponse;
import com.kamalyojana.backend.entity.AuditLog;
import com.kamalyojana.backend.entity.Category;
import com.kamalyojana.backend.exception.DuplicateResourceException;
import com.kamalyojana.backend.exception.ResourceNotFoundException;
import com.kamalyojana.backend.repository.AuditLogRepository;
import com.kamalyojana.backend.repository.CategoryRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;
    private final AuditLogRepository auditLogRepository;

    public CategoryService(CategoryRepository categoryRepository, AuditLogRepository auditLogRepository) {
        this.categoryRepository = categoryRepository;
        this.auditLogRepository = auditLogRepository;
    }

    public List<CategoryResponse> getActiveCategories() {
        return categoryRepository.findByActiveTrueOrderByDisplayOrderAscNameEnAsc().stream()
                .map(this::toResponse)
                .toList();
    }

    public CategoryResponse getBySlug(String slug) {
        Category category = categoryRepository.findBySlugIgnoreCase(slug)
                .filter(Category::isActive)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + slug));
        return toResponse(category);
    }

    @Transactional
    public CategoryResponse createCategory(CategoryRequest request, String adminEmail) {
        String slug = request.slug().trim().toLowerCase();
        if (categoryRepository.existsBySlugIgnoreCase(slug)) {
            throw new DuplicateResourceException("Category slug already exists: " + slug);
        }

        Category category = new Category();
        applyRequest(category, request, slug);
        Category saved = categoryRepository.save(category);

        auditLogRepository.save(new AuditLog(
                adminEmail, "CREATE_CATEGORY", "CATEGORY", String.valueOf(saved.getId()), saved.getSlug()
        ));
        return toResponse(saved);
    }

    @Transactional
    public CategoryResponse updateCategory(Long id, CategoryRequest request, String adminEmail) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + id));
        String slug = request.slug().trim().toLowerCase();
        if (!category.getSlug().equalsIgnoreCase(slug) && categoryRepository.existsBySlugIgnoreCase(slug)) {
            throw new DuplicateResourceException("Category slug already exists: " + slug);
        }

        applyRequest(category, request, slug);
        Category saved = categoryRepository.save(category);

        auditLogRepository.save(new AuditLog(
                adminEmail, "UPDATE_CATEGORY", "CATEGORY", String.valueOf(saved.getId()), saved.getSlug()
        ));
        return toResponse(saved);
    }

    @Transactional
    public void deleteCategory(Long id, String adminEmail) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + id));
        category.setActive(false);
        categoryRepository.save(category);

        auditLogRepository.save(new AuditLog(
                adminEmail, "DEACTIVATE_CATEGORY", "CATEGORY", String.valueOf(id), category.getSlug()
        ));
    }

    public CategoryResponse toResponse(Category c) {
        return new CategoryResponse(
                c.getId(),
                c.getSlug(),
                c.getNameEn(),
                c.getNameHi(),
                c.getDescriptionEn(),
                c.getDescriptionHi(),
                c.getDisplayOrder(),
                c.isActive()
        );
    }

    private void applyRequest(Category category, CategoryRequest request, String slug) {
        category.setSlug(slug);
        category.setNameEn(request.nameEn().trim());
        category.setNameHi(request.nameHi().trim());
        category.setDescriptionEn(request.descriptionEn());
        category.setDescriptionHi(request.descriptionHi());
        category.setDisplayOrder(request.displayOrder() != null ? request.displayOrder() : 0);
        category.setActive(request.active() == null || request.active());
    }
}
