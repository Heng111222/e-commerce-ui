import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';

export const guestGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService); // inject AuthService
  const router = inject(Router);    // inject Router

  // ប្រសិនមិន login ទៅទំព័រ login/register
  if (!auth.isLoggedIn()) {
    return true; // guest can access
  }

  // ប្រសិន login ស្រាប់ → redirect ទៅ content page
  router.navigate(['/content_1']);
  return false; // block route
};
