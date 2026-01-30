import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { DepartmentStats, DEPARTMENTS } from '@/lib/types';
import { Users, Clock, Activity } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface QueueCardProps {
  stats: DepartmentStats;
  onClick?: () => void;
}

export function QueueCard({ stats, onClick }: QueueCardProps) {
  const config = DEPARTMENTS[stats.department];
  const isOverThreshold = 
    stats.queueLength > config.thresholds.queueLength * 0.8 ||
    stats.avgWaitTime > config.thresholds.avgWaitTime * 0.8 ||
    stats.staffUtilization > config.thresholds.staffUtilization;

  const statusColor = isOverThreshold 
    ? stats.queueLength > config.thresholds.queueLength || stats.avgWaitTime > config.thresholds.avgWaitTime
      ? 'critical'
      : 'warning'
    : 'available';

  const statusStyles = {
    available: 'border-status-available/30 bg-status-available-bg',
    warning: 'border-status-busy/30 bg-status-busy-bg',
    critical: 'border-status-critical/30 bg-status-critical-bg',
  };

  const dotStyles = {
    available: 'bg-status-available',
    warning: 'bg-status-busy',
    critical: 'bg-status-critical',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      className={cn(
        'cursor-pointer rounded-xl border-2 p-5 transition-all',
        statusStyles[statusColor]
      )}
    >
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={cn('h-2.5 w-2.5 rounded-full animate-status-pulse', dotStyles[statusColor])} />
          <h3 className="font-semibold text-foreground">{config.name}</h3>
        </div>
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
          Live
        </span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Users className="h-3 w-3" />
            <span className="text-xs">Queue</span>
          </div>
          <motion.p 
            key={stats.queueLength}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            className="text-2xl font-bold text-foreground"
          >
            {stats.queueLength}
          </motion.p>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span className="text-xs">Wait</span>
          </div>
          <motion.p 
            key={stats.avgWaitTime}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            className="text-2xl font-bold text-foreground"
          >
            {stats.avgWaitTime}<span className="text-sm font-normal text-muted-foreground">m</span>
          </motion.p>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Activity className="h-3 w-3" />
            <span className="text-xs">Active</span>
          </div>
          <motion.p 
            key={stats.activePatients}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            className="text-2xl font-bold text-foreground"
          >
            {stats.activePatients}
          </motion.p>
        </div>
      </div>

      {/* Utilization Bar */}
      <div className="mt-4 space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Staff Utilization</span>
          <span className={cn(
            'font-medium',
            stats.staffUtilization > config.thresholds.staffUtilization
              ? 'text-status-critical'
              : stats.staffUtilization > config.thresholds.staffUtilization * 0.8
              ? 'text-status-busy'
              : 'text-status-available'
          )}>
            {stats.staffUtilization}%
          </span>
        </div>
        <Progress 
          value={stats.staffUtilization} 
          className="h-2"
        />
      </div>
    </motion.div>
  );
}
