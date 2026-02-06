import { test, expect } from '@/core/fixtures/api.fixture';

test.describe('CRM Auth API', () => {
  test('should return a valid token for admin credentials', async ({ signIn }) => {
    const token = await signIn();
    expect(token).toBeTruthy();
  });
});
