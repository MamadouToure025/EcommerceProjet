package com.ecommerce.backend;

import com.ecommerce.backend.security.AuthenticationService;
// Ajout des deux imports manquants (vérifie que les dossiers 'dto' et 'model' correspondent bien à ton projet)
import com.ecommerce.backend.dto.RegisterRequest;
import com.ecommerce.backend.model.Role;
import com.ecommerce.backend.dto.AuthenticationRequest;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class BackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(BackendApplication.class, args);
	}

	@Bean
	public CommandLineRunner commandLineRunner(AuthenticationService service) {
		return args -> {
			try {
				var admin = RegisterRequest.builder()
						.username("admin_miino_pro") // <-- NOUVEAU PSEUDO
						.email("hello@miino.com")    // <-- NOUVEL EMAIL TOTALEMENT VIERGE
						.password("azerty123")       // Mot de passe
						.role("SUPER_ADMIN")
						.build();
				System.out.println("Admin créé avec succès ! Token: " + service.register(admin).getToken());
			} catch (Exception e) {
				System.out.println("L'utilisateur existe déjà.");
			}
		};
	}
}