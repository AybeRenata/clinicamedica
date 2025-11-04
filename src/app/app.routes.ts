import { Routes } from '@angular/router';
import { Registro } from './registro/registro';
import { Login } from './login/login';
import { validarlogin } from './validarlogin';
import { Home } from './home/home';
import { validarhome } from './validarhome';
import { Usuarios } from './usuarios/usuarios';
import { validarAdmin } from './validarAdmin';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    canActivate: [validarhome],
  },
  {
    path: 'registro',
    component: Registro,
    canActivate: [validarlogin],
  },
  {
    path: 'login',
    component: Login,
    canActivate: [validarlogin],
  },
  {
    path: 'usuarios',
    component: Usuarios,
    canActivate: [validarhome, validarAdmin],
  },
];
