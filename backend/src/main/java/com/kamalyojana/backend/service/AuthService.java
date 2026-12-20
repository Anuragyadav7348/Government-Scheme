package com.kamalyojana.backend.service;

import com.kamalyojana.backend.dto.AuthLoginRequest;
import com.kamalyojana.backend.dto.AuthRegisterRequest;
import com.kamalyojana.backend.dto.AuthResponse;
import com.kamalyojana.backend.dto.UserProfileResponse;
import com.kamalyojana.backend.entity.Role;
import com.kamalyojana.backend.entity.User;
import com.kamalyojana.backend.exception.DuplicateResourceException;
import com.kamalyojana.backend.exception.ResourceNotFoundException;
import com.kamalyojana.backend.repository.RoleRepository;
import com.kamalyojana.backend.repository.UserRepository;
import com.kamalyojana.backend.security.CustomUserDetailsService;
import com.kamalyojana.backend.security.JwtService;
import java.util.Set;
import java.util.stream.Collectors;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final CustomUserDetailsService userDetailsService;
    private final JwtService jwtService;

    public AuthService(
            UserRepository userRepository,
            RoleRepository roleRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            CustomUserDetailsService userDetailsService,
            JwtService jwtService
    ) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.userDetailsService = userDetailsService;
        this.jwtService = jwtService;
    }

    @Transactional
    public AuthResponse register(AuthRegisterRequest request) {
        String normalizedEmail = request.email().trim().toLowerCase();
        if (userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateResourceException("An account with this email already exists");
        }

        Role userRole = roleRepository.findByName("ROLE_USER")
                .orElseGet(() -> roleRepository.save(new Role("ROLE_USER")));

        User user = new User();
        user.setFullName(request.fullName().trim());
        user.setEmail(normalizedEmail);
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setState(request.state() != null && !request.state().isBlank()
                ? request.state().trim() : "Uttar Pradesh");
        user.setOccupation(request.occupation() != null ? request.occupation().trim() : null);
        user.setPreferredLanguage(request.preferredLanguage() != null ? request.preferredLanguage() : "en");
        user.setRoles(Set.of(userRole));

        User saved = userRepository.save(user);
        UserDetails userDetails = userDetailsService.loadUserByUsername(saved.getEmail());
        String token = jwtService.generateToken(userDetails);

        return new AuthResponse(token, "Bearer", jwtService.getExpirationMs(), toProfile(saved));
    }

    public AuthResponse login(AuthLoginRequest request) {
        String normalizedEmail = request.email().trim().toLowerCase();
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(normalizedEmail, request.password())
        );

        User user = userRepository.findByEmailIgnoreCase(normalizedEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        UserDetails userDetails = userDetailsService.loadUserByUsername(user.getEmail());
        String token = jwtService.generateToken(userDetails);

        return new AuthResponse(token, "Bearer", jwtService.getExpirationMs(), toProfile(user));
    }

    public UserProfileResponse getProfile(String email) {
        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return toProfile(user);
    }

    private UserProfileResponse toProfile(User user) {
        Set<String> roleNames = user.getRoles().stream()
                .map(Role::getName)
                .collect(Collectors.toSet());
        return new UserProfileResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getState(),
                user.getOccupation(),
                user.getPreferredLanguage(),
                roleNames,
                user.getCreatedAt()
        );
    }
}
