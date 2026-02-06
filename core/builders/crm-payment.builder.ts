import { CrmPayment } from '@/core/models/shared/crm-payment.model';

export class CrmPaymentBuilder {
  static build(options: { clientId: string; invoiceId: string; amount: number; number?: number }): CrmPayment {
    return {
      number: options.number ?? Math.floor(Math.random() * 1000) + 1,
      client: options.clientId,
      invoice: options.invoiceId,
      date: new Date().toISOString(),
      amount: options.amount,
      description: 'Automated payment record',
    };
  }
}
