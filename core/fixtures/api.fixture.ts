import { test as base, APIRequestContext } from '@playwright/test';
import { CrmApiClient } from '@/core/utils/crm-api-client';
import { crmSignIn } from '@/core/utils/auth';
import { crmApiConfig } from '@/config/crm.api.config';
import { canReach } from '@/core/utils/availability';

type ApiFixture = {
  apiRequest: APIRequestContext;
  crmClient: CrmApiClient;
  authenticatedClient: CrmApiClient;
  signIn: (credentials?: Parameters<typeof crmSignIn>[1]) => Promise<string>;
};

export const test = base.extend<ApiFixture>({
  apiRequest: async ({ request }, use) => {
    await use(request);
  },

  crmClient: async ({ apiRequest }, use) => {
    await use(new CrmApiClient(apiRequest));
  },

  authenticatedClient: async ({ apiRequest }, use) => {
    const token = await crmSignIn(apiRequest);
    const client = new CrmApiClient(apiRequest, token);
    await use(client);
  },

  signIn: async ({ apiRequest }, use) => {
    await use(async (credentials) => crmSignIn(apiRequest, credentials));
  },
});

test.beforeEach(async ({ }, testInfo) => {
  const reachable = await canReach(crmApiConfig.baseURL);
  if (!reachable) {
    test.skip(true, `API not reachable at ${crmApiConfig.baseURL}`);
  }
});

export { expect } from '@playwright/test';
