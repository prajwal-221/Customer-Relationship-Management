import { test, expect } from '@/core/fixtures/ui.fixture';
import { CrmClientBuilder } from '@/core/builders/crm-client.builder';

test.describe('CRM Customer UI', () => {
  test('should create a client and show it in list', async ({ pomPages }) => {
    const client = CrmClientBuilder.create();

    await pomPages.customerListPage.goto();
    await pomPages.customerListPage.openCreatePanel();
    await pomPages.customerFormPage.fillForm(client);
    await pomPages.customerFormPage.submit();

    await pomPages.customerListPage.search(client.name);
    await expect(pomPages.customerListPage.clientRowByName(client.name)).toBeVisible();
  });
});
