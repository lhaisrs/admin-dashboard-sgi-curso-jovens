import { Organization } from "./organization";

export interface Registration {
  id?: string;
  name: string;
  foodRestrictions?: string;
  determination?: string;
  department: string;
  createdAt: Date;
  needsTransportation?: boolean;
  organization: Organization;
  receiptUrl: string;
  responsibility?: string;
  email?: string;
  status?: boolean;
  nif?: string;
  paidValue?: number;
  valueToPay?: number;
}