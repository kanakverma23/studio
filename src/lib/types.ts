export type ReconciliationStatus =
  | 'Fully Matched'
  | 'Tolerance Match'
  | 'Probable Match'
  | 'Manual Review Required'
  | 'Missing in PR' // Missing in Purchase Register
  | 'Missing in 2B' // Missing in GSTR-2B
  | 'Partially Matched'
  | 'GST Classification Error'
  | 'ITC Not Eligible';


export type Invoice = {
  id: string;
  invoiceNumber: string;
  date: string;
  supplier: string;
  gstin: string;
  taxableValue: number;
  igst?: number;
  cgst?: number;
  sgst?: number;
  taxAmount: number; // Will be sum of igst, cgst, sgst
  itcAmount?: number;
  status: ReconciliationStatus;
  matchScore: number | null;
  reasonCode?: string;
};
