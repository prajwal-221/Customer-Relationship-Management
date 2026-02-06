import { CrmQuote, CrmQuoteItem } from '@/core/models/shared/crm-quote.model';
import { calculateInvoiceTotals } from '@/core/utils/crm-calculations';

export class CrmQuoteBuilder {
  static build(options: { clientId: string; status?: string; taxRate?: number }): CrmQuote {
    const items: CrmQuoteItem[] = [
      {
        itemName: 'Discovery Workshop',
        description: 'CRM rollout planning session',
        quantity: 5,
        price: 150,
        total: 750,
      },
    ];

    const taxRate = options.taxRate ?? 18;
    const { subTotal, taxTotal, total } = calculateInvoiceTotals(items, taxRate);

    return {
      client: options.clientId,
      number: Math.floor(Math.random() * 1000) + 2000,
      year: new Date().getFullYear(),
      date: new Date().toISOString(),
      expiredDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString(),
      status: options.status ?? 'draft',
      items,
      taxRate,
      subTotal,
      taxTotal,
      total,
      notes: 'Automated quote created by tests',
    };
  }
}
