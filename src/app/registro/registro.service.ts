import { inject, Injectable } from '@angular/core';
import { Auth } from '@angular/fire/auth';
import { doc, Firestore, setDoc } from '@angular/fire/firestore';
import { getDownloadURL, ref, Storage, uploadBytes } from '@angular/fire/storage';
import { Router } from '@angular/router';
import { createUserWithEmailAndPassword } from '@firebase/auth';

@Injectable({
  providedIn: 'root',
})
export class registroService {
  storage = inject(Storage);

  auth = inject(Auth);
  fire = inject(Firestore);
  router = inject(Router);

  async crearespecialista(datosespecialista: any) {
    const userCredential = await createUserWithEmailAndPassword(
      this.auth,
      datosespecialista.email,
      datosespecialista.contraseña
    );
    await setDoc(doc(this.fire, 'usuarios/' + userCredential.user.uid), datosespecialista);
    await this.router.navigate(['/']);
  }

  async crearpaciente(datospaciente: any) {
    const userCredential = await createUserWithEmailAndPassword(
      this.auth,
      datospaciente.email,
      datospaciente.contraseña
    );
    await setDoc(doc(this.fire, 'usuarios/' + userCredential.user.uid), datospaciente);
    await this.router.navigate(['/']);
  }

  async uploadImage(file: File): Promise<string> {
    const filePath = `especialistas/${Date.now()}_${file.name}`;
    const fileRef = ref(this.storage, filePath);

    const uploadTask = await uploadBytes(fileRef, file);

    const downloadURL = await getDownloadURL(uploadTask.ref);

    return downloadURL;
  }
}
