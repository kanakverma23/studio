import type { Invoice } from './types';

// This data is now just a fallback and will be replaced by live data.
export const summaryData = [
  {
    title: 'Total PR Invoices',
    value: '0',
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
    value: '0',
    variant: 'destructive' as const,
  },
  {
    title: 'Missing in PR',
    value: '0',
    variant: 'info' as const,
  },
];

export const invoices: Invoice[] = [];
