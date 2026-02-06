export interface CrmInvoiceItem {
  itemName: string;
  description?: string;
  quantity: number;
  price: number;
  total: number;
}

export interface CrmInvoice {
  _id?: string;
  client: string;
  number: number;
  year: number;
  date: string;
  expiredDate: string;
  status: string;
  items: CrmInvoiceItem[];
  taxRate: number;
  subTotal: number;
  taxTotal: number;
  total: number;
  paymentStatus: string;
  credit?: number;
  notes?: string;
}
