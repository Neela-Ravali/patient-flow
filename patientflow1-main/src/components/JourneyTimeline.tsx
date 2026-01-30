import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { JourneyEvent, DEPARTMENTS, Department } from '@/lib/types';
import { Check, Clock, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';

interface JourneyTimelineProps {
  events: JourneyEvent[];
  currentDepartment: Department;
}

const departmentOrder: Department[] = ['registration', 'diagnostics', 'consultation', 'procedures', 'pharmacy'];

export function JourneyTimeline({ events, currentDepartment }: JourneyTimelineProps) {
  const getStatusForDepartment = (dept: Department) => {
    const deptEvents = events.filter((e) => e.department === dept);
    const hasIn = deptEvents.some((e) => e.status === 'in');
    const hasOut = deptEvents.some((e) => e.status === 'out');

    if (hasOut) return 'completed';
    if (hasIn) return 'in-progress';
    return 'pending';
  };

  const getTimeForDepartment = (dept: Department) => {
    const inEvent = events.find((e) => e.department === dept && e.status === 'in');
    const outEvent = events.find((e) => e.department === dept && e.status === 'out');
    return {
      inTime: inEvent?.timestamp,
      outTime: outEvent?.timestamp,
    };
  };

  return (
    <div className="space-y-0">
      {departmentOrder.map((dept, index) => {
        const status = getStatusForDepartment(dept);
        const times = getTimeForDepartment(dept);
        const config = DEPARTMENTS[dept];
        const isLast = index === departmentOrder.length - 1;

        return (
          <motion.div
            key={dept}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative"
          >
            <div className="flex items-start gap-4">
              {/* Timeline Line */}
              <div className="relative flex flex-col items-center">
                {/* Node */}
                <div
                  className={cn(
                    'relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all',
                    status === 'completed' && 'border-status-available bg-status-available',
                    status === 'in-progress' && 'border-primary bg-primary animate-status-pulse',
                    status === 'pending' && 'border-border bg-secondary'
                  )}
                >
                  {status === 'completed' ? (
                    <Check className="h-5 w-5 text-primary-foreground" />
                  ) : status === 'in-progress' ? (
                    <Clock className="h-5 w-5 text-primary-foreground" />
                  ) : (
                    <span className="text-xs font-medium text-muted-foreground">
                      {index + 1}
                    </span>
                  )}
                </div>
                
                {/* Connector Line */}
                {!isLast && (
                  <div
                    className={cn(
                      'w-0.5 flex-1 min-h-[3rem]',
                      status === 'completed' ? 'bg-status-available' : 'bg-border'
                    )}
                  />
                )}
              </div>

              {/* Content */}
              <div className={cn('flex-1 pb-6', isLast && 'pb-0')}>
                <div
                  className={cn(
                    'rounded-lg border p-4 transition-all',
                    status === 'in-progress' && 'border-primary bg-accent shadow-md',
                    status === 'completed' && 'border-status-available/30 bg-status-available-bg',
                    status === 'pending' && 'border-border bg-card opacity-60'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-foreground">{config.name}</h4>
                    {status === 'in-progress' && (
                      <span className="flex items-center gap-1 text-xs font-medium text-primary">
                        <Clock className="h-3 w-3" />
                        In Progress
                      </span>
                    )}
                  </div>

                  {(times.inTime || times.outTime) && (
                    <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                      {times.inTime && (
                        <span>In: {format(times.inTime, 'HH:mm')}</span>
                      )}
                      {times.inTime && times.outTime && (
                        <ArrowRight className="h-3 w-3" />
                      )}
                      {times.outTime && (
                        <span>Out: {format(times.outTime, 'HH:mm')}</span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
