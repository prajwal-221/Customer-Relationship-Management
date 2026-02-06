import { test, expect } from '@/core/fixtures/api.fixture';
import { CrmClientBuilder } from '@/core/builders/crm-client.builder';

test.describe('CRM Client API', () => {
  test('should create a client with required fields', async ({ authenticatedClient }) => {
    const payload = CrmClientBuilder.create();
    const client = await authenticatedClient.createClient(payload);

    expect(client._id).toBeTruthy();
    expect(client.name).toBe(payload.name);
    expect(client.email).toBe(payload.email);
  });
});
