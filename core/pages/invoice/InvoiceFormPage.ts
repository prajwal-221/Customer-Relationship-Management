import { Page, Locator } from '@playwright/test';
import { CrmInvoiceFormData } from '@/core/models/ui/invoice-table.model.ui';

export class InvoiceFormPage {
  constructor(private readonly page: Page) {}

  private drawer(): Locator {
    return this.page.locator('.ant-drawer-content').first();
  }

  clientSelect(): Locator {
    return this.drawer().locator('.ant-select-selector').first();
  }

  statusSelect(): Locator {
    return this.drawer().locator('.ant-select-selector').nth(1);
  }

  itemNameInput(): Locator {
    return this.drawer().locator('input[placeholder*="Item"], input[placeholder*="item"]').first();
  }

  descriptionInput(): Locator {
    return this.drawer().locator('input[placeholder*="description"], textarea[placeholder*="description"]').first();
  }

  quantityInput(): Locator {
    return this.drawer().locator('input[type="number"]').first();
  }

  priceInput(): Locator {
    return this.drawer().locator('input[type="number"]').nth(1);
  }

  taxSelect(): Locator {
    return this.drawer().locator('.ant-select-selector').filter({ hasText: 'Tax' }).first();
  }

  saveButton(): Locator {
    return this.page.getByRole('button', { name: /save/i });
  }

  async selectClient(name: string) {
    await this.clientSelect().click();
    await this.page.getByRole('option', { name }).click();
  }

  async fillItem(data: CrmInvoiceFormData) {
    await this.itemNameInput().fill(data.itemName);
    if (data.description) await this.descriptionInput().fill(data.description);
    await this.quantityInput().fill(String(data.quantity));
    await this.priceInput().fill(String(data.price));
  }

  async selectTax(label: string) {
    await this.taxSelect().click();
    await this.page.getByRole('option', { name: label }).click();
  }

  async save() {
    await this.saveButton().click();
  }
}
