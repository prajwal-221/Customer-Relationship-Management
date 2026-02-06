import { Page, Locator } from '@playwright/test';

export class DashboardPage {
  constructor(private readonly page: Page) {}

  summaryCard(title: string): Locator {
    return this.page.getByText(title, { exact: false });
  }

  recentInvoicesHeading(): Locator {
    return this.page.getByText('Recent Invoices');
  }
}
