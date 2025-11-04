import { Component, inject } from '@angular/core';
import { usuarioservice } from './usuarios.service';
import { Registroadministrador } from '../registroadministrador/registroadministrador';

@Component({
  selector: 'app-usuarios',
  imports: [Registroadministrador],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css',
})
export class Usuarios {
  usuariosService = inject(usuarioservice);
  usuarios: any[] = [];
  isOpen = false;
  open() {
    this.isOpen = true;
  }
  close() {
    this.isOpen = false;
  }

  constructor() {
    this.usuariosService.traerusuarios().subscribe((data) => {
      this.usuarios = data;
    });
  }

  desactivarEspecialista(id: string) {
    this.usuariosService.desactivarEspecialista(id);
  }

  activarEspecialista(id: string) {
    this.usuariosService.activarEspecialista(id);
  }
}
