import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  // On regarde si l'utilisateur a son ticket VIP (le token) dans ses poches
  // Remarque: adapte 'id_token' si tu as appelé ton token autrement lors de la sauvegarde !
  const token = localStorage.getItem('id_token');

  if (token) {
    // S'il a le token, on le laisse passer
    return true;
  } else {
    // S'il n'a pas de token, le vigile le renvoie poliment à la page de connexion
    router.navigate(['/login']);
    return false;
  }
};
