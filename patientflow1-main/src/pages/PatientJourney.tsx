import { useState } from 'react';
import { Layout } from '@/components/Layout';
import { JourneyTimeline } from '@/components/JourneyTimeline';
import { mockPatients, generateMockJourney } from '@/lib/mockData';
import { Patient, JourneyEvent, DEPARTMENTS, Department } from '@/lib/types';
import { Search, QrCode, Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';

const PatientJourney = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [journeyEvents, setJourneyEvents] = useState<JourneyEvent[]>([]);
  const [updateDepartment, setUpdateDepartment] = useState<Department | ''>('');

  const handleSearch = () => {
    const patient = mockPatients.find(
      (p) => p.visitId.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (patient) {
      setSelectedPatient(patient);
      setJourneyEvents(generateMockJourney(patient.id));
      toast.success('Patient found!');
    } else {
      toast.error('Patient not found', {
        description: 'Please check the Visit ID and try again',
      });
    }
  };

  const handleStatusUpdate = (status: 'in' | 'out') => {
    if (!selectedPatient || !updateDepartment) {
      toast.error('Please select a department');
      return;
    }

    const newEvent: JourneyEvent = {
      id: Math.random().toString(36).substring(2, 9),
      patientId: selectedPatient.id,
      department: updateDepartment,
      status,
      timestamp: new Date(),
    };

    setJourneyEvents((prev) => [...prev, newEvent]);
    toast.success(`Patient ${status === 'in' ? 'checked in' : 'checked out'}`, {
      description: `${DEPARTMENTS[updateDepartment].name} - ${new Date().toLocaleTimeString()}`,
    });
    setUpdateDepartment('');
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Patient Journey</h1>
          <p className="text-sm text-muted-foreground">
            Track patient progress through departments
          </p>
        </div>

        {/* Search Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <QrCode className="h-4 w-4 text-primary" />
              Find Patient
            </CardTitle>
            <CardDescription>Enter Visit ID or scan QR code</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Enter Visit ID (e.g., VIS-LXYZ1A-ABC)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  className="pl-10"
                />
              </div>
              <Button onClick={handleSearch}>Search</Button>
            </div>

            {/* Quick Select */}
            <div className="mt-4">
              <p className="mb-2 text-xs text-muted-foreground">Demo patients:</p>
              <div className="flex flex-wrap gap-2">
                {mockPatients.slice(0, 4).map((patient) => (
                  <Button
                    key={patient.id}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSearchQuery(patient.visitId);
                      setSelectedPatient(patient);
                      setJourneyEvents(generateMockJourney(patient.id));
                    }}
                    className="text-xs"
                  >
                    {patient.visitId}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {selectedPatient && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid gap-6 lg:grid-cols-3"
          >
            {/* Patient Info */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-base">Patient Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg bg-accent p-4">
                  <p className="text-lg font-bold text-foreground">
                    {selectedPatient.visitId}
                  </p>
                  <p className="text-sm text-muted-foreground">Visit ID</p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Visit Type</span>
                    <Badge variant="secondary">
                      {selectedPatient.visitType === 'new' ? 'New Patient' : 'Follow-up'}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Current Location</span>
                    <Badge className="bg-primary">
                      {DEPARTMENTS[selectedPatient.currentDepartment].name}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Status</span>
                    <Badge
                      className={
                        selectedPatient.currentStatus === 'in-service'
                          ? 'bg-status-busy-bg text-status-busy'
                          : 'bg-status-idle-bg text-status-idle'
                      }
                    >
                      {selectedPatient.currentStatus === 'in-service' ? 'In Service' : 'Waiting'}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Time in Hospital</span>
                    <span className="flex items-center gap-1 text-sm font-medium text-foreground">
                      <Clock className="h-3 w-3" />
                      {formatDistanceToNow(selectedPatient.arrivalTime)}
                    </span>
                  </div>
                </div>

                {/* Manual Update Section */}
                <div className="border-t border-border pt-4">
                  <p className="mb-3 text-sm font-medium text-foreground">Update Status</p>
                  <Select
                    value={updateDepartment}
                    onValueChange={(v) => setUpdateDepartment(v as Department)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(DEPARTMENTS).map(([key, config]) => (
                        <SelectItem key={key} value={key}>
                          {config.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleStatusUpdate('in')}
                      disabled={!updateDepartment}
                    >
                      <ArrowRight className="mr-1 h-3 w-3" />
                      Check In
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleStatusUpdate('out')}
                      disabled={!updateDepartment}
                    >
                      Check Out
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Journey Timeline */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-base">Journey Timeline</CardTitle>
                <CardDescription>
                  Real-time tracking through all departments
                </CardDescription>
              </CardHeader>
              <CardContent>
                <JourneyTimeline
                  events={journeyEvents}
                  currentDepartment={selectedPatient.currentDepartment}
                />
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </Layout>
  );
};

export default PatientJourney;
