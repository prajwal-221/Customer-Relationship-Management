import { test, expect } from '@/core/fixtures/ui.fixture';

test.describe('CRM UI Auth', () => {
  test('should land on dashboard with valid auth state', async ({ pomPages }) => {
    await expect(pomPages.dashboardPage.recentInvoicesHeading()).toBeVisible();
  });
});
