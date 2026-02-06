import { test, expect } from '@/core/fixtures/api.fixture';
import { CrmClientBuilder } from '@/core/builders/crm-client.builder';
import { CrmQuoteBuilder } from '@/core/builders/crm-quote.builder';

test.describe('CRM Quote API', () => {
  test('should create a quote with totals', async ({ authenticatedClient }) => {
    const client = await authenticatedClient.createClient(CrmClientBuilder.create());
    const quotePayload = CrmQuoteBuilder.build({ clientId: client._id! });
    const quote = await authenticatedClient.createQuote(quotePayload);

    expect(quote._id).toBeTruthy();
    expect(quote.subTotal).toBeGreaterThan(0);
    expect(quote.total).toBeGreaterThan(0);
  });
});
