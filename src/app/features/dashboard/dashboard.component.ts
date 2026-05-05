import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

import { RegistrationService } from '../../services/registration.service';
import { CommonModule } from '@angular/common';
import { Registration } from '../../models/registration';
import { MatIconModule } from "@angular/material/icon";

@Component({
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="dashboard">

  <div class="header">
    <h2>Inscrições</h2>
    <span class="total">Total: {{ data?.length || 0 }}</span>
  </div>

  <mat-card class="table-card">

    <table mat-table [dataSource]="data" class="table">

      <ng-container matColumnDef="nome">
        <th mat-header-cell *matHeaderCellDef> Nome </th>
        <td mat-cell *matCellDef="let el"> {{ el.name }} </td>
      </ng-container>

      <ng-container matColumnDef="area">
        <th mat-header-cell *matHeaderCellDef> Área </th>
        <td mat-cell *matCellDef="let el"> {{ el.organization.area }} </td>
      </ng-container>

      <ng-container matColumnDef="department">
        <th mat-header-cell *matHeaderCellDef> Departamento </th>
        <td mat-cell *matCellDef="let el"> {{ el.department }} </td>
      </ng-container>

      <ng-container matColumnDef="createdAt">
        <th mat-header-cell *matHeaderCellDef> Data de Criação </th>
        <td mat-cell *matCellDef="let el"> {{ el.createdAt | date: 'dd/MM/yyyy' }} </td>
      </ng-container>

      <ng-container matColumnDef="comprovativo">
        <th mat-header-cell *matHeaderCellDef> Comprovativo </th>
        <td mat-cell *matCellDef="let el">
          <button mat-icon-button color="primary" (click)="openComprovativo(el.receiptUrl)">
            <mat-icon>download</mat-icon>
          </button>
        </td>
      </ng-container>

      <ng-container matColumnDef="acoes">
        <th mat-header-cell *matHeaderCellDef> </th>
        <td mat-cell *matCellDef="let el">
          <button mat-stroked-button color="primary" (click)="details(el.id)">
            Visualizar
          </button>
        </td>
      </ng-container>

      <tr mat-header-row *matHeaderRowDef="cols"></tr>
      <tr mat-row *matRowDef="let row; columns: cols;"></tr>

    </table>

    @if(!data?.length) {
      <div class="empty">
        Nenhuma inscrição realizada!
      </div>
    }

  </mat-card>

</div>
  `,
  styles: [`
    .dashboard {
  max-width: 1100px;
  margin: 0 auto;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.header h2 {
  margin: 0;
}

.total {
  font-weight: 500;
  color: #666;
}

.table-card {
  padding: 16px;
  border-radius: 12px;
}

.table {
  width: 100%;
}

th {
  font-weight: 600;
}

.empty {
  text-align: center;
  padding: 24px;
  color: #999;
}
  `]
})
export class DashboardComponent implements OnInit {
  data!: Registration[];
  cols = ['nome', 'area', 'department', 'createdAt', 'comprovativo', 'acoes'];

  constructor(
    private service: RegistrationService,
    private router: Router
  ) { }

  ngOnInit() {
    this.service.getRegistrations().subscribe((res) => {
      this.data = res;
    });
  }

  details(id: string) {
    this.router.navigate(['/registration', id]);
  }

  openComprovativo(url: string) {
    window.open(url, '_blank');
  }
}