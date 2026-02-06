export interface CrmApiResponse<T> {
  success: boolean;
  result: T;
  message: string;
}
