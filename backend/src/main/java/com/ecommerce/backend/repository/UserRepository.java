package com.ecommerce.backend.repository;

import com.ecommerce.backend.model.Role;
import com.ecommerce.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    // Cette méthode magique va chercher dans les deux colonnes !
    Optional<User> findByEmailOrUsername(String email, String username);
    List<User> findByRole(Role role);
    long countByRole(Role role);
}
