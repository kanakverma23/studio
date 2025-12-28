'use client';

import { useState } from 'react';
import type { Invoice, ReconciliationStatus } from '@/lib/types';
import { ArrowUpDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
  } from "@/components/ui/pagination"
import { cn } from '@/lib/utils';

const getStatusBadgeVariant = (status: ReconciliationStatus) => {
  switch (status) {
    case 'Fully Matched':
      return 'bg-green-100 text-green-800 border-green-200 hover:bg-green-100 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800';
    case 'Partially Matched':
    case 'Tolerance Match':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-800';
    case 'Probable Match':
    case 'Manual Review Required':
        return 'bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800';
    case 'Missing in PR':
    case 'Missing in 2B':
      return 'bg-red-100 text-red-800 border-red-200 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800';
    default:
      return 'secondary';
  }
};

const TABS_CONFIG = {
    "All": (i: Invoice) => true,
    "Matched": (i: Invoice) => i.status === 'Fully Matched',
    "Mismatches": (i: Invoice) => i.status === 'Partially Matched' || i.status === 'Tolerance Match' || i.status === 'Probable Match' || i.status === 'Manual Review Required',
    "Missing in PR": (i: Invoice) => i.status === 'Missing in PR',
    "Missing in 2B": (i: Invoice) => i.status === 'Missing in 2B',
};

const TABS = Object.keys(TABS_CONFIG);

export default function ReconTable({ data }: { data: Invoice[] }) {
  const [activeTab, setActiveTab] = useState(TABS[0]);

  const getTabCount = (tab: keyof typeof TABS_CONFIG) => data.filter(TABS_CONFIG[tab]).length;

  const filteredData = data.filter(TABS_CONFIG[activeTab as keyof typeof TABS_CONFIG]);

  const TableHeaderSortable = ({children}: {children: React.ReactNode}) => (
    <Button variant="ghost" className="pl-0">
        {children}
        <ArrowUpDown className="ml-2 h-4 w-4" />
    </Button>
  )

  return (
    <>
      <Card>
        <CardHeader>
           <Tabs value={activeTab} onValueChange={setActiveTab} className="overflow-x-auto">
              <TabsList>
                {TABS.map(tab => (
                    <TabsTrigger key={tab} value={tab}>{tab} ({getTabCount(tab as keyof typeof TABS_CONFIG)})</TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead><TableHeaderSortable>GSTIN</TableHeaderSortable></TableHead>
                  <TableHead><TableHeaderSortable>Invoice No.</TableHeaderSortable></TableHead>
                  <TableHead><TableHeaderSortable>Date</TableHeaderSortable></TableHead>
                  <TableHead className="text-right"><TableHeaderSortable>Taxable Value</TableHeaderSortable></TableHead>
                  <TableHead className="text-right"><TableHeaderSortable>IGST</TableHeaderSortable></TableHead>
                  <TableHead className="text-right"><TableHeaderSortable>CGST</TableHeaderSortable></TableHead>
                  <TableHead className="text-right"><TableHeaderSortable>SGST</TableHeaderSortable></TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-center"><TableHeaderSortable>Match Score</TableHeaderSortable></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.length > 0 ? (
                  filteredData.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-mono">{invoice.gstin}</TableCell>
                      <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
                      <TableCell>{invoice.date}</TableCell>
                      <TableCell className="text-right">
                        {invoice.taxableValue.toLocaleString('en-IN', {
                          style: 'currency',
                          currency: 'INR',
                          minimumFractionDigits: 2,
                        })}
                      </TableCell>
                      <TableCell className="text-right">
                        {(invoice.igst ?? 0).toLocaleString('en-IN', {
                          style: 'currency',
                          currency: 'INR',
                          minimumFractionDigits: 2,
                        })}
                      </TableCell>
                      <TableCell className="text-right">
                        {(invoice.cgst ?? 0).toLocaleString('en-IN', {
                          style: 'currency',
                          currency: 'INR',
                          minimumFractionDigits: 2,
                        })}
                      </TableCell>
                      <TableCell className="text-right">
                        {(invoice.sgst ?? 0).toLocaleString('en-IN', {
                          style: 'currency',
                          currency: 'INR',
                          minimumFractionDigits: 2,
                        })}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn("whitespace-nowrap", getStatusBadgeVariant(invoice.status))}>
                          {invoice.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">{invoice.matchScore !== null ? `${invoice.matchScore}%` : '-'}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={9} className="h-24 text-center">
                      No results found for "{activeTab}".
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
          <div className="flex items-center justify-between space-x-2 py-4 text-sm">
              <div className="text-muted-foreground">
                Showing 1 to {Math.min(filteredData.length, 10)} of {filteredData.length} entries.
              </div>
            <Pagination>
                <PaginationContent>
                    <PaginationItem>
                    <PaginationPrevious href="#" />
                    </PaginationItem>
                    <PaginationItem>
                    <PaginationLink href="#">1</PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                    <PaginationNext href="#" />
                    </PaginationItem>
                </PaginationContent>
            </Pagination>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
