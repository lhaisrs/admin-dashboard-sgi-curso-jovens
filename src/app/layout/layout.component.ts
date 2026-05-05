import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { AuthService } from '../services/auth.service';

@Component({
    standalone: true,
    selector: 'app-layout',
    imports: [
        RouterOutlet,
        RouterLink,
        MatSidenavModule,
        MatToolbarModule,
        MatButtonModule,
        MatIconModule
    ],
    template: `
    <mat-sidenav-container class="layout">

  <mat-sidenav mode="side" opened class="sidenav">

    <div class="logo">
      <img src="assets/logo.png" />
    </div>

    <button mat-button routerLink="/dashboard">
      Lista de Inscrições
    </button>

    <button mat-button (click)="logout()">
      Sair
    </button>

  </mat-sidenav>

  <mat-sidenav-content>

    <mat-toolbar class="toolbar">
      <span>Painel de Inscrições</span>
    </mat-toolbar>

    <div class="content">
      <router-outlet />
    </div>

  </mat-sidenav-content>

</mat-sidenav-container>
  `,
    styles: [`
    .layout {
  height: 100vh;
}

.sidenav {
  width: 240px;
  background: linear-gradient(180deg, #5f2c82, #49a09d);
  color: white;
  padding: 16px;
}

.sidenav button {
  width: 100%;
  justify-content: flex-start;
  color: white;
  margin-bottom: 8px;
}

.logo {
  text-align: center;
  margin-bottom: 24px;
}

.logo img {
  width: 120px;
}

.toolbar {
  background: white;
  color: #333;
  font-weight: 600;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
}

.content {
  padding: 24px;
}
  `]
})
export class LayoutComponent {
    constructor(private auth: AuthService, private router: Router) { }

    logout() {
        this.auth.logout();
        this.router.navigate(['/']);
    }
}