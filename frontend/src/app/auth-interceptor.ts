import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('id_token');

  // --- NOS MOUCHARDS ---
  console.log('🌐 Intercepteur - URL appelée :', req.url);
  console.log('🎟️ Intercepteur - Token trouvé :', token ? 'Oui (caché pour sécu)' : 'NON ! Null ou undefined');
  // ---------------------

  if (token) {
    const clonedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}` // Attention, il y a bien un espace après Bearer !
      }
    });
    console.log('✅ Intercepteur - Token attaché à la requête !');
    return next(clonedReq);
  }

  return next(req);
};
