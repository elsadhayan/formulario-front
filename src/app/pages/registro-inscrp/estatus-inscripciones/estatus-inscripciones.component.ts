import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  standalone: true,
  selector: 'app-estatus-inscripciones',
  imports: [MatIconModule, MatButtonModule],
  templateUrl: './estatus-inscripciones.component.html',
  styleUrl: './estatus-inscripciones.component.css'
})
export class EstatusInscripcionesComponent {

  constructor(private router: Router) {}

  salir() {
    this.router.navigate(['/inicio']);
  }
}
