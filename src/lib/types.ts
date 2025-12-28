export type ReconciliationStatus =
  | 'Fully Matched'
  | 'Partially Matched'
  | 'Missing in File A'
  | 'Missing in File B'
  | 'GST Classification Error'
  | 'Manual Review Required'
  | 'ITC Not Eligible';

export type Invoice = {
  id: string;
  invoiceNumber: string;
  date: string;
  supplier: string;
  gstin: string;
  taxableValue: number;
  taxAmount: number;
  itcAmount: number;
  status: ReconciliationStatus;
  matchScore: number;
  reasonCode: string;
};
