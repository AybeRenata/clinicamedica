import { inject, Injectable } from '@angular/core';
import { collection, collectionData, doc, Firestore, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class usuarioservice {
  fire = inject(Firestore);

  traerusuarios(): Observable<any[]> {
    const itemsCollection = collection(this.fire, 'usuarios');

    return collectionData(itemsCollection, { idField: 'id' });
  }

  desactivarEspecialista(id: string) {
    const ref = doc(this.fire, 'usuarios', id);
    updateDoc(ref, { activo: false });
  }
  activarEspecialista(id: string) {
    const ref = doc(this.fire, 'usuarios', id);
    updateDoc(ref, { activo: true });
  }
}
