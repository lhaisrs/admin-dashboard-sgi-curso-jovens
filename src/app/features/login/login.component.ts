import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import {
    FormBuilder,
    Validators,
    ReactiveFormsModule,
    FormGroup,
    FormControl
} from '@angular/forms';

import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

import { AuthService } from '../../services/auth.service';

@Component({
    standalone: true,
    imports: [
        ReactiveFormsModule,
        MatInputModule,
        MatButtonModule,
        MatCardModule
    ],
    template: `
    <div class="login-container">

    <mat-card class="login-card">

      <img src="assets/logo.png" class="logo" />

      <h2>Dashboard Inscrições</h2>

      <form [formGroup]="form" (ngSubmit)="login()">

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Email</mat-label>
          <input matInput formControlName="email" />
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Senha</mat-label>
          <input matInput type="password" formControlName="password" />
        </mat-form-field>

        <button mat-raised-button color="primary" class="full-width">
          Entrar
        </button>

      </form>

    </mat-card>

  </div>
  `,
    styles: [`
    
    .login-container {
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;

    background: linear-gradient(135deg, #4facfe, #00f2fe);
  }

  .login-card {
    width: 360px;
    padding: 24px;
    border-radius: 16px;
    text-align: center;
  }

  .logo {
    margin-bottom: 16px;
  }

  .full-width {
    width: 100%;
    margin-bottom: 16px;
  }

  h2 {
    margin-bottom: 16px;
  }

  `]
})
export class LoginComponent implements OnInit {
    public form = new FormGroup({
        email: new FormControl('', [Validators.required, Validators.email]),
        password: new FormControl('', [Validators.required, Validators.minLength(6)])
    });

    constructor(
        private auth: AuthService,
        private router: Router
    ) { }

    ngOnInit() {
        this.form = new FormGroup({
            email: new FormControl('', [Validators.required, Validators.email]),
            password: new FormControl('', [Validators.required, Validators.minLength(6)])
        });
    }

    login() {
        if (this.form.invalid) {
            alert('Por favor, preencha o formulário corretamente.');
            return;
        };

        const { email, password } = this.form.value;

        this.auth.login(email!, password!).then(() => {
            this.router.navigate(['/dashboard']);
        }).catch((err) => {
            alert('Erro ao fazer login: ' + err.message);
        });
    }
}