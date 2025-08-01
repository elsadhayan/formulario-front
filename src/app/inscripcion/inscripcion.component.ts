import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { InscripcionService } from '../services/inscripcion.service';
import { Router,ActivatedRoute } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-inscripcion',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
  ],
  templateUrl: './inscripcion.component.html',
  styleUrl: './inscripcion.component.css'
})
export class InscripcionComponent {
  inscripcionForm: FormGroup;

  edad: number[] = Array.from({ length: 100 }, (_, i) => i + 1);
  tipo_sangre: string[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  alergia: string[] = ['Si', 'No'];
  tratamiento_medico: string[] = ['Si', 'No'];
  enfermedades: string[] = ['Si', 'No'];
  estudios: string[] = ['Si', 'No'];
  talleres = [
    { id: 1, nombre: 'Taller de Guitarra' },
    { id: 2, nombre: 'Taller de dibujo infantil' },
    { id: 3, nombre: 'Taller de musica y solfeo' },
    { id: 4, nombre: 'Taller de fotografia' },
    { id: 5, nombre: 'Taller de danza folclorica' },
    { id: 6, nombre: 'Taller de ballet clasico' },
    { id: 7, nombre: 'Taller de decoracion en ceramica' },
    { id: 8, nombre: 'Taller de marimba' },
    { id: 9, nombre: 'Taller de dibujo y pintura' }
  ];
  escuelas: string[] = [
    'Primaria Vicente Guerrero',
    'Primaria Leonceo Gonzales',
    'Primaria La Luz',
    'Primaria Sor Juana',
    'Secundaria Tecnica 25',
    'Cecyte plantel 25',
    'Universidad UTVCO'
  ];
  estados: string[] = ['Activo', 'No activo'];

  constructor(private fb: FormBuilder, private inscripcionService: InscripcionService, private router:Router,private route:ActivatedRoute) {
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    const usuarioId = usuario.id || null;

    this.inscripcionForm = this.fb.group({
      // Datos personales
      taller_id:[''],
      apellido_paterno: [''],
      apellido_materno: [''],
      nombres: [''],
      fecha_nacimiento: [''],
      edad: [''],
      sexo: [''],
      numero_telefono: [''],
      numero_casa: [''],
      taller_cultural: [''],
      usuario_id: [usuarioId],


      // Datos médicos
      alergia: [''],
      alergia_descripcion: [''],
      tipo_sangre: [''],
      tratamiento_medico: [''],
      tratamiento_descripcion: [''],
      enfermedad_cronica: [''],
      enfermedad_descripcion: [''],
      tutor_emergencia: [''],
      telefono_emergencia: [''],

      // Datos académicos
      estudio_alumno: [''],
      grado_estudio: [''],
      institucion_educativa: [''],
      escuela_nueva: [''],
      estado: [''],

      // Tutor
      apellido_paterno_tutor: [''],
      apellido_materno_tutor: [''],
      nombres_tutor: [''],
      numero_telefonico: [''],
      correo: [''],
      domicilio: ['']
    });
  }


  onSubmit() {
    if (this.inscripcionForm.invalid) {
      alert('Formulario inválido, por favor verifica los campos');
      return;
    }

    const datos = { ...this.inscripcionForm.value };
    delete datos.id;

if (datos.fecha_nacimiento) {
  const fecha = new Date(datos.fecha_nacimiento);
  datos.fecha_nacimiento = fecha.toISOString().split('T')[0];
}
console.log('🎯 Fecha corregida:', datos.fecha_nacimiento);



    for (const key in datos) {
  if (datos[key] === '' || datos[key] === null) {
    delete datos[key];
  }
}

    console.log('📦 Datos enviados:', this.inscripcionForm.value);


    this.inscripcionService.registrarInscripcion(datos).subscribe({
      next: (res) => {
        alert('✅ Inscripción registrada con éxito');
        this.inscripcionForm.reset();
        const currentUrl = this.router.url;

    if (currentUrl.includes('inscripciones')) {
      this.router.navigate(['/registro/estatus-inscripciones']);
    } else if (currentUrl.includes('reinscripciones')) {
      this.router.navigate(['/registro/estatus-reinscripciones']);
    } else {
      console.warn('⚠️ Ruta desconocida, no se puede redirigir');
    }

      },

      error: (err) => {
        console.error('Error al registrar inscripción:', err);
        alert('❌ Ocurrió un error al registrar la inscripción');
      }
    });


  }
}
