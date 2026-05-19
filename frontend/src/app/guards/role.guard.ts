import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const roleGuard: (requiredRoles: string[]) => CanActivateFn = (requiredRoles: string[]) => {
  return (_route, _state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    const token = localStorage.getItem('id_token');

    if (!token) {
      router.navigate(['/login']);
      return false;
    }

    try {
      const decodedToken = authService.decodeToken(token);
      let userRole = decodedToken?.role?.name || decodedToken?.role;

      if (!userRole) {
        console.error('Role non trouvé dans le token');
        router.navigate(['/dashboard']);
        return false;
      }

      // Supprimer le préfixe 'ROLE_' si présent pour la comparaison
      if (typeof userRole === 'string' && userRole.startsWith('ROLE_')) {
        userRole = userRole.substring(5);
      }

      if (requiredRoles.includes(userRole)) {
        return true;
      }

      console.warn(`Accès refusé: Rôle requis: ${requiredRoles.join(', ')}, rôle actuel: ${userRole}`);
      router.navigate(['/dashboard']);
      return false;
    } catch (error) {
      console.error('Erreur lors du décodage du token:', error);
      router.navigate(['/login']);
      return false;
    }
  };
};

