package com.kamalyojana.backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record AuthRegisterRequest(
        @NotBlank(message = "Full name is required")
        @Size(min = 2, max = 120, message = "Full name must be between 2 and 120 characters")
        String fullName,

        @NotBlank(message = "Email is required")
        @Email(message = "Please provide a valid email address")
        @Size(max = 160, message = "Email must not exceed 160 characters")
        String email,

        @NotBlank(message = "Password is required")
        @Size(min = 8, max = 72, message = "Password must be between 8 and 72 characters")
        String password,

        @Size(max = 80, message = "State name must not exceed 80 characters")
        String state,

        @Size(max = 80, message = "Occupation must not exceed 80 characters")
        String occupation,

        @Pattern(regexp = "^(en|hi)$", message = "Preferred language must be 'en' or 'hi'")
        String preferredLanguage
) {}
