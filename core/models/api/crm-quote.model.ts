import { CrmApiResponse } from '@/core/models/api/crm-api-response.model';
import { CrmQuote } from '@/core/models/shared/crm-quote.model';

export interface CrmQuoteCreateRequest extends Omit<CrmQuote, '_id'> {}
export type CrmQuoteResponse = CrmApiResponse<CrmQuote>;
