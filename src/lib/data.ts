import type { Invoice } from './types';

export const summaryData = [
  {
    title: 'Total PR Invoices',
    value: '3',
    variant: 'default' as const,
  },
  {
    title: 'Fully Matched',
    value: '0',
    variant: 'success' as const,
  },
  {
    title: 'Tolerance Match',
    value: '0',
    variant: 'success' as const,
  },
  {
    title: 'Probable Match',
    value: '0',
    variant: 'warning' as const,
  },
  {
    title: 'Missing in 2B',
    value: '3',
    variant: 'destructive' as const,
  },
  {
    title: 'Missing in PR',
    value: '37',
    variant: 'info' as const,
  },
];

export const invoices: Invoice[] = [
  {
    id: '1',
    invoiceNumber: 'INV-101',
    date: '2024-06-05',
    supplier: 'Supplier A',
    gstin: '27ABCDE1234F1Z5',
    taxableValue: 10000.00,
    cgst: 900.00,
    sgst: 900.00,
    taxAmount: 1800.00,
    status: 'Missing in 2B',
    matchScore: null,
  },
  {
    id: '2',
    invoiceNumber: 'INV-102',
    date: '2024-06-10',
    supplier: 'Supplier B',
    gstin: '29XYZDE5678K2Z9',
    taxableValue: 20000.00,
    igst: 3600.00,
    taxAmount: 3600.00,
    status: 'Missing in 2B',
    matchScore: null,
  },
  {
    id: '3',
    invoiceNumber: 'INV-103',
    date: '2024-06-15',
    supplier: 'Supplier C',
    gstin: '27PQRDE9999L1Z2',
    taxableValue: 15000.00,
    cgst: 1350.00,
    sgst: 1350.00,
    taxAmount: 2700.00,
    status: 'Missing in 2B',
    matchScore: null,
  },
];
