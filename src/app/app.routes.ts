import { Routes } from '@angular/router';
import { PublicLayoutComponent } from './layout/public-layout/public-layout.component';
import { AdminLayoutComponent } from './layout/admin-layout/admin-layout.component';
import { adminGuard } from './auth/admin.guard';

// Componentes Públicos
import { HomeComponent } from './pages/home/home.component';
import { InfoEmpresaComponent } from './page/info-empresa/info-empresa.component';
import { CrearcuentaComponent } from './page/crearcuenta/crearcuenta.component';
import { InicioSesionComponent } from './page/inicio-sesion/inicio-sesion.component';
import { PingLaravelComponent } from './pages/ping-laravel/ping-laravel/ping-laravel.component';


import { GestionarTalleresComponent } from './admin/gestionar-talleres/gestionar-talleres.component';
import { DirectorLayoutComponent } from './layout/director-layout/director-layout.component';
import { directorGuard } from './auth/director.guard';
import { InstructorLayoutComponent } from './layout/instructor-layout/instructor-layout.component';
import { instructorGuard } from './auth/instructor.guard';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: HomeComponent },
      { path: 'nosotros', component: InfoEmpresaComponent },
      { path: 'registro', component: CrearcuentaComponent },
      { path: 'login', component: InicioSesionComponent },
      { path: 'ping-laravel', component: PingLaravelComponent },

      // Talleres públicos
      { path: 'talleres/guitarra', loadComponent: () => import('./pages/talleres/guitarra/guitarra.component').then(m => m.GuitarraComponent) },
      { path: 'talleres/ballet-clasico', loadComponent: () => import('./pages/talleres/ballet-clasico/ballet-clasico.component').then(m => m.BalletClasicoComponent) },
      { path: 'talleres/decoracionceramica', loadComponent: () => import('./pages/talleres/ceramica-deco/ceramica-deco.component').then(m => m.CeramicaDecoComponent) },
      { path: 'talleres/musica-solfeo', loadComponent: () => import('./pages/talleres/musica-solfeo/musica-solfeo.component').then(m => m.MusicaSolfeoComponent) },
      { path: 'talleres/danza-folclorica', loadComponent: () => import('./pages/talleres/danza-folclorika-mexicana/danza-folclorika-mexicana.component').then(m => m.DanzaFolclorikaMexicanaComponent) },
      { path: 'talleres/dibujo-infantil', loadComponent: () => import('./pages/talleres/dibujo-infantil/dibujo-infantil.component').then(m => m.DibujoInfantilComponent) },
      { path: 'talleres/Marimba', loadComponent: () => import('./pages/talleres/marimba/marimba.component').then(m => m.MarimbaComponent) },
      { path: 'talleres/fotografia', loadComponent: () => import('./pages/talleres/fotografia/fotografia.component').then(m => m.FotografiaComponent) },
      { path: 'talleres/dibujo-pintura', loadComponent: () => import('./pages/talleres/dibujo-pintura/dibujo-pintura.component').then(m => m.DibujoPinturaComponent) },

      // Registro
      { path: 'registro/inscripciones', loadComponent: () => import('./pages/registro-inscrp/inscripciones/inscripciones.component').then(m => m.InscripcionesComponent) },
      { path: 'registro/estatus-inscripciones', loadComponent: () => import('./pages/registro-inscrp/estatus-inscripciones/estatus-inscripciones.component').then(m => m.EstatusInscripcionesComponent) },
      { path: 'registro/reinscripciones', loadComponent: () => import('./pages/registro-inscrp/reinscripciones/reinscripciones.component').then(m => m.ReinscripcionesComponent) },
      { path: 'registro/estatus-reinscripciones', loadComponent: () => import('./pages/registro-inscrp/estatus-reinscripciones/estatus-reinscripciones.component').then(m => m.EstatusReinscripcionesComponent) }
    ]
  },

  // Sección Privada - Administrador
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [adminGuard],
    data: { rol: 'administrador' },
    children: [
      { path: '', redirectTo: 'gestionar-talleres', pathMatch: 'full' },
      { path: 'gestionar-talleres', loadComponent: () => import('./admin/gestionar-talleres/gestionar-talleres.component').then(m => m.GestionarTalleresComponent) },
      { path: 'inscripcionad', loadComponent: () => import('./admin/inscripcionad/inscripcionad.component').then(m => m.InscripcionadComponent) },
      { path: 'info-alumno', loadComponent: () => import('./admin/info-alumno/info-alumno.component').then(m => m.InfoAlumnoComponent) }
    ]
  },
  // Maestro
  {
  path: 'instructor',
  component: InstructorLayoutComponent,
  canActivate: [instructorGuard],
  data: { rol: 'maestro' },
  children: [
    { path: '', redirectTo: 'alumnos-i', pathMatch: 'full' },
    { path: 'alumnos-i', loadComponent: () => import('./instructor/alumnos-i/alumnos-i.component').then(m => m.AlumnosIComponent) },
    { path: 'perfil-instructor', loadComponent: () => import('./instructor/perfil-instructor/perfil-instructor.component').then(m => m.PerfilInstructorComponent) },
    { path: 'taller', loadComponent: () => import('./instructor/taller/taller.component').then(m => m.TallerComponent) },
    { path: 'asistencia', loadComponent: () => import('./instructor/asistencia/asistencia.component').then(m => m.AsistenciaComponent) },

  ]
},
//director
  {
  path: 'director',
  component: DirectorLayoutComponent,
  canActivate: [directorGuard],
  data: { rol: 'director' },
  children: [
    { path: '', redirectTo: 'gestion', pathMatch: 'full' },
    { path: 'gestion', loadComponent: () => import('./director/gestion/gestion.component').then(m => m.GestionComponent) },
    { path: 'inicio-director', loadComponent: () => import('./director/inicio-director/inicio-director.component').then(m => m.InicioDirectorComponent) },


  ]
},

];
