import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { registroService } from './registro.service';
import { FormImagen } from '../form-imagen/form-imagen';

@Component({
  selector: 'app-registro',
  imports: [ReactiveFormsModule, FormImagen],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
  formulariopaciente = new FormGroup<{
    nombre: FormControl<string | null>;
    apellido: FormControl<string | null>;
    email: FormControl<string | null>;
    edad: FormControl<number | null>;
    dni: FormControl<number | null>;
    contraseña: FormControl<string | null>;
    rol: FormControl<string | null>;
    obrasocial: FormControl<string | null>;
    activo: FormControl<boolean | null>;
    imagen1: FormControl<File | null>;
    imagen2: FormControl<File | null>;
  }>({
    nombre: new FormControl('', [Validators.required, Validators.maxLength(10)]),
    apellido: new FormControl('', [Validators.required, Validators.maxLength(10)]),
    obrasocial: new FormControl('', [Validators.required, Validators.maxLength(10)]),
    edad: new FormControl(null, [Validators.required, Validators.max(105)]),
    dni: new FormControl(null, [Validators.required, Validators.maxLength(8)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    contraseña: new FormControl('', [
      Validators.required,
      Validators.minLength(4),
      Validators.maxLength(8),
    ]),
    rol: new FormControl('paciente'),
    activo: new FormControl(true),
    imagen1: new FormControl(null, Validators.required),
    imagen2: new FormControl(null, Validators.required),
  });
  serviocioderegistro = inject(registroService);
  imagenURLespecialista: string = '';
  imagenURLpaciente1: string = '';
  imagenURLpaciente2: string = '';

  async registrodeespecialista() {
    const imagenFile = this.formularioespecialista.get('imagen')?.value;
    if (!imagenFile) return;

    this.imagenURLespecialista = await this.serviocioderegistro.uploadImage(imagenFile);
    const { imagen, ...datos } = this.formularioespecialista.value;

    const datosFinales = {
      ...datos,
      imagen: this.imagenURLespecialista,
    };

    this.serviocioderegistro.crearespecialista(datosFinales);
  }

  soyespecialista: boolean = false;
  soypaciente: boolean = false;

  mostrarFormularioEspecialista() {
    this.soyespecialista = !this.soyespecialista;
  }

  mostrarFormularioPaciente() {
    this.soypaciente = !this.soypaciente;
  }
  async registrodepaciente() {
    const imagenFile = this.formulariopaciente.get('imagen1')?.value;
    const imagenFile2 = this.formulariopaciente.get('imagen2')?.value;
    if (!imagenFile || !imagenFile2) return;

    this.imagenURLpaciente1 = await this.serviocioderegistro.uploadImage(imagenFile);
    this.imagenURLpaciente2 = await this.serviocioderegistro.uploadImage(imagenFile2);

    const { imagen1, imagen2, ...datos } = this.formulariopaciente.value;

    const datosFinales = {
      ...datos,
      imagen1: this.imagenURLpaciente1,
      imagen2: this.imagenURLpaciente2,
    };

    this.serviocioderegistro.crearpaciente(datosFinales);
  }

  manejarImagenPaciente1(file: File | null) {
    this.formulariopaciente.get('imagen1')?.setValue(file);
  }

  manejarImagenPaciente2(file: File | null) {
    this.formulariopaciente.get('imagen2')?.setValue(file);
  }

  formularioespecialista = new FormGroup<{
    nombre: FormControl<string | null>;
    apellido: FormControl<string | null>;
    email: FormControl<string | null>;
    edad: FormControl<number | null>;
    dni: FormControl<number | null>;
    especialidad: FormControl<string | null>;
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
    email: new FormControl('', [Validators.required, Validators.email]),
    contraseña: new FormControl('', [
      Validators.required,
      Validators.minLength(4),
      Validators.maxLength(8),
    ]),
    rol: new FormControl('especialista'),
    activo: new FormControl(true),
    imagen: new FormControl(null, Validators.required),
  });

  manejarImagenEspecialista(file: File | null) {
    this.formularioespecialista.get('imagen')?.setValue(file);
  }
}
