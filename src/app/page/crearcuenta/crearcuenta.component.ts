// crearcuenta.component.ts
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../auth.service';
import { HttpClient } from '@angular/common/http';
import { MatOption, MatSelect } from '@angular/material/select';
import { CustomValidators } from '../../validators';
// Importar validadores

@Component({
  standalone: true,
  selector: 'app-crearcuenta',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatOption,
    RouterLink,
    MatSelect
  ],
  templateUrl: './crearcuenta.component.html',
  styleUrl: './crearcuenta.component.css'
})
export class CrearcuentaComponent {
  registerForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      role: ['', Validators.required],
      curp: ['', [
        Validators.required,
        CustomValidators.curpValidator()
      ]],
      contrasena: ['', [
        Validators.required,
        CustomValidators.passwordValidator()
      ]],
      confirmarContrasena: ['', Validators.required]
    }, {
      validators: CustomValidators.passwordMatchValidator('contrasena', 'confirmarContrasena')
    });
  }

  onRegister() {

    this.registerForm.markAllAsTouched();

    if (this.registerForm.invalid) {
      alert('Por favor, corrige los errores en el formulario');
      return;
    }

    const { role, curp, contrasena } = this.registerForm.value;

    this.http.post('http://127.0.0.1:8000/api/registro', {
      role,
      curp: curp.toUpperCase(),
      contrasena
    }).subscribe({
      next: () => {
        alert('Cuenta creada exitosamente');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error(err);
        alert('Error al crear cuenta');
      }
    });
  }
}
