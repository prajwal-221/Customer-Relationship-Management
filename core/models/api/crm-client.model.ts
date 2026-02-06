import { CrmClient } from '@/core/models/shared/crm-client.model';
import { CrmApiResponse } from '@/core/models/api/crm-api-response.model';

export interface CrmClientCreateRequest extends Omit<CrmClient, '_id'> {}

export type CrmClientResponse = CrmApiResponse<CrmClient>;
