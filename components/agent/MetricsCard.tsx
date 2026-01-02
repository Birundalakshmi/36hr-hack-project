import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface MetricsCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
}

export default function MetricsCard({ 
  title, 
  value, 
  icon, 
  trend, 
  className 
}: MetricsCardProps) {
  return (
    <div className={cn('bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 p-6 border border-slate-200/50 dark:border-slate-700/50 backdrop-blur-sm', className)}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-2 tracking-wide uppercase">
            {title}
          </p>
          <p className="text-3xl font-black text-slate-900 dark:text-white mb-3 tracking-tight">
            {value}
          </p>
          {trend && (
            <div className={cn(
              'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wide',
              trend.isPositive 
                ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' 
                : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
            )}>
              <span className="mr-1 text-sm">
                {trend.isPositive ? '↗' : '↘'}
              </span>
              {Math.abs(trend.value)}% vs last month
            </div>
          )}
        </div>
        <div className="ml-4">
          <div className="p-4 bg-gradient-to-br from-slate-100 to-blue-100 dark:from-slate-700 dark:to-blue-900/30 rounded-2xl shadow-inner transform transition-transform duration-300 hover:scale-110">
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
}