import { APIRequestContext } from '@playwright/test';
import { crmApiConfig, getCrmApiUrl } from '@/config/crm.api.config';
import { assertJsonResponse, assertStatus } from '@/core/utils/assertions';
import { CrmSignInRequest, CrmSignInResult } from '@/core/models/api/crm-auth.model';

export async function crmSignIn(
  request: APIRequestContext,
  credentials?: Partial<CrmSignInRequest>
): Promise<string> {
  const payload: CrmSignInRequest = {
    email: credentials?.email || crmApiConfig.email,
    password: credentials?.password || crmApiConfig.password,
    remember: credentials?.remember ?? false,
  };

  const response = await request.post(getCrmApiUrl(crmApiConfig.signInEndpoint), {
    data: payload,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  await assertStatus(response, 200);
  const body = await assertJsonResponse<{ success: boolean; result: CrmSignInResult }>(response);
  if (!body.result?.token) {
    throw new Error('CRM signin did not return a token');
  }
  return body.result.token;
}
