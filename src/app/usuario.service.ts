import { inject, Injectable } from '@angular/core';
import { Auth, onAuthStateChanged } from '@angular/fire/auth';
import { doc, Firestore, getDoc } from '@angular/fire/firestore';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
  auth = inject(Auth);
  firestore = inject(Firestore);
  router = inject(Router);

  isAdminSubject = new BehaviorSubject<boolean>(false);
  isAdmin$: Observable<boolean> = this.isAdminSubject.asObservable();

  constructor() {
    this.checkAdmin();
  }

  checkAdmin() {
    onAuthStateChanged(this.auth, async (user) => {
      if (user) {
        const userDocRef = doc(this.firestore, 'usuarios', user.uid);

        const userDocSnap = await getDoc(userDocRef);

        if (userDocSnap.exists()) {
          const profile = userDocSnap.data() as { rol: string };
          const isAdministrator = profile.rol === 'administrador';

          this.isAdminSubject.next(isAdministrator);
        } else {
          this.isAdminSubject.next(false);
        }
      } else {
        this.isAdminSubject.next(false);
      }
    });
  }

  logout() {
    this.auth.signOut();
    this.router.navigate(['/login']);
  }
}
