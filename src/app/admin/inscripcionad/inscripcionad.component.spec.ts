import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InscripcionadComponent } from './inscripcionad.component';

describe('InscripcionadComponent', () => {
  let component: InscripcionadComponent;
  let fixture: ComponentFixture<InscripcionadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InscripcionadComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InscripcionadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
