package com.ecommerce.backend.controller;

import com.ecommerce.backend.model.Role;
import com.ecommerce.backend.model.User;
import com.ecommerce.backend.repository.RoleRepository;
import com.ecommerce.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getAllUsers() {
        System.out.println("👥 UserController: Tentative de récupération de tous les utilisateurs...");
        List<Map<String, Object>> users = userRepository.findAll().stream()
                .map(user -> {
                    Map<String, Object> map = new java.util.HashMap<>();
                    map.put("id", user.getId());
                    map.put("username", user.getUsername());
                    map.put("email", user.getEmail());
                    map.put("firstName", user.getFirstName() != null ? user.getFirstName() : "");
                    map.put("lastName", user.getLastName() != null ? user.getLastName() : "");
                    map.put("phone", user.getPhone() != null ? user.getPhone() : "");
                    map.put("role", user.getRole());
                    map.put("status", user.getStatus());
                    map.put("createdAt", user.getCreatedAt());
                    map.put("lastLogin", user.getLastLogin());
                    return map;
                })
                .collect(Collectors.toList());
        return ResponseEntity.ok(users);
    }

    @PostMapping
    public ResponseEntity<User> createUser(@RequestBody User user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return ResponseEntity.ok(userRepository.save(user));
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(Authentication authentication) {
        String email = authentication.getName();
        User user = userRepository.findByEmailOrUsername(email, email)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));
        return ResponseEntity.ok(Map.of(
                "username", user.getUsername(),
                "email", user.getEmail(),
                "role", user.getRole()
        ));
    }

    @PutMapping("/{id}")
    public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody Map<String, Object> updates, Authentication authentication) {
        System.out.println("📝 UserController: Mise à jour de l'utilisateur ID: " + id);
        
        User currentUser = (User) authentication.getPrincipal();
        String currentRoleName = currentUser.getRole().getName();

        User targetUser = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));
        
        String targetRoleName = targetUser.getRole().getName();

        // RÈGLE : Si la cible est un ADMIN ou SUPER_ADMIN, seul un SUPER_ADMIN peut modifier, 
        // et il ne peut changer QUE le rôle et le statut (protection des coordonnées).
        if (targetRoleName.equals("ADMIN") || targetRoleName.equals("SUPER_ADMIN")) {
            if (!currentRoleName.equals("SUPER_ADMIN")) {
                return ResponseEntity.status(403).build();
            }
            System.out.println("🛡️ Protection identity : Seuls rôle et statut seront mis à jour.");
            // On ignore les autres champs
        } else {
            // Pour les utilisateurs normaux, on autorise tout
            if (updates.containsKey("firstName")) targetUser.setFirstName((String) updates.get("firstName"));
            if (updates.containsKey("lastName")) targetUser.setLastName((String) updates.get("lastName"));
            if (updates.containsKey("email")) targetUser.setEmail((String) updates.get("email"));
            if (updates.containsKey("phone")) targetUser.setPhone((String) updates.get("phone"));
        }

        // Rôle et Statut sont toujours modifiables par le Super Admin (ou Admin si cible=User)
        if (updates.containsKey("status")) targetUser.setStatus((String) updates.get("status"));
        
        if (updates.containsKey("roleId")) {
            Long roleId = Long.valueOf(updates.get("roleId").toString());
            Role role = roleRepository.findById(roleId)
                    .orElseThrow(() -> new RuntimeException("Rôle introuvable"));
            targetUser.setRole(role);
        }

        return ResponseEntity.ok(userRepository.save(targetUser));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id, Authentication authentication) {
        User currentUser = (User) authentication.getPrincipal();
        String currentRoleName = currentUser.getRole().getName();
        
        System.out.println("🗑️ UserController: Suppression demandée par " + currentUser.getEmail() + " (" + currentRoleName + ")");
        System.out.println("🎯 ID Cible : " + id);

        try {
            User targetUser = userRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));
            
            String targetRoleName = targetUser.getRole().getName();
            System.out.println("👤 ROLE ACTUEL : " + currentRoleName + " | 🎯 CIBLE ROLE : " + targetRoleName);

            // Ne pas se supprimer soi-même
            if (currentUser.getId().equals(targetUser.getId())) {
                return ResponseEntity.badRequest().body("Vous ne pouvez pas supprimer votre propre compte.");
            }

            // RÈGLE 1 : Un Admin ne peut supprimer que des USER (clients)
            if (currentRoleName.equals("ADMIN") && !targetRoleName.equals("USER")) {
                return ResponseEntity.status(403).body("Un Administrateur ne peut supprimer que des clients.");
            }

            // RÈGLE 2 : Un Super Admin peut supprimer Admin et User, mais pas d'autres Super Admins
            if (currentRoleName.equals("SUPER_ADMIN") && targetRoleName.equals("SUPER_ADMIN")) {
                return ResponseEntity.status(403).body("Un Super Admin ne peut pas supprimer un autre Super Admin.");
            }
            
            userRepository.delete(targetUser);
            System.out.println("✅ Utilisateur supprimé avec succès.");
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            System.err.println("❌ Erreur lors de la suppression : " + e.getMessage());
            if (e.getMessage().contains("constraint") || e.getMessage().contains("foreign key")) {
                return ResponseEntity.badRequest().body("Impossible de supprimer cet utilisateur (données liées comme des commandes).");
            }
            return ResponseEntity.status(500).body("Erreur serveur lors de la suppression.");
        }
    }
}
