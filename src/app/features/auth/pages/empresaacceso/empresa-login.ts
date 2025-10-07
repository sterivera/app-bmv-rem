import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'; import { Router, RouterModule } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome'; import { faMicrosoft, faGoogle, faLinkedin, } from '@fortawesome/free-brands-svg-icons'; import { faEye, faEyeSlash, faUser, faLock, faSpinner } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-empresa-login', standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, FontAwesomeModule], templateUrl: './empresa-login.html',
  styleUrl: './empresa-login.css',
})
export class EmpresaLogin {
  private fb = inject(FormBuilder);
  private router = inject(Router);

  faMicrosoft = faMicrosoft; faGoogle = faGoogle; faLinkedin = faLinkedin; faSpinner = faSpinner; faEye = faEye; faEyeSlash = faEyeSlash; faUser = faUser;
  faLock = faLock;

  showPassword = signal(false); loading = signal(false);
  errorMsg = signal<string | null>(null);

  form = this.fb.group({
    emailOrUser: ['', [Validators.required]],
    password: ['', [Validators.required, Validators.minLength(6)]], remember: [true],
  });

  get f() {
    return this.form.controls;
  }
  canSubmit = computed(() => this.form.valid && !this.loading());

  async onSubmit() {
    if (this.form.invalid) return; this.loading.set(true);
    this.errorMsg.set(null);
    try {
      // TODO: reemplazar por tu Auth API       await new Promise((r) => setTimeout(r, 700));       localStorage.setItem('demo_token', 'jwt-demo'); 
      this.router.navigateByUrl('/empresa/dashboard');
    } catch {
      this.errorMsg.set('No pudimos iniciar sesión. Inténtalo de nuevo.');
    } finally {
      this.loading.set(false);
    }
  }

  social(provider: 'microsoft' | 'google' | 'linkedin') {     // TODO: enlazar con tu flujo OAuth 
    alert(`OAuth ${provider} (demo)`);
  }
}


