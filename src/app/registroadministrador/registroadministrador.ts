import { Component, inject, Input } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { registroadministrador } from './registroasmi.service';
import { FormImagen } from '../form-imagen/form-imagen';

@Component({
  selector: 'app-registroadministrador',
  imports: [ReactiveFormsModule, FormImagen],
  templateUrl: './registroadministrador.html',
  styleUrl: './registroadministrador.css',
})
export class Registroadministrador {
  formularioadministrador = new FormGroup<{
    nombre: FormControl<string | null>;
    apellido: FormControl<string | null>;
    email: FormControl<string | null>;
    edad: FormControl<number | null>;
    dni: FormControl<number | null>;
    especialidad: FormControl<string | null>;
    obraSocial: FormControl<string | null>;
    contraseña: FormControl<string | null>;
    rol: FormControl<string | null>;
    activo: FormControl<boolean | null>;
    imagen: FormControl<File | null>;
  }>({
    nombre: new FormControl('', [Validators.required, Validators.maxLength(10)]),
    apellido: new FormControl('', [Validators.required, Validators.maxLength(10)]),
    edad: new FormControl(null, [Validators.required, Validators.max(105)]),
    dni: new FormControl(null, [Validators.required, Validators.maxLength(8)]),
    especialidad: new FormControl('', [Validators.required, Validators.maxLength(15)]),
    obraSocial: new FormControl('', [Validators.required, Validators.maxLength(15)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    contraseña: new FormControl('', [
      Validators.required,
      Validators.minLength(4),
      Validators.maxLength(8),
    ]),
    rol: new FormControl('administrador'),
    activo: new FormControl(true),
    imagen: new FormControl(null, Validators.required),
  });
  servicioadministrador = inject(registroadministrador);
  imagenURL: string = '';
  @Input() submit!: () => void;

  async registraradministrador() {
    const imagenFile = this.formularioadministrador.get('imagen')?.value;
    if (!imagenFile) return;

    this.imagenURL = await this.servicioadministrador.uploadImage(imagenFile);
    const { imagen, ...datosAdministrador } = this.formularioadministrador.value;

    const datosFinales = {
      ...datosAdministrador,
      imagen: this.imagenURL,
    };
    this.servicioadministrador.crearadministrador(datosFinales);
    this.submit();
  }

  manejarImagen(file: File | null) {
    this.formularioadministrador.get('imagen')?.setValue(file);
  }
}
