package com.ecommerce.backend.security; // Ajuste le package si tu le mets ailleurs

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeIn;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import org.springframework.context.annotation.Configuration;

@Configuration
@OpenAPIDefinition(
        info = @Info(
                title = "API Miino E-commerce",
                version = "1.0",
                description = "Documentation interactive de l'API Backend Miino"
        ),
        security = {
                @SecurityRequirement(name = "bearerAuth") // Applique la sécurité à toutes les routes par défaut
        }
)
@SecurityScheme(
        name = "bearerAuth",
        description = "Collez votre token JWT ici (sans le mot 'Bearer ', Swagger l'ajoute tout seul !)",
        scheme = "bearer",
        type = SecuritySchemeType.HTTP,
        bearerFormat = "JWT",
        in = SecuritySchemeIn.HEADER
)
public class OpenApiConfig {
}