import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { loginService } from './login.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  serviciologin = inject(loginService);

  loginusuario() {
    this.serviciologin.loginusuario(this.formulariologin.value);
  }

  loginpaciente() {
    this.serviciologin.loginusuario({
      email: 'mailprueba@gmail.com',
      contraseña: 'abc12345',
    });
  }

  loginespecialista() {
    this.serviciologin.loginusuario({
      email: 'mailprueba2@gmail.com',
      contraseña: 'abc12345',
    });
  }

  loginadmin() {
    this.serviciologin.loginusuario({
      email: 'mailprueba3@gmail.com',
      contraseña: 'abc12345',
    });
  }
  formulariologin = new FormGroup({
    contraseña: new FormControl('', [
      Validators.required,
      Validators.minLength(4),
      Validators.maxLength(8),
    ]),
    email: new FormControl('', [Validators.required, Validators.email]),
  });
}
