import AppLayout from '@/components/app-layout';
import PageHeader from '@/components/dashboard/page-header';
import SummaryCard from '@/components/dashboard/summary-card';
import ReconTable from '@/components/dashboard/recon-table';
import { summaryData, invoices } from '@/lib/data';
import { Button } from '@/components/ui/button';
import {
  FileText,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Ban,
  Download,
  Settings,
} from 'lucide-react';

export default function Home() {
  const icons: { [key: string]: React.ElementType } = {
    'Total Invoices': FileText,
    'Fully Matched': CheckCircle2,
    'Partially Matched': AlertTriangle,
    'Missing': XCircle,
    'ITC at Risk': Ban,
  };

  return (
    <AppLayout>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <PageHeader
          title="Reconciliation Dashboard"
          description="Summary of your latest reconciliation run (Project X-FY24-Q3)."
        >
          <div className="flex items-center space-x-2">
            <Button disabled>
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
            <Button variant="outline" disabled>
              <Settings className="mr-2 h-4 w-4" />
              Configure Rules
            </Button>
          </div>
        </PageHeader>
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-5">
          {summaryData.map((data) => {
            const Icon = icons[data.title];
            return <SummaryCard key={data.title} {...data} icon={Icon} />;
          })}
        </div>
        <ReconTable data={invoices} />
      </main>
    </AppLayout>
  );
}
