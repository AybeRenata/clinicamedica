import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { Auth, onAuthStateChanged } from '@angular/fire/auth';
import { doc, Firestore, getDoc } from '@angular/fire/firestore';

export const validarAdmin: CanActivateFn = () => {
  const auth = inject(Auth);
  const router = inject(Router);
  const firestore = inject(Firestore);

  return new Promise<boolean | UrlTree>((resolve) => {
    onAuthStateChanged(auth, async (user) => {
      if (!user) {
        return;
      }

      try {
        const userDocRef = doc(firestore, 'usuarios', user.uid);
        const userDocSnap = await getDoc(userDocRef);
        const profile = userDocSnap.data() as any;

        if (profile.rol === 'administrador') {
          resolve(true);
        } else {
          resolve(router.parseUrl('/'));
        }
      } catch (error) {
        console.error('Error al consultar Firestore:', error);
        resolve(router.parseUrl('/error'));
      }
    });
  });
};
