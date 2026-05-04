import { Injectable } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  doc,
  docData
} from '@angular/fire/firestore';

@Injectable({ providedIn: 'root' })
export class RegistrationService {
  constructor(private firestore: Firestore) {}

  getRegistrations() {
    const ref = collection(this.firestore, 'registrations');
    return collectionData(ref, { idField: 'id' });
  }

  getRegistrationById(id: string) {
    const ref = doc(this.firestore, `registrations/${id}`);
    return docData(ref, { idField: 'id' });
  }
}