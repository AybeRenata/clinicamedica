import { inject, Injectable } from '@angular/core';
import { Auth } from '@angular/fire/auth';
import { Firestore } from '@angular/fire/firestore';
import { Router } from '@angular/router';
import { signInWithEmailAndPassword } from '@firebase/auth';

@Injectable({
  providedIn: 'root',
})
export class loginService {
  auth = inject(Auth);
  fire = inject(Firestore);
  router = inject(Router);

  async loginusuario(datoslogin: any) {
    const userCredential = await signInWithEmailAndPassword(
      this.auth,
      datoslogin.email,
      datoslogin.contraseña
    );
    await this.router.navigate(['/']);
    return userCredential;
  }
}
