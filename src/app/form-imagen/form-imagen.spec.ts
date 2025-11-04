import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormImagen } from './form-imagen';

describe('FormImagen', () => {
  let component: FormImagen;
  let fixture: ComponentFixture<FormImagen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormImagen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormImagen);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
