'use client';
import {
  FileCheck2,
  FileClock,
  FileX2,
  Wallet,
  CircleHelp,
} from 'lucide-react';
import AppLayout from '@/components/app-layout';
import PageHeader from '@/components/dashboard/page-header';
import ReconTable from '@/components/dashboard/recon-table';
import SummaryCard from '@/components/dashboard/summary-card';
import { invoices, summaryData } from '@/lib/data';
import { Button } from '@/components/ui/button';

const ICONS = {
  'Total Invoices': FileCheck2,
  'Fully Matched': FileCheck2,
  'Partially Matched': FileClock,
  'Missing': FileX2,
  'ITC at Risk': Wallet,
  'For Review': CircleHelp,
};

export default function Dashboard() {
  return (
    <AppLayout>
      <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
        <PageHeader title="Reconciliation Dashboard">
          <Button>Download Report</Button>
        </PageHeader>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {summaryData.map((data) => (
            <SummaryCard
              key={data.title}
              title={data.title}
              value={data.value}
              description={data.description}
              icon={ICONS[data.title as keyof typeof ICONS]}
            />
          ))}
        </div>
        <ReconTable data={invoices} />
      </div>
    </AppLayout>
  );
}
