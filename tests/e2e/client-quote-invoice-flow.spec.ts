import { test, expect } from '@/core/fixtures/base.fixture';
import { CrmClientBuilder } from '@/core/builders/crm-client.builder';
import { CrmQuoteBuilder } from '@/core/builders/crm-quote.builder';

test.describe('CRM E2E Client -> Quote -> Invoice', () => {
  test('should create client via API, create quote via UI, attempt convert', async ({
    authenticatedClient,
    pomPages,
    page,
  }) => {
    const client = await authenticatedClient.createClient(CrmClientBuilder.create());

    await pomPages.quoteListPage.goto();
    await pomPages.quoteListPage.openCreate();

    await pomPages.quoteFormPage.selectClient(client.name);
    await pomPages.quoteFormPage.fillItem({
      clientName: client.name,
      itemName: 'Implementation Pack',
      description: 'CRM setup',
      quantity: 1,
      price: 300,
      taxLabel: 'Tax 0%',
    });
    await pomPages.quoteFormPage.selectTax('Tax 0%');
    await pomPages.quoteFormPage.save();

    await page.getByRole('button', { name: /convert to invoice/i }).click();
    await expect(page.getByText('Please Upgrade to Premium Version', { exact: false })).toBeVisible();
  });
});
