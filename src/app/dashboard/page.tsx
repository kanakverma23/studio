'use client';
import { useContext, useEffect, useMemo } from 'react';
import {
  FileCheck2,
  FileClock,
  FileX2,
  CircleHelp,
  Download,
  RotateCcw
} from 'lucide-react';
import AppLayout from '@/components/app-layout';
import PageHeader from '@/components/dashboard/page-header';
import ReconTable from '@/components/dashboard/recon-table';
import SummaryCard from '@/components/dashboard/summary-card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { DataContext } from '@/context/DataContext';
import type { Invoice, ReconciliationStatus } from '@/lib/types';
import { useRouter } from 'next/navigation';


const ICONS = {
  'Total PR Invoices': FileCheck2,
  'Fully Matched': FileCheck2,
  'Tolerance Match': FileClock,
  'Probable Match': CircleHelp,
  'Missing in 2B': FileX2,
  'Missing in PR': FileX2,
};

type SummaryItem = {
    title: keyof typeof ICONS;
    value: string;
    variant: 'default' | 'success' | 'warning' | 'destructive' | 'info';
};

export default function Dashboard() {
  const { purchaseRegister, gstr2b, reconciledInvoices: contextReconciledInvoices, setReconciledInvoices } = useContext(DataContext);
  const router = useRouter();
  
  useEffect(() => {
    if (purchaseRegister.length === 0 && gstr2b.length === 0 && contextReconciledInvoices.length === 0) {
      router.push('/');
    }
  }, [purchaseRegister, gstr2b, contextReconciledInvoices, router]);

  const {reconciledInvoices, summaryData} = useMemo(() => {
    if (purchaseRegister.length === 0) {
      return { reconciledInvoices: [], summaryData: [] };
    }
    
    const gstr2bMap = new Map<string, Invoice>();
    gstr2b.forEach(inv => gstr2bMap.set(inv.invoiceNumber, inv));

    const prMap = new Map<string, Invoice>();
    purchaseRegister.forEach(inv => prMap.set(inv.invoiceNumber, inv));

    const results: Invoice[] = [];
    const summary: Record<ReconciliationStatus, number> = {
      'Fully Matched': 0,
      'Tolerance Match': 0,
      'Probable Match': 0,
      'Manual Review Required': 0,
      'Missing in PR': 0,
      'Missing in 2B': 0,
      'Partially Matched': 0,
      'GST Classification Error': 0,
      'ITC Not Eligible': 0,
    };

    // Process purchase register invoices
    purchaseRegister.forEach(prInvoice => {
      if (gstr2bMap.has(prInvoice.invoiceNumber)) {
        const gstrInvoice = gstr2bMap.get(prInvoice.invoiceNumber)!;
        
        const taxableValueMatch = prInvoice.taxableValue === gstrInvoice.taxableValue;
        const taxAmountMatch = prInvoice.taxAmount === gstrInvoice.taxAmount;

        let status: ReconciliationStatus = 'Fully Matched';
        let matchScore = 100;

        if (!taxableValueMatch || !taxAmountMatch) {
            status = 'Partially Matched';
            matchScore = 50;
        }

        results.push({ ...prInvoice, status, matchScore });
        summary[status]++;
        
      } else {
        results.push({ ...prInvoice, status: 'Missing in 2B', matchScore: 0 });
        summary['Missing in 2B']++;
      }
    });

    // Process GSTR-2B invoices not in purchase register
    gstr2b.forEach(gstrInvoice => {
        if (!prMap.has(gstrInvoice.invoiceNumber)) {
            results.push({ ...gstrInvoice, status: 'Missing in PR', matchScore: 0 });
            summary['Missing in PR']++;
        }
    });

    const summaryDataResult: SummaryItem[] = [
        { title: 'Total PR Invoices', value: purchaseRegister.length.toString(), variant: 'default' },
        { title: 'Fully Matched', value: summary['Fully Matched'].toString(), variant: 'success' },
        { title: 'Tolerance Match', value: summary['Tolerance Match'].toString(), variant: 'success' },
        { title: 'Probable Match', value: summary['Probable Match'].toString(), variant: 'warning' },
        { title: 'Missing in 2B', value: summary['Missing in 2B'].toString(), variant: 'destructive' },
        { title: 'Missing in PR', value: summary['Missing in PR'].toString(), variant: 'info' },
    ];

    return { reconciledInvoices: results, summaryData: summaryDataResult };
  }, [purchaseRegister, gstr2b]);
  
  useEffect(() => {
    setReconciledInvoices(reconciledInvoices);
  }, [reconciledInvoices, setReconciledInvoices]);
  
  const handleReset = () => {
    setReconciledInvoices([]);
    router.push('/');
  }

  const totalInvoices = purchaseRegister.length;
  const matchedCount = Number(summaryData.find(d => d.title === 'Fully Matched')?.value || 0);
  const reconciledPercentage = totalInvoices > 0 ? (matchedCount / totalInvoices) * 100 : 0;

  if (purchaseRegister.length === 0 && contextReconciledInvoices.length === 0) {
    return (
      <AppLayout>
        <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
            <div className="text-center py-8">Loading data or redirecting...</div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
        <PageHeader 
          title="GST Reconciliation"
          description="Review your reconciliation summary and invoice details below."
        >
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleReset}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset
            </Button>
            <Button>
                <Download className="mr-2 h-4 w-4" />
                Export Report
            </Button>
          </div>
        </PageHeader>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold tracking-tight">Reconciliation Summary</h2>
            <div className="flex items-center gap-4">
              <div className="w-40 text-right">
                <p className="text-sm font-medium">{reconciledPercentage.toFixed(1)}% Reconciled</p>
                <Progress value={reconciledPercentage} className="h-2" />
              </div>
            </div>
          </div>
          {summaryData.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
              {summaryData.map((data) => (
                <SummaryCard
                  key={data.title}
                  title={data.title}
                  value={data.value}
                  icon={ICONS[data.title]}
                  variant={data.variant}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-8">Loading summary...</div>
          )}
          <ReconTable data={reconciledInvoices} />
        </div>
      </div>
    </AppLayout>
  );
}
