'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload } from 'lucide-react';
import { GstReconExpertLogo } from '@/components/icons';
import { useToast } from '@/hooks/use-toast';

export default function DataIngestionPage() {
  const [invoice1, setInvoice1] = useState<File | null>(null);
  const [invoice2, setInvoice2] = useState<File | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setInvoice: React.Dispatch<React.SetStateAction<File | null>>) => {
    if (e.target.files && e.target.files.length > 0) {
      setInvoice(e.target.files[0]);
    }
  };

  const handleReconcile = () => {
    if (invoice1 && invoice2) {
      // Here you would normally process the files
      toast({
        title: "Files Uploaded!",
        description: "Starting reconciliation process...",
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
          accept=".csv,.xlsx,.xls"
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
          <CardDescription>Upload two invoice files (CSV, XLSX, or XLS) to begin reconciliation.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <FileInput id="invoice1" label="Invoice File 1 (e.g. from your books)" file={invoice1} onChange={(e) => handleFileChange(e, setInvoice1)} />
            <FileInput id="invoice2" label="Invoice File 2 (e.g. from GSTR-2A)" file={invoice2} onChange={(e) => handleFileChange(e, setInvoice2)} />
            <Button type="button" className="w-full" onClick={handleReconcile} disabled={!invoice1 || !invoice2}>
              Reconcile
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
