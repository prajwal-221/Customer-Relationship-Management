import { test, expect } from '@/core/fixtures/ui.fixture';
import { CrmClientBuilder } from '@/core/builders/crm-client.builder';

const itemData = {
  itemName: 'Discovery Workshop',
  description: 'CRM rollout planning',
  quantity: 1,
  price: 250,
};

test.describe('CRM Quote UI', () => {
  test('should attempt quote conversion and surface backend message', async ({
    pomPages,
    page,
  }) => {
    const client = CrmClientBuilder.create();

    await pomPages.customerListPage.goto();
    await pomPages.customerListPage.openCreatePanel();
    await pomPages.customerFormPage.fillForm(client);
    await pomPages.customerFormPage.submit();

    await pomPages.quoteListPage.goto();
    await pomPages.quoteListPage.openCreate();

    await pomPages.quoteFormPage.selectClient(client.name);
    await pomPages.quoteFormPage.fillItem({
      clientName: client.name,
      itemName: itemData.itemName,
      description: itemData.description,
      quantity: itemData.quantity,
      price: itemData.price,
      taxLabel: 'Tax 0%',
    });
    await pomPages.quoteFormPage.selectTax('Tax 0%');
    await pomPages.quoteFormPage.save();

    await page.getByRole('button', { name: /convert to invoice/i }).click();
    await expect(
      page.getByText('Please Upgrade to Premium  Version to have full features', {
        exact: false,
      })
    ).toBeVisible();
  });
});
