import { Routes } from '@angular/router';

import { LoginComponent } from './features/login/login.component';
import { LayoutComponent } from './layout/layout.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { RegistrationDetailComponent } from './features/dashboard/registration-details.component';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'registration/:id', component: RegistrationDetailComponent },
    ]
  }
];