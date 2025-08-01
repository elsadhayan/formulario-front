import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  standalone:true,
  selector: 'app-estatus-reinscripciones',
  imports: [MatButtonModule,MatIconModule],
  templateUrl: './estatus-reinscripciones.component.html',
  styleUrl: './estatus-reinscripciones.component.css'
})
export class EstatusReinscripcionesComponent {
constructor(private router: Router) {}

  salir() {
    this.router.navigate(['/inicio']);
  }
}
