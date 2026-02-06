export interface CrmInvoiceFormData {
  clientName: string;
  itemName: string;
  description?: string;
  quantity: number;
  price: number;
  taxLabel: string;
}

export interface InvoiceTableRow {
  number: string;
  client: string;
  status: string;
  total: string;
  paymentStatus: string;
}
