import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { Auth, onAuthStateChanged } from '@angular/fire/auth';

export const validarhome: CanActivateFn = () => {
  const auth = inject(Auth);
  const router = inject(Router);

  return new Promise<boolean | UrlTree>((resolve) => {
    onAuthStateChanged(auth, (user) => {
      if (!user) {
        resolve(router.parseUrl('/login'));
      } else {
        resolve(true);
      }
    });
  });
};
