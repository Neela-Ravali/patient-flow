import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Alert, DEPARTMENTS } from '@/lib/types';
import { AlertTriangle, Info, XCircle, X, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';

interface AlertItemProps {
  alert: Alert;
  onDismiss?: (id: string) => void;
}

const severityConfig = {
  info: {
    icon: Info,
    bg: 'bg-alert-info-bg',
    border: 'border-alert-info/30',
    iconColor: 'text-alert-info',
    label: 'Info',
  },
  warning: {
    icon: AlertTriangle,
    border: 'border-alert-warning/30',
    bg: 'bg-alert-warning-bg',
    iconColor: 'text-alert-warning',
    label: 'Warning',
  },
  critical: {
    icon: XCircle,
    border: 'border-alert-critical/30',
    bg: 'bg-alert-critical-bg',
    iconColor: 'text-alert-critical',
    label: 'Critical',
  },
};

export function AlertItem({ alert, onDismiss }: AlertItemProps) {
  const config = severityConfig[alert.severity];
  const deptConfig = DEPARTMENTS[alert.department];
  const Icon = config.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className={cn(
        'relative rounded-lg border-2 p-4',
        config.bg,
        config.border,
        !alert.isRead && 'shadow-md'
      )}
    >
      <div className="flex items-start gap-3">
        <div className={cn('mt-0.5 rounded-full p-1.5', config.bg)}>
          <Icon className={cn('h-4 w-4', config.iconColor)} />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={cn(
              'text-xs font-semibold uppercase tracking-wide px-2 py-0.5 rounded',
              config.bg,
              config.iconColor
            )}>
              {config.label}
            </span>
            <span className="text-xs text-muted-foreground">
              {deptConfig.name}
            </span>
          </div>
          
          <p className="text-sm font-medium text-foreground">
            {alert.message}
          </p>
          
          <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>{formatDistanceToNow(alert.timestamp, { addSuffix: true })}</span>
          </div>
        </div>

        {onDismiss && (
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 shrink-0"
            onClick={() => onDismiss(alert.id)}
          >
            <X className="h-3 w-3" />
          </Button>
        )}
      </div>

      {!alert.isRead && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-alert-critical animate-status-pulse"
        />
      )}
    </motion.div>
  );
}

interface AlertListProps {
  alerts: Alert[];
  onDismiss?: (id: string) => void;
  maxItems?: number;
}

export function AlertList({ alerts, onDismiss, maxItems }: AlertListProps) {
  const displayedAlerts = maxItems ? alerts.slice(0, maxItems) : alerts;

  return (
    <div className="space-y-3">
      <AnimatePresence mode="popLayout">
        {displayedAlerts.map((alert) => (
          <AlertItem key={alert.id} alert={alert} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
      
      {displayedAlerts.length === 0 && (
        <div className="py-8 text-center text-muted-foreground">
          <Info className="mx-auto h-8 w-8 mb-2 opacity-50" />
          <p className="text-sm">No active alerts</p>
        </div>
      )}
    </div>
  );
}
