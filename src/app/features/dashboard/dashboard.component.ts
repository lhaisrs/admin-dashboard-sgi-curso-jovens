import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

import { RegistrationService } from '../../services/registration.service';
import { CommonModule } from '@angular/common';

@Component({
    standalone: true,
    imports: [
        CommonModule,
        MatTableModule,
        MatCardModule,
        MatButtonModule
    ],
    template: `
    <div class="dashboard">

  <div class="header">
    <h2>Inscrições</h2>
    <span class="total">Total: {{ data.length }}</span>
  </div>

  <mat-card class="table-card">

    <table mat-table [dataSource]="data" class="table">

      <ng-container matColumnDef="nome">
        <th mat-header-cell *matHeaderCellDef> Nome </th>
        <td mat-cell *matCellDef="let el"> {{ el.nome }} </td>
      </ng-container>

      <ng-container matColumnDef="email">
        <th mat-header-cell *matHeaderCellDef> Email </th>
        <td mat-cell *matCellDef="let el"> {{ el.email }} </td>
      </ng-container>

      <ng-container matColumnDef="acoes">
        <th mat-header-cell *matHeaderCellDef> </th>
        <td mat-cell *matCellDef="let el">
          <button mat-stroked-button color="primary" (click)="ver(el.id)">
            Ver
          </button>
        </td>
      </ng-container>

      <tr mat-header-row *matHeaderRowDef="cols"></tr>
      <tr mat-row *matRowDef="let row; columns: cols;"></tr>

    </table>

    <div *ngIf="data.length === 0" class="empty">
      Nenhuma inscrição realizada!
    </div>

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
export class DashboardComponent {
    data: any[] = [];
    cols = ['nome', 'email', 'acoes'];

    constructor(
        private service: RegistrationService,
        private router: Router
    ) {
        this.service.getRegistrations().subscribe((res: any) => {
            this.data = res;
        });
    }

    ver(id: string) {
        this.router.navigate(['/registration', id]);
    }
}