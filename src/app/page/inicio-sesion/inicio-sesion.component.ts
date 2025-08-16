// inicio-sesion.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { Router } from '@angular/router';
import { AuthService } from '../../auth.service';
import { CustomValidators } from '../../validators';


@Component({
  standalone: true,
  selector: 'app-inicio-sesion',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatSelectModule
  ],
  templateUrl: './inicio-sesion.component.html',
  styleUrl: './inicio-sesion.component.css'
})
export class InicioSesionComponent implements OnInit {
  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      curp: ['', [
        Validators.required,
        CustomValidators.curpValidator()
      ]],
      contrasena: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.authService.pingLaravel().subscribe({
      next: (res) => console.log('✔ Conectado con Laravel:', res),
      error: (err) => console.error('❌ No se pudo conectar con Laravel:', err)
    });

    const usuario = JSON.parse(localStorage.getItem('usuario')!);
    const id = localStorage.getItem('usuario_id');
    console.log('📌 Usuario logeado:', usuario);
    console.log('📌 ID del usuario:', id);
  }

  onLogin(): void {
    this.loginForm.markAllAsTouched();

    if (this.loginForm.invalid) {
      return;
    }

    const { curp, contrasena } = this.loginForm.value;
    this.authService.loginYRedireccionar({
      curp: curp.toUpperCase(),
      contrasena
    });
  }

  probarConexion() {
    this.authService.pingLaravel().subscribe({
      next: res => alert('✔ Laravel dice: ' + res.message),
      error: err => alert('❌ Laravel no responde')
    });
  }
}
