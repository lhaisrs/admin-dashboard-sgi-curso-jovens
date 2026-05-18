import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

import { RegistrationService } from '../../services/registration.service';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
 @if(registration) {
  <div class="details-container">

    <mat-card class="details-card">

      <div class="header">
        <div>
          <h2>Detalhes da Inscrição</h2>
          <span class="name">{{ registration.name }}</span>
        </div>
      </div>

      <div class="grid">

        <div class="item">
          <span class="label">Área</span>
          <span class="value">{{ registration.organization.area }}</span>
        </div>

        <div class="item">
          <span class="label">Capítulo</span>
          <span class="value">{{ registration.organization.chapter }}</span>
        </div>

        <div class="item">
          <span class="label">Distrito</span>
          <span class="value">{{ registration.organization.district }}</span>
        </div>

        <div class="item">
          <span class="label">Grupo</span>
          <span class="value">{{ registration.organization.group }}</span>
        </div>

        <div class="item">
          <span class="label">Departamento</span>
          <span class="value">{{ registration.department }}</span>
        </div>

        <div class="item">
          <span class="label">Data</span>
          <span class="value">
            {{ registration.createdAt | date:'dd/MM/yyyy HH:mm' }}
          </span>
        </div>

        <div class="item full">
          <span class="label">Email</span>
          <span class="value">{{ registration.email || '—' }}</span>
        </div>

        <div class="item full">
          <span class="label">NIF</span>
          <span class="value">{{ registration.nif }}</span>
        </div>

        <div class="item full">
          <span class="label">Restrições Alimentares</span>
          <span class="value">{{ registration.foodRestrictions || '—' }}</span>
        </div>

        <div class="item">
          <span class="label">Determinação</span>
          <span class="value">{{ registration.determination || '—' }}</span>
        </div>

        <div class="item">
          <span class="label">Transporte</span>
          <span class="value">
            {{ registration.needsTransportation ? 'Sim' : 'Não' }}
          </span>
        </div>

        <div class="item">
          <span class="label">Responsabilidade</span>
          <span class="value">{{ registration.responsibility }}</span>
        </div>

        <div class="item">
          <span class="label">Status da Inscrição</span>
          <span class="value">{{ registration.status ? 'Confirmada' : 'Ainda não confirmada' }}</span>
        </div>

      </div>

      <div class="actions">
        <button mat-raised-button color="accent" (click)="verComprovativo()">
          Ver comprovativo
        </button>
        @if(!registration.status) {
          <button
            mat-raised-button
            color="secundary"
            class="confirm-btn"
            (click)="confirmarInscricao()"
          >
            Confirmar inscrição
          </button>
      }
      </div>

    </mat-card>
  </div>
}
`,
  styles: [`
.details-container {
  max-width: 900px;
  margin: 0 auto;
}

.details-card {
  padding: 24px;
  border-radius: 16px;
}

.header {
  margin-bottom: 16px;
}

.name {
  display: block;
  color: #666;
  margin-top: 4px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.item {
  display: flex;
  flex-direction: column;
}

.item.full {
  grid-column: span 2;
}

.label {
  font-size: 12px;
  color: #888;
  text-transform: uppercase;
}

.value {
  font-size: 15px;
  font-weight: 500;
  color: #333;
}

.actions {
  margin-top: 24px;
  display: flex;
  gap: 12px;
}

.confirm-btn {
  background-color: #46a35e;
  display: flex;
  align-items: center;
  gap: 6px;
}
`]
})
export class RegistrationDetailComponent implements OnInit {
  registration: any;

  constructor(
    private route: ActivatedRoute,
    private service: RegistrationService
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.service.getRegistrationById(id).subscribe((res) => {
      this.registration = res;
    });
  }

  verComprovativo() {
    window.open(this.registration.receiptUrl, '_blank');
  }

  confirmarInscricao() {
    
  }
}