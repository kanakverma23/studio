import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

type SummaryCardProps = {
  title: string;
  value: string;
  description?: string;
  icon: LucideIcon;
  variant?: 'default' | 'success' | 'warning' | 'destructive' | 'info';
};

const variantClasses = {
    default: 'bg-card',
    success: 'bg-green-500/10 border-green-500/50 text-green-700 dark:text-green-400',
    warning: 'bg-yellow-500/10 border-yellow-500/50 text-yellow-700 dark:text-yellow-400',
    destructive: 'bg-red-500/10 border-red-500/50 text-red-700 dark:text-red-400',
    info: 'bg-blue-500/10 border-blue-500/50 text-blue-700 dark:text-blue-400',
}

const iconVariantClasses = {
    default: 'text-muted-foreground',
    success: 'text-green-500',
    warning: 'text-yellow-500',
    destructive: 'text-red-500',
    info: 'text-blue-500',
}


export default function SummaryCard({ title, value, description, icon: Icon, variant = 'default' }: SummaryCardProps) {
  return (
    <Card className={cn(variantClasses[variant])}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-foreground/80">{title}</CardTitle>
        <Icon className={cn("h-5 w-5", iconVariantClasses[variant])} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">{value}</div>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </CardContent>
    </Card>
  );
}
