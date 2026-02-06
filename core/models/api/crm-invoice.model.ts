import { CrmApiResponse } from '@/core/models/api/crm-api-response.model';
import { CrmInvoice, CrmInvoiceItem } from '@/core/models/shared/crm-invoice.model';

export interface CrmInvoiceCreateRequest {
  client: string;
  number: number;
  year: number;
  status: string;
  date: string;
  expiredDate: string;
  items: CrmInvoiceItem[];
  taxRate: number;
  notes?: string;
}

export type CrmInvoiceResponse = CrmApiResponse<CrmInvoice>;
