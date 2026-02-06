import { test, expect } from '@/core/fixtures/api.fixture';
import { CrmClientBuilder } from '@/core/builders/crm-client.builder';
import { CrmInvoiceBuilder } from '@/core/builders/crm-invoice.builder';

test.describe('CRM Invoice API', () => {
  test('should create invoice totals and default payment status', async ({ authenticatedClient }) => {
    const client = await authenticatedClient.createClient(CrmClientBuilder.create());
    const invoicePayload = CrmInvoiceBuilder.build({ clientId: client._id!, status: 'draft' });
    const invoice = await authenticatedClient.createInvoice(invoicePayload);

    expect(invoice._id).toBeTruthy();
    expect(invoice.subTotal).toBeGreaterThan(0);
    expect(invoice.total).toBeGreaterThan(0);
    expect(invoice.paymentStatus).toBe('unpaid');
  });
});
