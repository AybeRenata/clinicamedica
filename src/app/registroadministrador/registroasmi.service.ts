import { inject, Injectable } from '@angular/core';
import { Auth } from '@angular/fire/auth';
import { doc, Firestore, setDoc } from '@angular/fire/firestore';
import { getDownloadURL, ref, Storage, uploadBytes } from '@angular/fire/storage';
import { Router } from '@angular/router';
import { createUserWithEmailAndPassword } from '@firebase/auth';

@Injectable({
  providedIn: 'root',
})
export class registroadministrador {
  storage = inject(Storage);
  auth = inject(Auth);
  fire = inject(Firestore);
  router = inject(Router);

  async crearadministrador(datosadministrador: any) {
    const userCredential = await createUserWithEmailAndPassword(
      this.auth,
      datosadministrador.email,
      datosadministrador.contraseña
    );
    await setDoc(doc(this.fire, 'usuarios/' + userCredential.user.uid), datosadministrador);
  }
  async uploadImage(file: File): Promise<string> {
    const filePath = `administradores/${Date.now()}_${file.name}`;
    const fileRef = ref(this.storage, filePath);

    const uploadTask = await uploadBytes(fileRef, file);

    const downloadURL = await getDownloadURL(uploadTask.ref);

    return downloadURL;
  }
}
