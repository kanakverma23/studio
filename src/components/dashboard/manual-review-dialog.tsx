import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { Invoice } from '@/lib/types';

type ManualReviewDialogProps = {
  invoice: Invoice;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
};

const InvoiceDetailCard = ({ title, invoice }: { title: string; invoice: Invoice }) => (
  <Card className="flex-1">
    <CardHeader>
      <CardTitle>{title}</CardTitle>
    </CardHeader>
    <CardContent className="grid gap-2 text-sm">
      <div className="flex justify-between">
        <span className="text-muted-foreground">Invoice #</span>
        <span className="font-mono">{invoice.invoiceNumber}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-muted-foreground">Date</span>
        <span className="font-mono">{invoice.date}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-muted-foreground">Supplier</span>
        <span className="font-medium text-right">{invoice.supplier}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-muted-foreground">GSTIN</span>
        <span className="font-mono">{invoice.gstin}</span>
      </div>
      <Separator className="my-2" />
      <div className="flex justify-between font-semibold">
        <span>Taxable Value</span>
        <span>
          {invoice.taxableValue.toLocaleString('en-IN', {
            style: 'currency',
            currency: 'INR',
          })}
        </span>
      </div>
      <div className="flex justify-between font-semibold">
        <span>Tax Amount</span>
        <span>
          {invoice.taxAmount.toLocaleString('en-IN', {
            style: 'currency',
            currency: 'INR',
          })}
        </span>
      </div>
    </CardContent>
  </Card>
);

export default function ManualReviewDialog({
  invoice,
  isOpen,
  onOpenChange,
}: ManualReviewDialogProps) {
  // Create a mock second invoice for comparison to simulate a real-world scenario
  const invoiceB = {
    ...invoice,
    id: invoice.id + '_B',
    supplier: invoice.supplier.replace('Ltd.', 'Limited'),
    taxableValue: invoice.taxableValue * 0.995,
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>Manual Review</DialogTitle>
          <DialogDescription>
            Review the potential match below and decide whether to accept or reject it. Match Score: {invoice.matchScore}%
          </DialogDescription>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-4 py-4">
          <InvoiceDetailCard title="Invoice from Books (File A)" invoice={invoice} />
          <InvoiceDetailCard title="Invoice from GSTR-2A (File B)" invoice={invoiceB} />
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={() => onOpenChange(false)}>
            Reject Match
          </Button>
          <Button onClick={() => onOpenChange(false)}>Accept Match</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
