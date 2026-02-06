export interface CrmPayment {
  _id?: string;
  number: number;
  client: string;
  invoice: string | { _id: string };
  date: string;
  amount: number;
  paymentMode?: string;
  ref?: string;
  description?: string;
}
