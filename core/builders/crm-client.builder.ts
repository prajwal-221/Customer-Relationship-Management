import { CrmClient } from '@/core/models/shared/crm-client.model';

export class CrmClientBuilder {
  static create(overrides: Partial<Omit<CrmClient, '_id'>> = {}): Omit<CrmClient, '_id'> {
    const timestamp = Date.now();
    const defaultClient: Omit<CrmClient, '_id'> = {
      name: `AutoClient-${timestamp}`,
      email: `client+${timestamp}@example.com`,
      phone: '+12025550123',
      country: 'US',
      address: '123 Automation Way',
    };
    return { ...defaultClient, ...overrides };
  }
}
