import { Page, Locator } from '@playwright/test';

export class CustomerListPage {
  constructor(private readonly page: Page) { }

  async goto() {
    await this.page.goto('/customer');

    await this.addNewButton().waitFor({ state: 'visible' });
  }

  private addNewButton(): Locator {
    return this.page.getByRole('button', { name: /add new/i });
  }

  async openCreatePanel() {
    await this.addNewButton().click();
  }

  async search(name: string) {
    const searchBox = this.page.locator('[id^="searchFilterDataTable"]');
    await searchBox.fill(name);
  }

  clientRowByName(name: string): Locator {
    return this.page.getByRole('row', { name: new RegExp(name, 'i') });
  }
}
