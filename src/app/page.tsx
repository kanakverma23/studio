'use client';

import { useState, useContext } from 'react';
import { useRouter } from 'next/navigation';
import * as XLSX from 'xlsx';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload } from 'lucide-react';
import { GstReconExpertLogo } from '@/components/icons';
import { useToast } from '@/hooks/use-toast';
import { DataContext } from '@/context/DataContext';
import { Invoice } from '@/lib/types';
import { cn } from '@/lib/utils';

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
  
  const normalizeHeaders = (header: string) => {
    return header.toLowerCase().replace(/[^a-z0-9]/gi, '');
  }

  const mapDataToInvoice = (data: any[], filePrefix: 'pr' | 'gstr'): Invoice[] => {
    return data.map((row, index) => {
      const rowData: any = { id: `${filePrefix}-${Date.now()}-${index}` };
      for (const key in row) {
        const normalizedKey = normalizeHeaders(key);
        const value = row[key];

        if (normalizedKey.includes('invoicenumber') || normalizedKey.includes('invoiceno')) {
            rowData['invoiceNumber'] = value;
        } else if (normalizedKey.includes('gstin')) {
            rowData['gstin'] = value;
        } else if (normalizedKey.includes('date')) {
            rowData['date'] = value;
        } else if (normalizedKey.includes('taxablevalue')) {
            rowData['taxableValue'] = parseFloat(value) || 0;
        } else if (normalizedKey.includes('igst')) {
            rowData['igst'] = parseFloat(value) || 0;
        } else if (normalizedKey.includes('cgst')) {
            rowData['cgst'] = parseFloat(value) || 0;
        } else if (normalizedKey.includes('sgst')) {
            rowData['sgst'] = parseFloat(value) || 0;
        } else if (normalizedKey.includes('supplier')) {
            rowData['supplier'] = value;
        }
      }
      
      // Set default values for missing fields
      rowData.taxAmount = (rowData.igst || 0) + (rowData.cgst || 0) + (rowData.sgst || 0);
      rowData.status = 'Missing in 2B'; // Default status
      rowData.matchScore = null;
      if(!rowData.supplier) rowData.supplier = `Supplier ${index+1}`;

      return rowData as Invoice;
    });
  }

  const parseFile = (file: File, filePrefix: 'pr' | 'gstr', callback: (data: Invoice[]) => void) => {
    const reader = new FileReader();
    reader.onload = (event) => {
        const fileContent = event.target?.result;
        let data: any[] = [];
        if (file.name.endsWith('.csv')) {
            const text = fileContent as string;
            const rows = text.split('\n').filter(row => row.trim() !== '');
            const headers = rows[0].split(',').map(h => h.trim());
            const csvData = rows.slice(1).map(rowStr => {
                const values = rowStr.split(',');
                const rowObj: any = {};
                headers.forEach((header, i) => {
                    rowObj[header] = values[i]?.trim();
                });
                return rowObj;
            });
            data = csvData;
        } else if (file.name.endsWith('.xlsx')) {
            const workbook = XLSX.read(fileContent, { type: 'binary' });
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            data = XLSX.utils.sheet_to_json(worksheet);
        }
        
        callback(mapDataToInvoice(data, filePrefix));
    };
    
    if (file.name.endsWith('.csv')) {
        reader.readAsText(file);
    } else {
        reader.readAsBinaryString(file);
    }
  };


  const handleReconcile = () => {
    if (invoice1File && invoice2File) {
        toast({
            title: "Files Uploaded!",
            description: "Parsing files and starting reconciliation...",
        });
        
        let prData: Invoice[] = [];
        let gstr2bData: Invoice[] = [];

        const processFiles = () => {
          if (prData.length > 0 && gstr2bData.length > 0) {
            setPurchaseRegister(prData);
            setGstr2b(gstr2bData);
            router.push('/dashboard');
          }
        }

        parseFile(invoice1File, 'pr', (data) => {
            prData = data;
            processFiles();
        });

        parseFile(invoice2File, 'gstr', (data) => {
            gstr2bData = data;
            processFiles();
        });
        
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
        <div className="flex gap-2 items-center">
            <Label htmlFor={id} className={cn("flex items-center gap-2 h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer")}>
                <Upload className="h-5 w-5 text-gray-400" />
                <span>{file ? 'Change file' : 'Select file'}</span>
            </Label>
            <Input
                id={id}
                type="file"
                onChange={onChange}
                className="hidden"
                accept=".csv,.xlsx"
            />
            {file && (
                <span className="text-sm text-gray-500 truncate">{file.name}</span>
            )}
        </div>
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
          <CardDescription>Upload your Purchase Register and GSTR-2B files to begin reconciliation.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <FileInput id="invoice1" label="Purchase Register (.csv, .xlsx)" file={invoice1File} onChange={(e) => handleFileChange(e, setInvoice1File)} />
            <FileInput id="invoice2" label="GSTR-2B Report (.csv, .xlsx)" file={invoice2File} onChange={(e) => handleFileChange(e, setInvoice2File)} />
            <Button type="button" className="w-full" onClick={handleReconcile} disabled={!invoice1File || !invoice2File}>
              Reconcile
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
