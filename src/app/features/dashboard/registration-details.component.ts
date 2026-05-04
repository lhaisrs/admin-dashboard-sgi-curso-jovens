import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

import { Storage, ref, getDownloadURL } from '@angular/fire/storage';
import { RegistrationService } from '../../services/registration.service';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule
  ],
  template: `
    <mat-card *ngIf="registration">

      <h2>{{ registration.nome }}</h2>

      <p><strong>Email:</strong> {{ registration.email }}</p>

      <button mat-raised-button color="accent" (click)="verComprovativo()">
        Ver comprovativo
      </button>

    </mat-card>
  `
})
export class RegistrationDetailComponent {
  registration: any;

  constructor(
    private route: ActivatedRoute,
    private service: RegistrationService,
    private storage: Storage
  ) {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.service.getRegistrationById(id).subscribe((res) => {
      this.registration = res;
    });
  }

  async verComprovativo() {
    const fileRef = ref(this.storage, this.registration.comprovativoPath);
    const url = await getDownloadURL(fileRef);

    window.open(url, '_blank');
  }
}