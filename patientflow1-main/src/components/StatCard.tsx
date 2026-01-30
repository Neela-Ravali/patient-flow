import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'critical';
}

const variantStyles = {
  default: {
    card: 'bg-card',
    icon: 'bg-secondary text-secondary-foreground',
    value: 'text-foreground',
  },
  primary: {
    card: 'bg-accent',
    icon: 'bg-primary text-primary-foreground',
    value: 'text-primary',
  },
  success: {
    card: 'bg-status-available-bg',
    icon: 'bg-status-available text-primary-foreground',
    value: 'text-status-available',
  },
  warning: {
    card: 'bg-status-busy-bg',
    icon: 'bg-status-busy text-primary-foreground',
    value: 'text-status-busy',
  },
  critical: {
    card: 'bg-status-critical-bg',
    icon: 'bg-status-critical text-primary-foreground',
    value: 'text-status-critical',
  },
};

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  variant = 'default',
}: StatCardProps) {
  const styles = variantStyles[variant];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        'hover-lift rounded-xl border border-border p-5 shadow-sm',
        styles.card
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <motion.p
            key={value}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn('text-3xl font-bold tracking-tight', styles.value)}
          >
            {value}
          </motion.p>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
          {trend && (
            <p
              className={cn(
                'text-xs font-medium',
                trend.isPositive ? 'text-status-available' : 'text-status-critical'
              )}
            >
              {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}% from last hour
            </p>
          )}
        </div>
        <div className={cn('rounded-lg p-2.5', styles.icon)}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </motion.div>
  );
}
