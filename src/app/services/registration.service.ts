import { inject, Injectable } from '@angular/core';
import {
  Firestore, collectionData, collection, doc,
  docData,
  query,
  CollectionReference
} from '@angular/fire/firestore';
import { Registration } from '../models/registration';
import { map, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class RegistrationService {
  constructor(private firestore: Firestore) { }


  getRegistrations(): Observable<Registration[]> {
    const ref = collection(this.firestore, 'registrations') as CollectionReference<Registration>;
    const q = query(ref);

    return collectionData(q, { idField: 'id' }).pipe(
      map((data: any[]) =>
        data.map(item => ({
          ...item,
          createdAt: item.createdAt?.toDate()
        }))
      )
    );
  }


  getRegistrationById(id: string) {
    const ref = doc(this.firestore, `registrations/${id}`);
    return docData(ref, { idField: 'id' }).pipe(
      map((item: any) => ({
        ...item,
        createdAt: item.createdAt?.toDate(),
        status: item.status ?? false,
        paidValue: item.paidValue ?? 0,
        valueToPay: item.valueToPay ?? 0
      }))
    );
  }
}