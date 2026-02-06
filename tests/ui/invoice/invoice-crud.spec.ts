import { test, expect } from '@/core/fixtures/ui.fixture';
import { CrmClientBuilder } from '@/core/builders/crm-client.builder';

const itemData = {
  itemName: 'Implementation Services',
  description: 'CRM configuration',
  quantity: 2,
  price: 500,
};

test.describe('CRM Invoice UI', () => {
  test('should create invoice and update payment status after payment', async ({
    pomPages,
    page,
  }) => {
    const client = CrmClientBuilder.create();

    await pomPages.customerListPage.goto();
    await pomPages.customerListPage.openCreatePanel();
    await pomPages.customerFormPage.fillForm(client);
    await pomPages.customerFormPage.submit();

    await pomPages.invoiceListPage.goto();
    await pomPages.invoiceListPage.openCreate();

    await pomPages.invoiceFormPage.selectClient(client.name);
    await pomPages.invoiceFormPage.fillItem({
      clientName: client.name,
      itemName: itemData.itemName,
      description: itemData.description,
      quantity: itemData.quantity,
      price: itemData.price,
      taxLabel: 'Tax 0%',
    });
    await pomPages.invoiceFormPage.selectTax('Tax 0%');
    await pomPages.invoiceFormPage.save();

    await page.getByRole('button', { name: /record payment/i }).click();

    await pomPages.invoicePaymentPage.fillAmount(1);
    await pomPages.invoicePaymentPage.selectPaymentMode('Default Payment');
    await pomPages.invoicePaymentPage.submit();

    await pomPages.invoiceListPage.goto();
    await expect(page.getByText('Partially')).toBeVisible();
  });
});
