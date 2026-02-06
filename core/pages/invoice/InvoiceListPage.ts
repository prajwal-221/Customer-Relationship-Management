import { Page, Locator } from '@playwright/test';

export class InvoiceListPage {
  constructor(private readonly page: Page) {}

  addNewInvoiceButton(): Locator {
    return this.page.getByRole('button', { name: 'Add New Invoice' });
  }

  invoiceRowByNumber(number: string): Locator {
    return this.page.getByText(number, { exact: false });
  }

  async goto() {
    await this.page.goto('/invoice');
  }

  async openCreate() {
    await this.addNewInvoiceButton().click();
  }
}
