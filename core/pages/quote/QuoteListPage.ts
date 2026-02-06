import { Page, Locator } from '@playwright/test';

export class QuoteListPage {
  constructor(private readonly page: Page) {}

  addNewQuoteButton(): Locator {
    return this.page.getByRole('button', { name: /add new/i });
  }

  quoteRowByNumber(number: string): Locator {
    return this.page.getByText(number, { exact: false });
  }

  async goto() {
    await this.page.goto('/quote');
  }

  async openCreate() {
    await this.addNewQuoteButton().click();
  }
}
