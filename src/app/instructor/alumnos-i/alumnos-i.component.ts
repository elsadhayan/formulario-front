import { Component,OnInit } from '@angular/core';
import { InstructorServicesService } from '../../services/instructor-services.service';
import { CommonModule } from '@angular/common';
import { AsistenciaService } from '../../services/asistencia.service';




@Component({
  selector: 'app-alumnos-i',
  imports: [CommonModule],
  templateUrl: './alumnos-i.component.html',
  styleUrl: './alumnos-i.component.css'
})
export class AlumnosIComponent implements OnInit {
  alumnos: any[] = [];
  loading = true;
  error = '';

  constructor(private asistenciaService: AsistenciaService) {}

  ngOnInit(): void {
    this.cargarAlumnos();
  }

  cargarAlumnos() {
    const usuarioId = localStorage.getItem('usuario_id');

    if (!usuarioId) {
      this.error = 'No se encontró información de usuario';
      this.loading = false;
      return;
    }

    // ✅ Usar el método que ya existe y funciona
    this.asistenciaService.obtenerAlumnosPorInstructor(+usuarioId).subscribe({
      next: (alumnos) => {
        console.log('✅ Alumnos cargados:', alumnos);
        this.alumnos = alumnos || [];
        this.loading = false;
      },
      error: (err) => {
        console.error('❌ Error:', err);
        this.error = 'Error al cargar los alumnos';
        this.alumnos = [];
        this.loading = false;
      }
    });
  }
}




