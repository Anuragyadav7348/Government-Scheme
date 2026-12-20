package com.kamalyojana.backend.controller;

import com.kamalyojana.backend.dto.SavedSchemeRequest;
import com.kamalyojana.backend.dto.SavedSchemeResponse;
import com.kamalyojana.backend.service.SavedSchemeService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/saved-schemes")
public class SavedSchemeController {

    private final SavedSchemeService savedSchemeService;

    public SavedSchemeController(SavedSchemeService savedSchemeService) {
        this.savedSchemeService = savedSchemeService;
    }

    @GetMapping
    public ResponseEntity<List<SavedSchemeResponse>> listSaved(Authentication authentication) {
        return ResponseEntity.ok(savedSchemeService.getSavedSchemes(authentication.getName()));
    }

    @PostMapping
    public ResponseEntity<SavedSchemeResponse> saveScheme(
            Authentication authentication,
            @Valid @RequestBody SavedSchemeRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedSchemeService.saveScheme(authentication.getName(), request));
    }

    @DeleteMapping("/{schemeId}")
    public ResponseEntity<Void> removeSavedScheme(
            Authentication authentication,
            @PathVariable Long schemeId
    ) {
        savedSchemeService.removeSavedScheme(authentication.getName(), schemeId);
        return ResponseEntity.noContent().build();
    }
}
