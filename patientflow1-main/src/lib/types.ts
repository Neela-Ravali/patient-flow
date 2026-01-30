// Patient Flow Intelligence Platform - Type Definitions

export type Department = 
  | 'registration'
  | 'diagnostics'
  | 'consultation'
  | 'procedures'
  | 'pharmacy';

export type PatientStatus = 'waiting' | 'in-service' | 'completed';

export type VisitType = 'new' | 'follow-up';

export type ResourceType = 'staff' | 'room';

export type ResourceStatus = 'available' | 'busy' | 'idle';

export type AlertSeverity = 'info' | 'warning' | 'critical';

export interface Patient {
  id: string;
  visitId: string;
  visitType: VisitType;
  arrivalTime: Date;
  currentDepartment: Department;
  currentStatus: PatientStatus;
}

export interface JourneyEvent {
  id: string;
  patientId: string;
  department: Department;
  status: 'in' | 'out';
  timestamp: Date;
  resourceId?: string;
}

export interface Resource {
  id: string;
  name: string;
  type: ResourceType;
  department: Department;
  status: ResourceStatus;
  currentPatientId?: string;
}

export interface Alert {
  id: string;
  department: Department;
  severity: AlertSeverity;
  message: string;
  timestamp: Date;
  isRead: boolean;
}

export interface DepartmentStats {
  department: Department;
  queueLength: number;
  avgWaitTime: number; // in minutes
  staffUtilization: number; // percentage
  activePatients: number;
}

export interface DepartmentConfig {
  name: string;
  icon: string;
  color: string;
  thresholds: {
    queueLength: number;
    avgWaitTime: number;
    staffUtilization: number;
  };
}

export const DEPARTMENTS: Record<Department, DepartmentConfig> = {
  registration: {
    name: 'Registration',
    icon: 'ClipboardList',
    color: 'dept-registration',
    thresholds: { queueLength: 10, avgWaitTime: 15, staffUtilization: 80 },
  },
  diagnostics: {
    name: 'Diagnostics',
    icon: 'Eye',
    color: 'dept-diagnostics',
    thresholds: { queueLength: 8, avgWaitTime: 20, staffUtilization: 85 },
  },
  consultation: {
    name: 'Consultation',
    icon: 'Stethoscope',
    color: 'dept-consultation',
    thresholds: { queueLength: 6, avgWaitTime: 25, staffUtilization: 90 },
  },
  procedures: {
    name: 'Procedures',
    icon: 'Syringe',
    color: 'dept-procedures',
    thresholds: { queueLength: 4, avgWaitTime: 30, staffUtilization: 85 },
  },
  pharmacy: {
    name: 'Pharmacy',
    icon: 'Pill',
    color: 'dept-pharmacy',
    thresholds: { queueLength: 12, avgWaitTime: 10, staffUtilization: 75 },
  },
};
