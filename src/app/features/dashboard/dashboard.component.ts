import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

import { RegistrationService } from '../../services/registration.service';
import { CommonModule } from '@angular/common';
import { Registration } from '../../models/registration';
import { MatIconModule } from "@angular/material/icon";
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';

import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

@Component({
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatSelectModule,
    MatTooltipModule
  ],
  template: `
    <div class="dashboard">

  <div class="header">
    <h2>Inscrições</h2>
    <div class="header-total">
      <span class="total">Total: {{ data?.length || 0 }}</span>
      <span class="total">Valor Total Pago: {{ getTotalPaid() | currency: 'EUR':'symbol' }}</span>
    </div>
  </div>

  <mat-card class="table-card">

    <div class="export-actions">

        <button
          mat-raised-button
          color="primary"
          (click)="exportExcel()"
        >
            Exportar Excel
        </button>

        <button
          mat-raised-button
          color="accent"
          (click)="exportPdf()"
        >
          Exportar PDF
        </button>

      </div>

    <div class="filters-wrapper">

      <div class="filters-header">
        <mat-icon>filter_list</mat-icon>
        <span>Filtros</span>
      </div>

      <div class="filters-container">

          <div class="filters-left">

            <mat-form-field appearance="outline" class="filter-field">
              <mat-label>Área</mat-label>
              <mat-select [(value)]="selectedArea" (selectionChange)="applyFilters()">
                <mat-option value="">Todas</mat-option>
                <mat-option *ngFor="let area of areas" [value]="area">
                  {{ area }}
                </mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field appearance="outline" class="filter-field">
              <mat-label>Departamento</mat-label>
              <mat-select [(value)]="selectedDepartment" (selectionChange)="applyFilters()">
                <mat-option value="">Todos</mat-option>
                <mat-option *ngFor="let dep of departments" [value]="dep">
                  {{ dep }}
                </mat-option>
              </mat-select>
            </mat-form-field>

        </div>

      <div class="filters-right">

          <button mat-stroked-button class="order-btn" (click)="toggleOrder()">
            <mat-icon>swap_vert</mat-icon>
            {{ order === 'asc' ? 'Mais antigo' : 'Mais recente' }}
          </button>

          <button mat-flat-button color="warn" class="clear-btn" (click)="resetFilters()">
            Limpar
          </button>

      </div>
    </div>
  </div>

    <table mat-table [dataSource]="filteredData" class="table">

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

      <ng-container matColumnDef="nif">
        <th mat-header-cell *matHeaderCellDef>NIF</th>
        <td mat-cell *matCellDef="let el">{{ el.nif }}</td>
      </ng-container>

      <ng-container matColumnDef="paidValue">
        <th mat-header-cell *matHeaderCellDef>Valor Pago</th>
        <td mat-cell *matCellDef="let el">{{ el.paidValue ? (el.paidValue | currency: 'EUR':'symbol') : '0,00 €' }} </td>
      </ng-container>


       <!-- <ng-container matColumnDef="status">
        <th mat-header-cell *matHeaderCellDef> Status </th>
        <td mat-cell *matCellDef="let el">
          <mat-icon
            class="status-icon"
            [ngClass]="el.status ? 'confirmed' : 'pending'"
            matTooltip="{{ el.status ? 'Inscrição confirmada' : 'Inscrição ainda não confirmada' }}"
          >
            {{ el.status ? 'check_circle' : 'cancel' }}
          </mat-icon>
        </td>      
      </ng-container> -->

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

    @if(!filteredData?.length) {
      <div class="empty">
        Nenhuma inscrição realizada!
      </div>
    }

  </mat-card>

</div>
  `,
  styles: [`
    .dashboard {
      width: 1100px;
      margin: 0 auto;
    }

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
  }

  .header-total {
    display: flex;
    gap: 24px;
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

  .filters-wrapper {
    margin-bottom: 20px;
  }

  .filters-header {
    display: flex;
    align-items: center;
    gap: 6px;

    font-weight: 600;
    color: #5f2c82;

    margin-bottom: 8px;
  }

  .filters-header mat-icon {
    font-size: 20px;
  }

  .filters-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;

    padding: 16px;
    margin-bottom: 16px;

    background: #ffffff;
    border-radius: 12px;

    box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  }

  .filters-left {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
  }

  .filter-field {
    min-width: 180px;
  }

  .filters-right {
    display: flex;
    gap: 10px;
    align-items: center;
  }

  .order-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    font-weight: 500;
  }

  .clear-btn {
    font-weight: 500;
  }

  button:hover {
    transform: translateY(-1px);
    transition: 0.2s ease;
  }

  .status-icon {
    cursor: default;
    font-size: 24px;
    transition: transform 0.2s ease;
  }

  .status-icon:hover {
    transform: scale(1.2);
  }

  .confirmed {
    color: #4caf50; // verde Material
  }

  .pending {
    color: #f44336; // vermelho Material
  }

  .export-actions {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
  }

  .export-actions button {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  `]
})
export class DashboardComponent implements OnInit {
  data!: Registration[];
  filteredData!: Registration[];
  cols = ['nome', 'area', 'department', 'createdAt', 'nif', 'paidValue', 'comprovativo', 'acoes'];
  areas = ['Area 1', 'Area 2', 'Area 3', 'Area 4'];
  departments = ['Jovens Mulheres', 'Jovens Homens'];

