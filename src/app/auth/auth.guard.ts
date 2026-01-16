import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isLoggedIn()) {
    // ប្រសិន user បាន login → អនុញ្ញាតចូល page
    return true;
  }

  // ប្រសិនមិន login → redirect ទៅ login page
  router.navigate(['/login']);
  return false;
};
