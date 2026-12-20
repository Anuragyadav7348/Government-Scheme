package com.kamalyojana.backend.service;

import com.kamalyojana.backend.dto.SavedSchemeRequest;
import com.kamalyojana.backend.dto.SavedSchemeResponse;
import com.kamalyojana.backend.entity.SavedScheme;
import com.kamalyojana.backend.entity.Scheme;
import com.kamalyojana.backend.entity.User;
import com.kamalyojana.backend.exception.DuplicateResourceException;
import com.kamalyojana.backend.exception.ResourceNotFoundException;
import com.kamalyojana.backend.repository.SavedSchemeRepository;
import com.kamalyojana.backend.repository.SchemeRepository;
import com.kamalyojana.backend.repository.UserRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SavedSchemeService {

    private final SavedSchemeRepository savedSchemeRepository;
    private final UserRepository userRepository;
    private final SchemeRepository schemeRepository;
    private final SchemeService schemeService;

    public SavedSchemeService(
            SavedSchemeRepository savedSchemeRepository,
            UserRepository userRepository,
            SchemeRepository schemeRepository,
            SchemeService schemeService
    ) {
        this.savedSchemeRepository = savedSchemeRepository;
        this.userRepository = userRepository;
        this.schemeRepository = schemeRepository;
        this.schemeService = schemeService;
    }

    public List<SavedSchemeResponse> getSavedSchemes(String userEmail) {
        User user = findUser(userEmail);
        return savedSchemeRepository.findByUserIdOrderBySavedAtDesc(user.getId()).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public SavedSchemeResponse saveScheme(String userEmail, SavedSchemeRequest request) {
        User user = findUser(userEmail);
        Scheme scheme = schemeRepository.findById(request.schemeId())
                .filter(Scheme::isActive)
                .orElseThrow(() -> new ResourceNotFoundException("Scheme not found: " + request.schemeId()));

        if (savedSchemeRepository.existsByUserIdAndSchemeId(user.getId(), scheme.getId())) {
            throw new DuplicateResourceException("Scheme is already saved in your list");
        }

        SavedScheme saved = new SavedScheme();
        saved.setUser(user);
        saved.setScheme(scheme);
        saved.setNotes(request.notes() != null ? request.notes().trim() : null);

        return toResponse(savedSchemeRepository.save(saved));
    }

    @Transactional
    public void removeSavedScheme(String userEmail, Long schemeId) {
        User user = findUser(userEmail);
        if (!savedSchemeRepository.existsByUserIdAndSchemeId(user.getId(), schemeId)) {
            throw new ResourceNotFoundException("Saved scheme not found for schemeId: " + schemeId);
        }
        savedSchemeRepository.deleteByUserIdAndSchemeId(user.getId(), schemeId);
    }

    private User findUser(String email) {
        return userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    private SavedSchemeResponse toResponse(SavedScheme s) {
        return new SavedSchemeResponse(
                s.getId(),
                s.getNotes(),
                s.getSavedAt(),
                schemeService.toResponse(s.getScheme())
        );
    }
}
