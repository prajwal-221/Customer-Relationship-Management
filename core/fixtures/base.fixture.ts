import { test as uiTest } from '@/core/fixtures/ui.fixture';
import { APIRequestContext } from '@playwright/test';
import { CrmApiClient } from '@/core/utils/crm-api-client';
import { crmSignIn } from '@/core/utils/auth';
import { crmApiConfig } from '@/config/crm.api.config';
import { canReach } from '@/core/utils/availability';

type BaseFixture = {
  apiRequest: APIRequestContext;
  authenticatedClient: CrmApiClient;
};

export const test = uiTest.extend<BaseFixture>({
  apiRequest: async ({ request }, use) => {
    await use(request);
  },

  authenticatedClient: async ({ apiRequest }, use) => {
    const token = await crmSignIn(apiRequest);
    await use(new CrmApiClient(apiRequest, token));
  },
});

test.beforeEach(async ({ }, testInfo) => {
  const reachable = await canReach(crmApiConfig.baseURL);
  if (!reachable) {
    test.skip(true, `API not reachable at ${crmApiConfig.baseURL}`);
  }
});

export { expect } from '@playwright/test';
