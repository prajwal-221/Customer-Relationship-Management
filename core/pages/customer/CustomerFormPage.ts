import { Page, Locator, expect } from '@playwright/test';
import type { CrmClient } from '@/core/models/shared/crm-client.model';

export class CustomerFormPage {
  constructor(private readonly page: Page) {}

  private submitButton(): Locator {
    return this.page.getByRole('button', { name: 'Submit' });
  }

  private nameInput(): Locator {
    return this.page.getByRole('textbox', { name: /^name$/i });
  }

  private countryInput(): Locator {
    return this.page.locator('#country');
  }

  private addressInput(): Locator {
    return this.page.locator('#address');
  }

  private phoneInput(): Locator {
    return this.page.locator('input[placeholder*="+1 123 456"]');
  }

  private emailInput(): Locator {
    return this.page.locator('input[placeholder*="email@example.com"]');
  }

  async fillForm(data: Omit<CrmClient, '_id'>) {
    await expect(this.submitButton()).toBeVisible({ timeout: 15000 });

    // Once submit is visible → AntD form is READY
    await this.nameInput().fill(data.name);

    if (data.country) {
      await this.countryInput().click();
      await this.countryInput().fill(data.country);

      await this.page
        .getByRole('option', { name: data.country })
        .first()
        .click();
    }

    if (data.address) {
      await this.addressInput().fill(data.address);
    }

    if (data.phone) {
      await this.phoneInput().fill(data.phone);
    }

    if (data.email) {
      await this.emailInput().fill(data.email);
    }
  }

  async submit() {
    await this.submitButton().click();

    const notificationClose = this.page.locator(
      '.ant-notification-notice-close'
    );

    if (await notificationClose.isVisible().catch(() => false)) {
      await notificationClose.click();
    }
  }
}
