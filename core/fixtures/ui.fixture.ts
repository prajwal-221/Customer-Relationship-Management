import { test as base, Page, BrowserContext } from '@playwright/test';
import { getUiBaseUrl } from '@/config/ui.config';
import { canReach } from '@/core/utils/availability';
import { PomPages } from '@/core/pages/base/PomPages';

type UiFixture = {
  page: Page;
  context: BrowserContext;
  pomPages: PomPages;
};

export const test = base.extend<UiFixture>({
  context: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: 'auth-state.json',
    });
    await use(context);
    await context.close();
  },

  page: async ({ context }, use) => {
    const page = await context.newPage();
    await use(page);
    await page.close();
  },

  pomPages: async ({ page }, use) => {
    await use(new PomPages(page));
  },
});

test.beforeEach(async ({ page }, testInfo) => {
  const baseUrl = getUiBaseUrl();
  const reachable = await canReach(baseUrl);
  if (!reachable) {
    test.skip(true, `UI not reachable at ${baseUrl}`);
  }
  await page.goto(baseUrl, { waitUntil: 'networkidle' });
});

export { expect } from '@playwright/test';
