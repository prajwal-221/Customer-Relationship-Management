import { chromium } from '@playwright/test';
import fs from 'fs';
import { getUiBaseUrl } from '@/config/ui.config';
import { canReach } from '@/core/utils/availability';

const authStatePath = 'auth-state.json';

export default async function globalSetup() {
  if (fs.existsSync(authStatePath)) {
    try {
      const current = JSON.parse(fs.readFileSync(authStatePath, 'utf-8'));
      const hasState =
        (Array.isArray(current?.cookies) && current.cookies.length > 0) ||
        (Array.isArray(current?.origins) && current.origins.length > 0);
      if (hasState) {
        return;
      }
    } catch {
      // fall through to regenerate auth state
    }
  }

  const baseUrl = getUiBaseUrl();
  const reachable = await canReach(baseUrl);
  if (!reachable) {
    return;
  }

  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto(`${baseUrl}/login`);
  await page.getByLabel('Email').fill('admin@admin.com');
  await page.getByLabel('Password').fill('admin123');
  await page.getByRole('button', { name: /log in/i }).click();
  await page.waitForURL('**/');
  await page.context().storageState({ path: authStatePath });

  await browser.close();
}
