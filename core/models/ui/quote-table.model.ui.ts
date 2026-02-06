export interface CrmQuoteFormData {
  clientName: string;
  itemName: string;
  description?: string;
  quantity: number;
  price: number;
  taxLabel: string;
}

export interface QuoteTableRow {
  number: string;
  client: string;
  status: string;
  total: string;
}
