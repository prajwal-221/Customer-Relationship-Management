import { test, expect } from '@/core/fixtures/base.fixture';
import { CrmClientBuilder } from '@/core/builders/crm-client.builder';
import { CrmInvoiceBuilder } from '@/core/builders/crm-invoice.builder';
import { CRM_PAYMENT_STATUS } from '@/core/constants/crm.constants';

test.describe('CRM E2E Invoice Payment', () => {
  test('should reflect payment status after API payment', async ({ authenticatedClient, page }) => {
    const client = await authenticatedClient.createClient(CrmClientBuilder.create());
    const invoice = await authenticatedClient.createInvoice(
      CrmInvoiceBuilder.build({ clientId: client._id!, status: 'draft' })
    );

    await page.goto(`/invoice/read/${invoice._id}`);
    await expect(page.getByText(String(invoice.number))).toBeVisible();

    await authenticatedClient.createPayment({
      number: 1,
      client: client._id!,
      invoice: invoice._id!,
      date: new Date().toISOString(),
      amount: 1,
    });

    await page.reload();
    await expect(page.getByText(/partially/i)).toBeVisible();
  });
});
