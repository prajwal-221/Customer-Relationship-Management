import { APIRequestContext, APIResponse } from '@playwright/test';
import { CrmClient } from '@/core/models/shared/crm-client.model';
import { CrmInvoice } from '@/core/models/shared/crm-invoice.model';
import { CrmInvoiceCreateRequest } from '@/core/models/api/crm-invoice.model';
import { CrmPayment } from '@/core/models/shared/crm-payment.model';
import { getCrmApiUrl } from '@/config/crm.api.config';
import { assertJsonResponse, assertStatus } from '@/core/utils/assertions';

interface CrmApiResponse<T> {
  success: boolean;
  result: T;
  message: string;
}

type RequestOptions = {
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean>;
};

export class CrmApiClient {
  constructor(private request: APIRequestContext, private token?: string) {}

  private buildHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    return headers;
  }

  async createClient(data: Omit<CrmClient, '_id'>): Promise<CrmClient> {
    const response = await this.request.post(getCrmApiUrl('/client/create'), {
      data,
      headers: this.buildHeaders(),
    });
    return await this.extractResult<CrmClient>(response);
  }

  async createInvoice(data: CrmInvoiceCreateRequest): Promise<CrmInvoice> {
    const response = await this.request.post(getCrmApiUrl('/invoice/create'), {
      data,
      headers: this.buildHeaders(),
    });
    return await this.extractResult<CrmInvoice>(response);
  }

  async createPayment(data: Omit<CrmPayment, '_id'>): Promise<CrmPayment> {
    const response = await this.request.post(getCrmApiUrl('/payment/create'), {
      data,
      headers: this.buildHeaders(),
    });
    return await this.extractResult<CrmPayment>(response);
  }

  async createQuote(data: Omit<CrmQuote, '_id'>): Promise<CrmQuote> {
    const response = await this.request.post(getCrmApiUrl('/quote/create'), {
      data,
      headers: this.buildHeaders(),
    });
    return await this.extractResult<CrmQuote>(response);
  }

  async convertQuote(quoteId: string): Promise<{ message: string } | null> {
    const response = await this.request.get(getCrmApiUrl(`/quote/convert/${quoteId}`), {
      headers: this.buildHeaders(),
    });
    await assertStatus(response, 200);
    const payload = await assertJsonResponse<CrmApiResponse<null>>(response);
    return { message: payload.message };
  }

  async readInvoice(invoiceId: string): Promise<CrmInvoice> {
    const response = await this.request.get(getCrmApiUrl(`/invoice/read/${invoiceId}`), {
      headers: this.buildHeaders(),
    });
    return await this.extractResult<CrmInvoice>(response);
  }

  private async extractResult<T>(response: APIResponse): Promise<T> {
    await assertStatus(response, 200);
    const payload = await assertJsonResponse<CrmApiResponse<T>>(response);
    if (!payload.success) {
      throw new Error(`CRM API failed: ${payload.message}`);
    }
    return payload.result;
  }
}
