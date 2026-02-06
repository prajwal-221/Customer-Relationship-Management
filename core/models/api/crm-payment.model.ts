import { CrmApiResponse } from '@/core/models/api/crm-api-response.model';
import { CrmPayment } from '@/core/models/shared/crm-payment.model';

export interface CrmPaymentCreateRequest extends Omit<CrmPayment, '_id'> {}
export type CrmPaymentResponse = CrmApiResponse<CrmPayment>;
