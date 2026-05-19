package com.ecommerce.backend.security;

import com.ecommerce.backend.dto.AuthenticationRequest; // <-- NOUVEL IMPORT
import com.ecommerce.backend.dto.AuthenticationResponse;
import com.ecommerce.backend.dto.RegisterRequest;
import com.ecommerce.backend.model.User;
import com.ecommerce.backend.repository.RoleRepository;
import com.ecommerce.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.security.core.AuthenticationException;

@Service
@RequiredArgsConstructor
public class AuthenticationService {
    private final UserRepository repository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    // 1. Méthode pour l'inscription (Register)
    public AuthenticationResponse register(RegisterRequest request) {
        var role = roleRepository.findByName(request.getRole() != null ? request.getRole() : "USER")
                .orElseThrow(() -> new RuntimeException("Role non trouvé"));

        var user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .username(request.getUsername())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(role)
                .build();
        repository.save(user);
        var jwtToken = jwtService.generateToken(user);
        return AuthenticationResponse.builder()
                .token(jwtToken)
                .build();
    }

    // 2. Méthode pour la connexion (Login) - CORRIGÉE
    public AuthenticationResponse authenticate(AuthenticationRequest request) {
        System.out.println("➡️ Tentative de connexion reçue pour : " + request.getEmail());

        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.getEmail(),
                            request.getPassword()
                    )
            );
            System.out.println("✅ Mot de passe vérifié avec succès par BCrypt !");
        } catch (AuthenticationException e) {
            // C'EST ICI QU'ON VA AVOIR NOTRE RÉPONSE !
            System.err.println("❌ SPRING SECURITY REFUSE L'ACCÈS : " + e.getMessage());
            throw e;
        }

        var user = repository.findByEmailOrUsername(request.getEmail(), request.getEmail())
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé dans la base"));

        var jwtToken = jwtService.generateToken(user);
        System.out.println("🎟️ Token généré avec succès !");

        return AuthenticationResponse.builder()
                .token(jwtToken)
                .build();
    }
}