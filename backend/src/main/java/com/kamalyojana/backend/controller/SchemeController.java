package com.kamalyojana.backend.controller;

import com.kamalyojana.backend.dto.SchemeResponse;
import com.kamalyojana.backend.service.SchemeService;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/schemes")
public class SchemeController {

    private final SchemeService schemeService;

    public SchemeController(SchemeService schemeService) {
        this.schemeService = schemeService;
    }

    @GetMapping
    public ResponseEntity<List<SchemeResponse>> listSchemes(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String state,
            @RequestParam(required = false) String ageGroup,
            @RequestParam(required = false) String incomeGroup,
            @RequestParam(required = false) String gender,
            @RequestParam(required = false) Boolean verifiedOnly
    ) {
        boolean hasFilter = (q != null && !q.isBlank())
                || (category != null && !category.isBlank())
                || (state != null && !state.isBlank())
                || (ageGroup != null && !ageGroup.isBlank())
                || (incomeGroup != null && !incomeGroup.isBlank())
                || (gender != null && !gender.isBlank())
                || Boolean.TRUE.equals(verifiedOnly);

        if (!hasFilter) {
            return ResponseEntity.ok(schemeService.getAllActiveSchemes());
        }
        return ResponseEntity.ok(
                schemeService.searchSchemes(q, category, state, ageGroup, incomeGroup, gender, verifiedOnly)
        );
    }

    @GetMapping("/search")
    public ResponseEntity<List<SchemeResponse>> searchSchemes(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String state,
            @RequestParam(required = false) String ageGroup,
            @RequestParam(required = false) String incomeGroup,
            @RequestParam(required = false) String gender,
            @RequestParam(required = false) Boolean verifiedOnly
    ) {
        return ResponseEntity.ok(
                schemeService.searchSchemes(q, category, state, ageGroup, incomeGroup, gender, verifiedOnly)
        );
    }

    @GetMapping("/{idOrSlug}")
    public ResponseEntity<SchemeResponse> getScheme(@PathVariable String idOrSlug) {
        return ResponseEntity.ok(schemeService.getSchemeByIdOrSlug(idOrSlug));
    }
}
