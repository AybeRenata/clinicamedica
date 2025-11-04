import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Registroadministrador } from './registroadministrador';

describe('Registroadministrador', () => {
  let component: Registroadministrador;
  let fixture: ComponentFixture<Registroadministrador>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Registroadministrador]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Registroadministrador);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
