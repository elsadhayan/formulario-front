import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlumnosIComponent } from './alumnos-i.component';

describe('AlumnosIComponent', () => {
  let component: AlumnosIComponent;
  let fixture: ComponentFixture<AlumnosIComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlumnosIComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlumnosIComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
