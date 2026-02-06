import { CrmInvoiceItem } from '@/core/models/shared/crm-invoice.model';
import { CrmInvoiceCreateRequest } from '@/core/models/api/crm-invoice.model';
import { calculateInvoiceTotals } from '@/core/utils/crm-calculations';

export interface CrmInvoiceBuilderOptions {
  clientId: string;
  status?: string;
  taxRate?: number;
}

export class CrmInvoiceBuilder {
  static build(options: CrmInvoiceBuilderOptions): CrmInvoiceCreateRequest {
    const defaultItems: CrmInvoiceItem[] = [
      {
        itemName: 'Consulting Hours',
        description: 'Automation strategy workshop',
        quantity: 10,
        price: 125,
        total: 1250,
      },
    ];

    const taxRate = options.taxRate ?? 18;
    calculateInvoiceTotals(defaultItems, taxRate);

    return {
      client: options.clientId,
      number: Math.floor(Math.random() * 1000) + 1000,
      year: new Date().getFullYear(),
      date: new Date().toISOString(),
      expiredDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString(),
      status: options.status ?? 'draft',
      items: defaultItems,
      taxRate,
      notes: 'Test invoice created by automation',
    };
  }
}
