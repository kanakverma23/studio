'use client';

import { useState, useContext } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload } from 'lucide-react';
import { GstReconExpertLogo } from '@/components/icons';
import { useToast } from '@/hooks/use-toast';
import { DataContext } from '@/context/DataContext';
import { Invoice } from '@/lib/types';

export default function DataIngestionPage() {
  const [invoice1File, setInvoice1File] = useState<File | null>(null);
  const [invoice2File, setInvoice2File] = useState<File | null>(null);
  const router = useRouter();
  const { toast } = useToast();
  const { setPurchaseRegister, setGstr2b } = useContext(DataContext);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setFile: React.Dispatch<React.SetStateAction<File | null>>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const parseCSV = (file: File, callback: (data: Invoice[]) => void) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const rows = text.split('\n').filter(row => row.trim() !== '');
      const headers = rows[0].split(',').map(h => h.trim());
      const data = rows.slice(1).map((rowStr, index) => {
        const values = rowStr.split(',');
        const rowData: any = { id: (index + 1).toString() };
        headers.forEach((header, i) => {
            const key = header.toLowerCase().replace(/[^a-z0-9]/gi, '');
            const value = values[i]?.trim();
            
            // A bit of magic to map CSV headers to our Invoice type
            if (key.includes('invoicenumber') || key.includes('invoiceno')) {
                rowData['invoiceNumber'] = value;
            } else if (key.includes('gstin')) {
                rowData['gstin'] = value;
            } else if (key.includes('date')) {
                rowData['date'] = value;
            } else if (key.includes('taxablevalue')) {
                rowData['taxableValue'] = parseFloat(value) || 0;
            } else if (key.includes('igst')) {
                rowData['igst'] = parseFloat(value) || 0;
            } else if (key.includes('cgst')) {
                rowData['cgst'] = parseFloat(value) || 0;
            } else if (key.includes('sgst')) {
                rowData['sgst'] = parseFloat(value) || 0;
            } else if (key.includes('supplier')) {
                rowData['supplier'] = value;
            }
        });

        // Set default values for missing fields
        rowData.taxAmount = (rowData.igst || 0) + (rowData.cgst || 0) + (rowData.sgst || 0);
        rowData.status = 'Missing in 2B'; // Default status
        rowData.matchScore = null;
        if(!rowData.supplier) rowData.supplier = `Supplier ${index+1}`;


        return rowData as Invoice;
      });
      callback(data);
    };
    reader.readAsText(file);
  };


  const handleReconcile = () => {
    if (invoice1File && invoice2File) {
        toast({
            title: "Files Uploaded!",
            description: "Parsing files and starting reconciliation...",
        });
        
        parseCSV(invoice1File, (data) => {
            setPurchaseRegister(data);
        });

        parseCSV(invoice2File, (data) => {
            setGstr2b(data);
        });
        
        router.push('/dashboard');
    } else {
       toast({
        title: "Missing Files",
        description: "Please upload both invoice files.",
        variant: "destructive"
      });
    }
  };
  
  const FileInput = ({ id, label, file, onChange }: { id: string, label: string, file: File | null, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) => (
    <div className="flex flex-col space-y-2">
      <Label htmlFor={id} className="text-sm font-medium">{label}</Label>
      <div className="relative">
        <Input 
          id={id} 
          type="file" 
          onChange={onChange} 
          className="pl-10"
          accept=".csv"
        />
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Upload className="h-5 w-5 text-gray-400" />
        </div>
      </div>
      {file && <p className="text-sm text-gray-500 mt-2">Selected: {file.name}</p>}
    </div>
  )

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
       <div className="absolute top-8 left-8 flex items-center gap-2">
            <GstReconExpertLogo className="size-7 shrink-0" />
            <span className="text-lg font-semibold">GST Recon Expert</span>
        </div>
      <Card className="w-full max-w-lg shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Manual Data Ingestion</CardTitle>
          <CardDescription>Upload two invoice files (.csv) to begin reconciliation.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <FileInput id="invoice1" label="Purchase Register (.csv)" file={invoice1File} onChange={(e) => handleFileChange(e, setInvoice1File)} />
            <FileInput id="invoice2" label="GSTR-2B Report (.csv)" file={invoice2File} onChange={(e) => handleFileChange(e, setInvoice2File)} />
            <Button type="button" className="w-full" onClick={handleReconcile} disabled={!invoice1File || !invoice2File}>
              Reconcile
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
