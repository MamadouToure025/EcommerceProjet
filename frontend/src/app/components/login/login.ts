import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

import { HeaderComponent } from '../layout/header/header';
import { FooterComponent } from '../layout/footer/footer';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule, HeaderComponent, FooterComponent],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage: string = '';
  showPassword: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const credentials = {
        email: this.loginForm.value.email,
        password: this.loginForm.value.password
      };

      console.log('Tentative de connexion avec:', credentials);

      this.authService.login(credentials).subscribe({
        next: (response) => {
          console.log('Connexion réussie ! Token reçu.');
          
          // Décoder le token pour voir le rôle
          const decoded = this.authService.decodeToken(response.token);
          const role = decoded?.role || '';

          if (role === 'ROLE_ADMIN' || role === 'ROLE_SUPER_ADMIN') {
            this.router.navigate(['/dashboard']);
          } else {
            this.router.navigate(['/']); // Redirection vers l'accueil pour un USER
          }
        },
        error: (err) => {
          console.error('Erreur lors de la connexion:', err);
          this.errorMessage = "Identifiants incorrects ou accès interdit (403).";
        }
      });
    }
  }

  loginWithGoogle() {
    console.log('Connexion avec Google');
    // À implémenter avec un service OAuth
  }

  loginWithApple() {
    console.log('Connexion avec Apple');
    // À implémenter avec un service OAuth
  }
}
