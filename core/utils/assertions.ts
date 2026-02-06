import { expect, APIResponse } from '@playwright/test';
import { logger } from './logger';

export async function assertStatus(response: APIResponse, expectedStatus: number): Promise<void> {
  logger.info(`Asserting status: Expected ${expectedStatus}, Actual ${response.status()}`);
  expect(response.status()).toBe(expectedStatus);
}

export async function assertJsonResponse<T>(response: APIResponse): Promise<T> {
  const contentType = response.headers()['content-type'] || '';
  expect(contentType).toContain('application/json');
  const json = await response.json();
  logger.debug('Response JSON:', json);
  return json as T;
}

export function assertHeader(
  response: APIResponse,
  headerName: string,
  expectedValue?: string
): void {
  const headerValue = response.headers()[headerName.toLowerCase()];
  expect(headerValue).toBeDefined();
  if (expectedValue) {
    expect(headerValue).toBe(expectedValue);
  }
  logger.debug(`Header ${headerName}: ${headerValue}`);
}
