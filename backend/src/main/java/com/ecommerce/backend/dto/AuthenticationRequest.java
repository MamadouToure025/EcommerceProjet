package com.ecommerce.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AuthenticationRequest {

    // On utilise "email" pour correspondre EXACTEMENT à ce qu'envoie ton Angular !
    private String email;
    private String password;
}