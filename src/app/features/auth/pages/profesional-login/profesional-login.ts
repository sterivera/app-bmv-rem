import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { cedulaEcuador } from '../../../../shared/validators/ecuador-id.validator';

@Component({
  standalone: true,
  selector: 'app-profesional-login',
  imports: [CommonModule, ReactiveFormsModule, FontAwesomeModule],
  templateUrl: './profesional-login.html',
  styleUrl: './profesional-login.css'
})
export class ProfesionalLogin {
    private fb = inject(FormBuilder);
  private router = inject(Router);

  mode = signal<'email' | 'usuario' | 'cedula'>('email');
  showPassword = signal(false);
  loading = signal(false);

  faEyeSlash = faEyeSlash;
  faEye = faEye;

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    usuario: ['', [Validators.required]],
    cedula: ['', [Validators.required, Validators.pattern(/^\d{10}$/), cedulaEcuador]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    remember: [true],
  });

  get f() { return this.form.controls; }

  hasRequired(name: 'email' | 'usuario' | 'cedula' | 'password'): boolean {
    const c = this.form.get(name);
    return !!c && typeof (c as any).hasValidator === 'function'
      ? (c as any).hasValidator(Validators.required)
      : false;
  }

  switchMode(m: 'email' | 'usuario' | 'cedula') {
    this.mode.set(m);
    this.form.patchValue({ email: '', usuario: '', cedula: '' }, { emitEvent: false });
    this.form.markAsPristine();
    this.form.markAsUntouched();
    this.form.updateValueAndValidity({ emitEvent: false });
  }

  canSubmit = computed(() =>
    !!this.activeIdControl.value &&
    !this.activeIdControl.invalid &&
    this.f.password.valid &&
    !this.loading()
  );

  get activeIdControl() {
    const m = this.mode();
    return this.form.controls[m];
  }

  onCedulaInput(e: Event) {
    if (this.mode() !== 'cedula') return;
    const input = e.target as HTMLInputElement;
    const digits = (input.value || '').replace(/\D+/g, '').slice(0, 10);

    // Normaliza siempre y fuerza recálculo sin emitir eventos  
    this.f.cedula.setValue(digits, { emitEvent: false });
    if (input.value !== digits) input.value = digits;
    this.f.cedula.updateValueAndValidity({ emitEvent: false });
  }

  async onSubmit() {
    if (!this.canSubmit()) return;
    this.loading.set(true);
    try {
      // TODO: reemplazar por tu llamada real a la API  
      await new Promise(r => setTimeout(r, 700));
      localStorage.setItem('demo_token', 'jwt-demo');
      this.router.navigateByUrl('/empresa/dashboard');
    } finally {
      this.loading.set(false);
    }
  }
} 
