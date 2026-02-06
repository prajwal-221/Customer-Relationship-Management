import { test, expect } from '@/core/fixtures/api.fixture';
import { CrmClientBuilder } from '@/core/builders/crm-client.builder';
import { CrmInvoiceBuilder } from '@/core/builders/crm-invoice.builder';
import { CrmPaymentBuilder } from '@/core/builders/crm-payment.builder';
import { CRM_PAYMENT_STATUS } from '@/core/constants/crm.constants';
import type { CrmClient } from '@/core/models/shared/crm-client.model';
import type { CrmInvoice } from '@/core/models/shared/crm-invoice.model';
import type { CrmPayment } from '@/core/models/shared/crm-payment.model';

test.describe('CRM Invoice and Payment Flow', () => {
  test('Invoice creation and full payment updates status and credit', async ({
    authenticatedClient,
  }) => {
    const client = await authenticatedClient.createClient(
      CrmClientBuilder.create()
    ) as CrmClient;

    const invoice = await authenticatedClient.createInvoice(
      CrmInvoiceBuilder.build({
        clientId: client._id!,
        status: 'draft',
      })
    ) as CrmInvoice;

    expect(invoice.total).toBeGreaterThan(0);
    expect(invoice.paymentStatus).toBe('unpaid');

    const payment = await authenticatedClient.createPayment(
      CrmPaymentBuilder.build({
        clientId: client._id!,
        invoiceId: invoice._id!,
        amount: invoice.total,
      })
    ) as CrmPayment;

    // Handle payment.invoice which can be either string or object
    const paymentInvoiceId = 
      typeof payment.invoice === 'string' 
        ? payment.invoice 
        : payment.invoice._id;

    expect(paymentInvoiceId).toBe(invoice._id);

    const updatedInvoice = await authenticatedClient.readInvoice(invoice._id!) as CrmInvoice;
    expect(updatedInvoice.credit).toBe(invoice.total);
    expect(updatedInvoice.paymentStatus).toBe(CRM_PAYMENT_STATUS.Paid);
  });
});
