export const CRM_INVOICE_STATUS = {
  Draft: 'draft',
  Pending: 'pending',
  Sent: 'sent',
} as const;

export const CRM_PAYMENT_STATUS = {
  Unpaid: 'unpaid',
  Paid: 'paid',
  Partially: 'partially',
} as const;
