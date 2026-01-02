import { cn, getStatusColor, getPriorityColor } from '@/lib/utils';
import { JobStatus, PriorityLevel } from '@/lib/types';

interface StatusBadgeProps {
  status?: JobStatus;
  priority?: PriorityLevel;
  className?: string;
  showIcon?: boolean;
}

const statusIcons = {
  open: '📋',
  assigned: '👤',
  in_progress: '⚡',
  under_review: '👀',
  completed: '✅',
  paid: '💰',
  cancelled: '❌',
};

const priorityIcons = {
  low: '🔵',
  normal: '🟡',
  high: '🟠',
  urgent: '🔴',
};

export default function StatusBadge({ 
  status, 
  priority, 
  className, 
  showIcon = true 
}: StatusBadgeProps) {
  if (!status && !priority) return null;

  const isStatus = !!status;
  const value = status || priority;
  const colorClass = isStatus ? getStatusColor(status!) : getPriorityColor(priority!);
  const icon = isStatus ? statusIcons[status!] : priorityIcons[priority!];
  const label = value?.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium',
        colorClass,
        priority === 'urgent' && 'animate-pulse-urgent',
        className
      )}
    >
      {showIcon && <span className="text-xs">{icon}</span>}
      {label}
    </span>
  );
}