export interface CrmQuoteItem {
  itemName: string;
  description?: string;
  quantity: number;
  price: number;
  total: number;
}

export interface CrmQuote {
  _id?: string;
  client: string;
  number: number;
  year: number;
  date: string;
  expiredDate: string;
  status: string;
  items: CrmQuoteItem[];
  taxRate: number;
  subTotal: number;
  taxTotal: number;
  total: number;
  notes?: string;
}
