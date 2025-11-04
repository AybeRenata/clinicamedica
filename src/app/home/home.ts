import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { UsuarioService } from '../usuario.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  usuarioService = inject(UsuarioService);
  isAdmin$: Observable<boolean> = this.usuarioService.isAdmin$;

  logout() {
    this.usuarioService.logout();
  }
}
