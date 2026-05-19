package com.ecommerce.backend.controller;

import com.ecommerce.backend.dto.AuthenticationRequest;
import com.ecommerce.backend.dto.AuthenticationResponse;
import com.ecommerce.backend.dto.RegisterRequest;
import com.ecommerce.backend.security.AuthenticationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationService service;

    @PostMapping("/register")
    public ResponseEntity<AuthenticationResponse> register(@RequestBody RegisterRequest request) {
        return ResponseEntity.ok(service.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthenticationResponse> authenticate(
            @RequestBody AuthenticationRequest request // <-- C'est ici qu'on utilise la nouvelle classe !
    ) {
        return ResponseEntity.ok(service.authenticate(request));
    }
}