  selectedArea = '';
  selectedDepartment = '';
  order: 'asc' | 'desc' = 'desc';

  constructor(
    private service: RegistrationService,
    private router: Router
  ) { }

  ngOnInit() {
    this.loadData();
  }

  private loadData() {
    this.service.getRegistrations().subscribe((res) => {
      this.data = res;
      this.applyFilters();
    });
  }

  details(id: string) {
    this.router.navigate(['/registration', id]);
  }

  openComprovativo(url: string) {
    window.open(url, '_blank');
  }

  applyFilters() {
    let result = [...this.data];

    if (this.selectedArea) {
      result = result.filter(
        reg => reg.organization.area === this.selectedArea
      );
    }

    if (this.selectedDepartment) {
      result = result.filter(
        reg => reg.department === this.selectedDepartment
      );
    }

    // ordenar sempre no final 👇
    result = result.sort((a, b) => {
      const dateA = a.createdAt || new Date(a.createdAt);
      const dateB = b.createdAt || new Date(b.createdAt);

      return this.order === 'asc'
        ? dateA.getTime() - dateB.getTime()
        : dateB.getTime() - dateA.getTime();
    });

    this.filteredData = result;
  }

  toggleOrder() {
    this.order = this.order === 'asc' ? 'desc' : 'asc';
    this.applyFilters();
  }

  resetFilters() {
    this.selectedArea = '';
    this.selectedDepartment = '';
    this.order = 'desc';
    this.loadData();
  }

  getTotalPaid() {
    return this.filteredData?.reduce((total, reg) => total + (reg.paidValue || 0), 0);
  }

  exportExcel() {

    const exportData = this.data.map(reg => ({
      Nome: reg.name,
      Área: reg.organization.area,
      Departamento: reg.department,
      NIF: reg.nif,
      'Data Criação': new Date(reg.createdAt).toLocaleDateString('pt-PT'),
      'Valor Pago': reg.paidValue || 0,
      'Valor a Pagar': reg.valueToPay || 0,
      Status: reg.status ? 'Confirmado' : 'Pendente'
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      'Inscrições'
    );

    const excelBuffer = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array'
    });

    const file = new Blob(
      [excelBuffer],
      {
        type:
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      }
    );

    saveAs(
      file,
      `inscricoes-${new Date().getTime()}.xlsx`
    );
  }

  exportPdf() {

    const doc = new jsPDF();

    doc.setFontSize(18);

    doc.text('Relatório de Inscrições', 14, 20);

    const rows: string[][] = this.data.map(reg => [
      reg.name || '',
      reg.organization?.area || '',
      reg.department || '',
      reg.nif || '',
      `${reg.paidValue || 0} €`,
      `€${reg.valueToPay || 0}`,
      reg.status ? 'Confirmado' : 'Pendente'
    ]);

    autoTable(doc, {
      startY: 30,

      head: [[
        'Nome',
        'Área',
        'Departamento',
        'NIF',
        'Valor Pago',
        'Valor a Pagar',
        'Status'
      ]],
      body: rows
    });

    doc.save(
      `inscricoes-${new Date().getTime()}.pdf`
    );
  }

}