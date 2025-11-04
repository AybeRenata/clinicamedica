import { Component, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-form-imagen',
  imports: [ReactiveFormsModule],
  templateUrl: './form-imagen.html',
  standalone: true,
})
export class FormImagen {
  @Output() imagenSeleccionada = new EventEmitter<File | null>();

  imageForm: FormGroup;
  previewUrl: string | ArrayBuffer | null = null;

  constructor(private fb: FormBuilder) {
    this.imageForm = this.fb.group({
      image: [null, Validators.required],
    });
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.imageForm.patchValue({ image: file });
      this.imageForm.get('image')?.updateValueAndValidity();

      this.imagenSeleccionada.emit(file);

      const reader = new FileReader();
      reader.onload = () => (this.previewUrl = reader.result);
      reader.readAsDataURL(file);
    } else {
      this.imagenSeleccionada.emit(null);
      this.previewUrl = null;
    }
  }
}
