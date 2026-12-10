import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthServices } from './services/AuthServices';

export const authGuard: CanActivateFn = () => {
  const authServices = inject(AuthServices);
  const router = inject(Router);

  if (authServices.IsLoggedIn()) {
    return true;
  }

  return router.createUrlTree(['/login']);
};
