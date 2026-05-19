import { Component, OnInit, ViewChild } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

import { MatSidenavModule, MatSidenav } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { AuthService } from '../services/auth.service';

import { BreakpointObserver } from '@angular/cdk/layout';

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

    <mat-sidenav
      #drawer
      [mode]="isMobile ? 'over' : 'side'"
      [opened]="!isMobile"
      class="sidenav"
    >

    <div class="logo">
      <img src="assets/logo.png" />
    </div>

    <button mat-button routerLink="/dashboard" (click)="closeIfMobile()">
      <mat-icon>list</mat-icon>
      Lista de Inscrições
    </button>

    <button mat-button (click)="logout()">
      <mat-icon>logout</mat-icon>
      Sair
    </button>

  </mat-sidenav>

  <mat-sidenav-content>

    <mat-toolbar class="toolbar">

        @if(isMobile) {
          <button mat-icon-button (click)="drawer.toggle()">
            <mat-icon>menu</mat-icon>
          </button>
        }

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
    width: 250px;
    background: linear-gradient(180deg, #5f2c82, #49a09d);
    color: white;
    padding: 16px;
  }

  .sidenav button {
    width: 100%;
    justify-content: flex-start;
    color: white;
    margin-bottom: 8px;
    gap: 8px;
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

    display: flex;
    align-items: center;
    gap: 12px;

    box-shadow: 0 2px 6px rgba(0,0,0,0.1);

    width: 100vw;
  }

  .content {
    padding: 24px;
  }

  @media (max-width: 1024px) {
    .content {
      padding: 16px;
    }

    .toolbar {
      position: sticky;
      top: 0;
      z-index: 1000;
      width: 1120px;
    }
  }
  `]
})
export class LayoutComponent implements OnInit {

  @ViewChild('drawer') drawer!: MatSidenav;

  isMobile = false;

  constructor(private auth: AuthService, private router: Router, private breakpointObserver: BreakpointObserver) { }

  ngOnInit(): void {
    this.breakpointObserver
      .observe(['(max-width: 1024px)'])
      .subscribe(result => {
        this.isMobile = result.matches;
      });
  }

  closeIfMobile() {
    if (this.isMobile) {
      this.drawer.close();
    }
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}