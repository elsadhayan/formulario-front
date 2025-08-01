import { Component, OnInit } from '@angular/core';
import { InscripcionComponent } from '../../../inscripcion/inscripcion.component';
import { Router } from '@angular/router';
@Component({
  standalone:true,
  selector: 'app-reinscripciones',
  imports: [InscripcionComponent],
  templateUrl: './reinscripciones.component.html',
  styleUrl: './reinscripciones.component.css'
})
export class ReinscripcionesComponent implements OnInit {
  constructor(private router: Router) {}

  ngOnInit(): void {
    const usuario = localStorage.getItem('usuario');
    if (!usuario) {
      alert('Debes iniciar sesión para acceder a esta página.');
      this.router.navigate(['/login']);
    }
  }

}
