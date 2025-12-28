'use client';
import {
  FileCheck2,
  FileClock,
  FileX2,
  Wallet,
  CircleHelp,
  Download,
  RotateCcw
} from 'lucide-react';
import AppLayout from '@/components/app-layout';
import PageHeader from '@/components/dashboard/page-header';
import ReconTable from '@/components/dashboard/recon-table';
import SummaryCard from '@/components/dashboard/summary-card';
import { invoices, summaryData } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const ICONS = {
  'Total PR Invoices': FileCheck2,
  'Fully Matched': FileCheck2,
  'Tolerance Match': FileClock,
  'Probable Match': CircleHelp,
  'Missing in 2B': FileX2,
  'Missing in PR': FileX2,
};

export default function Dashboard() {
  const reconciledPercentage = 0;

  return (
    <AppLayout>
      <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
        <PageHeader 
          title="GST Reconciliation"
          description="Upload your Purchase Register and GSTR-2B data to reconcile"
        >
          <div className="flex items-center gap-2">
            <Button variant="outline">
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
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
            {summaryData.map((data) => (
              <SummaryCard
                key={data.title}
                title={data.title}
                value={data.value}
                icon={ICONS[data.title as keyof typeof ICONS]}
                variant={data.variant}
              />
            ))}
          </div>
          <ReconTable data={invoices} />
        </div>
      </div>
    </AppLayout>
  );
}
