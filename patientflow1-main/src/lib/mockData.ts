import { Patient, Resource, Alert, DepartmentStats, JourneyEvent, Department } from './types';

// Generate unique IDs
const generateId = () => Math.random().toString(36).substring(2, 9);
const generateVisitId = () => `VIS-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 5).toUpperCase()}`;

// Mock Patients
export const mockPatients: Patient[] = [
  {
    id: generateId(),
    visitId: 'VIS-LXYZ1A-ABC',
    visitType: 'new',
    arrivalTime: new Date(Date.now() - 45 * 60000),
    currentDepartment: 'diagnostics',
    currentStatus: 'in-service',
  },
  {
    id: generateId(),
    visitId: 'VIS-LXYZ1B-DEF',
    visitType: 'follow-up',
    arrivalTime: new Date(Date.now() - 30 * 60000),
    currentDepartment: 'consultation',
    currentStatus: 'waiting',
  },
  {
    id: generateId(),
    visitId: 'VIS-LXYZ1C-GHI',
    visitType: 'new',
    arrivalTime: new Date(Date.now() - 60 * 60000),
    currentDepartment: 'procedures',
    currentStatus: 'in-service',
  },
  {
    id: generateId(),
    visitId: 'VIS-LXYZ1D-JKL',
    visitType: 'new',
    arrivalTime: new Date(Date.now() - 15 * 60000),
    currentDepartment: 'registration',
    currentStatus: 'waiting',
  },
  {
    id: generateId(),
    visitId: 'VIS-LXYZ1E-MNO',
    visitType: 'follow-up',
    arrivalTime: new Date(Date.now() - 20 * 60000),
    currentDepartment: 'registration',
    currentStatus: 'waiting',
  },
  {
    id: generateId(),
    visitId: 'VIS-LXYZ1F-PQR',
    visitType: 'new',
    arrivalTime: new Date(Date.now() - 90 * 60000),
    currentDepartment: 'pharmacy',
    currentStatus: 'waiting',
  },
];

// Mock Resources
export const mockResources: Resource[] = [
  { id: 'r1', name: 'Dr. Sharma', type: 'staff', department: 'consultation', status: 'busy', currentPatientId: mockPatients[1]?.id },
  { id: 'r2', name: 'Dr. Patel', type: 'staff', department: 'consultation', status: 'available' },
  { id: 'r3', name: 'Dr. Reddy', type: 'staff', department: 'procedures', status: 'busy', currentPatientId: mockPatients[2]?.id },
  { id: 'r4', name: 'Nurse Priya', type: 'staff', department: 'diagnostics', status: 'busy' },
  { id: 'r5', name: 'Nurse Kumar', type: 'staff', department: 'diagnostics', status: 'available' },
  { id: 'r6', name: 'Reg. Officer 1', type: 'staff', department: 'registration', status: 'busy' },
  { id: 'r7', name: 'Reg. Officer 2', type: 'staff', department: 'registration', status: 'available' },
  { id: 'r8', name: 'Pharmacist Anil', type: 'staff', department: 'pharmacy', status: 'busy' },
  { id: 'room1', name: 'Exam Room 1', type: 'room', department: 'diagnostics', status: 'busy' },
  { id: 'room2', name: 'Exam Room 2', type: 'room', department: 'diagnostics', status: 'available' },
  { id: 'room3', name: 'Consult Room A', type: 'room', department: 'consultation', status: 'busy' },
  { id: 'room4', name: 'Consult Room B', type: 'room', department: 'consultation', status: 'idle' },
  { id: 'room5', name: 'Procedure Room 1', type: 'room', department: 'procedures', status: 'busy' },
  { id: 'room6', name: 'Procedure Room 2', type: 'room', department: 'procedures', status: 'available' },
];

// Mock Alerts
export const mockAlerts: Alert[] = [
  {
    id: 'a1',
    department: 'consultation',
    severity: 'warning',
    message: 'Queue length approaching threshold (5/6 patients)',
    timestamp: new Date(Date.now() - 5 * 60000),
    isRead: false,
  },
  {
    id: 'a2',
    department: 'diagnostics',
    severity: 'critical',
    message: 'Average wait time exceeded 25 minutes',
    timestamp: new Date(Date.now() - 2 * 60000),
    isRead: false,
  },
  {
    id: 'a3',
    department: 'registration',
    severity: 'info',
    message: 'Staff utilization normalized',
    timestamp: new Date(Date.now() - 30 * 60000),
    isRead: true,
  },
];

// Mock Department Stats
export const mockDepartmentStats: DepartmentStats[] = [
  { department: 'registration', queueLength: 4, avgWaitTime: 8, staffUtilization: 65, activePatients: 6 },
  { department: 'diagnostics', queueLength: 7, avgWaitTime: 22, staffUtilization: 85, activePatients: 9 },
  { department: 'consultation', queueLength: 5, avgWaitTime: 18, staffUtilization: 78, activePatients: 7 },
  { department: 'procedures', queueLength: 2, avgWaitTime: 12, staffUtilization: 55, activePatients: 3 },
  { department: 'pharmacy', queueLength: 8, avgWaitTime: 6, staffUtilization: 72, activePatients: 10 },
];

// Mock Journey Events for a patient
export const generateMockJourney = (patientId: string): JourneyEvent[] => {
  const baseTime = Date.now() - 90 * 60000;
  return [
    { id: generateId(), patientId, department: 'registration', status: 'in', timestamp: new Date(baseTime) },
    { id: generateId(), patientId, department: 'registration', status: 'out', timestamp: new Date(baseTime + 10 * 60000) },
    { id: generateId(), patientId, department: 'diagnostics', status: 'in', timestamp: new Date(baseTime + 12 * 60000) },
    { id: generateId(), patientId, department: 'diagnostics', status: 'out', timestamp: new Date(baseTime + 35 * 60000) },
    { id: generateId(), patientId, department: 'consultation', status: 'in', timestamp: new Date(baseTime + 40 * 60000) },
  ];
};

// Utility to generate new visit ID
export const createVisitId = () => generateVisitId();

// Utility to create a new patient
export const createPatient = (visitType: 'new' | 'follow-up'): Patient => ({
  id: generateId(),
  visitId: generateVisitId(),
  visitType,
  arrivalTime: new Date(),
  currentDepartment: 'registration',
  currentStatus: 'waiting',
});
