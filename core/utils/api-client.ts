import { APIRequestContext, APIResponse } from '@playwright/test';
import { apiConfig, getApiUrl } from '@/config/api.config';

export class ApiClient {
  private token: string | null = null;

  constructor(private request: APIRequestContext, token?: string) {
    this.token = token || null;
  }

  setToken(token: string): void {
    this.token = token;
  }

  getToken(): string | null {
    return this.token;
  }

  async get(endpoint: string, options?: RequestOptions): Promise<APIResponse> {
    return this.request.get(getApiUrl(endpoint), {
      headers: this.buildHeaders(options?.headers),
      ...options,
    });
  }

  async post(endpoint: string, data?: unknown, options?: RequestOptions): Promise<APIResponse> {
    return this.request.post(getApiUrl(endpoint), {
      headers: this.buildHeaders(options?.headers),
      data,
      ...options,
    });
  }

  async patch(endpoint: string, data?: unknown, options?: RequestOptions): Promise<APIResponse> {
    return this.request.patch(getApiUrl(endpoint), {
      headers: this.buildHeaders(options?.headers),
      data,
      ...options,
    });
  }

  async delete(endpoint: string, options?: RequestOptions): Promise<APIResponse> {
    return this.request.delete(getApiUrl(endpoint), {
      headers: this.buildHeaders(options?.headers),
      ...options,
    });
  }

  private buildHeaders(customHeaders?: Record<string, string>): Record<string, string> {
    const headers: Record<string, string> = {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...customHeaders,
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    return headers;
  }
}

export interface RequestOptions {
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean>;
  timeout?: number;
}
