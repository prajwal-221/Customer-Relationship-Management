import { Page, Locator } from '@playwright/test';
import { CrmInvoiceFormData } from '@/core/models/ui/invoice-table.model.ui';

export class QuoteFormPage {
  constructor(private readonly page: Page) {}

  private drawer(): Locator {
    return this.page.locator('.ant-drawer-content').first();
  }

  private clientSelect(): Locator {
    return this.drawer().locator('.ant-select-selector').first();
  }

  private itemNameInput(): Locator {
    return this.drawer().locator('input[placeholder*="Item"], input[placeholder*="item"]').first();
  }

  private descriptionInput(): Locator {
    return this.drawer().locator('input[placeholder*="description"], textarea[placeholder*="description"]').first();
  }

  private quantityInput(): Locator {
    return this.drawer().locator('input[type="number"]').first();
  }

  private priceInput(): Locator {
    return this.drawer().locator('input[type="number"]').nth(1);
  }

  private taxSelect(): Locator {
    return this.drawer().locator('.ant-select-selector').filter({ hasText: 'Tax' }).first();
  }

  async waitForOpen() {
    try {
      await this.drawer().waitFor({ state: 'visible', timeout: 10000 });
    } catch {
      // Try alternative drawer selectors
      const alternativeDrawers = [
        '.ant-drawer-content',
        '.ant-modal-content',
        '[role="dialog"]',
        '.ant-drawer-body'
      ];
      
      let found = false;
      for (const selector of alternativeDrawers) {
        try {
          await this.page.locator(selector).first().waitFor({ state: 'visible', timeout: 3000 });
          found = true;
          break;
        } catch {
          continue;
        }
      }
      
      if (!found) {
        // If no drawer is found, wait a bit and try once more
        await this.page.waitForTimeout(2000);
        await this.drawer().waitFor({ state: 'visible', timeout: 5000 });
      }
    }
  }

  async selectClient(name: string) {
    await this.waitForOpen();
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
    await this.page.getByRole('button', { name: /save/i }).click();
  }
}
