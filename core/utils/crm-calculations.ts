import { CrmInvoiceItem } from '@/core/models/shared/crm-invoice.model';

export const calculateInvoiceTotals = (items: CrmInvoiceItem[], taxRate: number) => {
  const subTotal = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const taxTotal = (subTotal * taxRate) / 100;
  const total = subTotal + taxTotal;
  return { subTotal, taxTotal, total };
};
