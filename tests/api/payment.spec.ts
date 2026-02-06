import { test, expect } from '@/core/fixtures/api.fixture';
import { CrmClientBuilder } from '@/core/builders/crm-client.builder';
import { CrmInvoiceBuilder } from '@/core/builders/crm-invoice.builder';
import { CrmPaymentBuilder } from '@/core/builders/crm-payment.builder';
import { CRM_PAYMENT_STATUS } from '@/core/constants/crm.constants';

test.describe('CRM Payment API', () => {
  test('should update invoice payment status when payment is recorded', async ({
    authenticatedClient,
  }) => {
    const client = await authenticatedClient.createClient(CrmClientBuilder.create());
    const invoice = await authenticatedClient.createInvoice(
      CrmInvoiceBuilder.build({ clientId: client._id!, status: 'draft' })
    );

    const payment = await authenticatedClient.createPayment(
      CrmPaymentBuilder.build({ clientId: client._id!, invoiceId: invoice._id!, amount: 1 })
    );

    expect(payment._id).toBeTruthy();

    const updatedInvoice = await authenticatedClient.readInvoice(invoice._id!);
    expect(updatedInvoice.paymentStatus).toBe(CRM_PAYMENT_STATUS.Partially);
  });
});
