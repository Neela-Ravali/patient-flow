import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Resource, DEPARTMENTS } from '@/lib/types';
import { User, DoorOpen, MoreVertical } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface ResourceCardProps {
  resource: Resource;
  onStatusChange?: (id: string, status: Resource['status']) => void;
}

const statusConfig = {
  available: {
    label: 'Available',
    bg: 'bg-status-available-bg',
    text: 'text-status-available',
    dot: 'bg-status-available',
  },
  busy: {
    label: 'Busy',
    bg: 'bg-status-busy-bg',
    text: 'text-status-busy',
    dot: 'bg-status-busy',
  },
  idle: {
    label: 'Idle',
    bg: 'bg-status-idle-bg',
    text: 'text-status-idle',
    dot: 'bg-status-idle',
  },
};

export function ResourceCard({ resource, onStatusChange }: ResourceCardProps) {
  const status = statusConfig[resource.status];
  const deptConfig = DEPARTMENTS[resource.department];
  const Icon = resource.type === 'staff' ? User : DoorOpen;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="group rounded-xl border border-border bg-card p-4 transition-all hover:shadow-md"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-secondary p-2.5">
            <Icon className="h-5 w-5 text-secondary-foreground" />
          </div>
          <div>
            <h4 className="font-medium text-foreground">{resource.name}</h4>
            <p className="text-xs text-muted-foreground">{deptConfig.name}</p>
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onStatusChange?.(resource.id, 'available')}>
              Set Available
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onStatusChange?.(resource.id, 'busy')}>
              Set Busy
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onStatusChange?.(resource.id, 'idle')}>
              Set Idle
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <Badge className={cn('gap-1.5', status.bg, status.text, 'border-0')}>
          <span className={cn('h-1.5 w-1.5 rounded-full', status.dot, resource.status === 'busy' && 'animate-status-pulse')} />
          {status.label}
        </Badge>
        
        {resource.currentPatientId && (
          <span className="text-xs text-muted-foreground">
            Patient assigned
          </span>
        )}
      </div>
    </motion.div>
  );
}

interface ResourceGridProps {
  resources: Resource[];
  onStatusChange?: (id: string, status: Resource['status']) => void;
}

export function ResourceGrid({ resources, onStatusChange }: ResourceGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {resources.map((resource) => (
        <ResourceCard
          key={resource.id}
          resource={resource}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
}
