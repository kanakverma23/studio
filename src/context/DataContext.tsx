'use client';

import React, { createContext, useState, ReactNode } from 'react';
import { Invoice } from '@/lib/types';

interface DataContextProps {
  purchaseRegister: Invoice[];
  setPurchaseRegister: (invoices: Invoice[]) => void;
  gstr2b: Invoice[];
  setGstr2b: (invoices: Invoice[]) => void;
  reconciledInvoices: Invoice[];
  setReconciledInvoices: (invoices: Invoice[]) => void;
}

export const DataContext = createContext<DataContextProps>({
  purchaseRegister: [],
  setPurchaseRegister: () => {},
  gstr2b: [],
  setGstr2b: () => {},
  reconciledInvoices: [],
  setReconciledInvoices: () => {},
});

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [purchaseRegister, setPurchaseRegister] = useState<Invoice[]>([]);
  const [gstr2b, setGstr2b] = useState<Invoice[]>([]);
  const [reconciledInvoices, setReconciledInvoices] = useState<Invoice[]>([]);

  return (
    <DataContext.Provider value={{ purchaseRegister, setPurchaseRegister, gstr2b, setGstr2b, reconciledInvoices, setReconciledInvoices }}>
      {children}
    </DataContext.Provider>
  );
};
