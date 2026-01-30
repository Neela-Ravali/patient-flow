import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { QRCodeSVG } from 'qrcode.react';
import { createPatient } from '@/lib/mockData';
import { Patient, VisitType } from '@/lib/types';
import { UserPlus, Check, Printer, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

const RegisterPatient = () => {
  const [visitType, setVisitType] = useState<VisitType>('new');
  const [registeredPatient, setRegisteredPatient] = useState<Patient | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);

  const handleRegister = async () => {
    setIsRegistering(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const patient = createPatient(visitType);
    setRegisteredPatient(patient);
    setIsRegistering(false);
    
    toast.success('Patient registered successfully!', {
      description: `Visit ID: ${patient.visitId}`,
    });
  };

  const handleReset = () => {
    setRegisteredPatient(null);
    setVisitType('new');
  };

  const handlePrint = () => {
    window.print();
    toast.info('Print dialog opened');
  };

  return (
    <Layout>
      <div className="mx-auto max-w-2xl space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Register Patient</h1>
          <p className="text-sm text-muted-foreground">
            Create a new patient visit and generate their journey QR code
          </p>
        </div>

        {!registeredPatient ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserPlus className="h-5 w-5 text-primary" />
                  New Registration
                </CardTitle>
                <CardDescription>
                  Select the visit type to begin registration
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Visit Type Selection */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Visit Type</Label>
                  <RadioGroup
                    value={visitType}
                    onValueChange={(v) => setVisitType(v as VisitType)}
                    className="grid grid-cols-2 gap-4"
                  >
                    <div>
                      <RadioGroupItem
                        value="new"
                        id="new"
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor="new"
                        className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-border p-6 transition-all hover:bg-accent peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-accent"
                      >
                        <div className="mb-2 rounded-full bg-primary/10 p-3">
                          <UserPlus className="h-6 w-6 text-primary" />
                        </div>
                        <span className="font-semibold text-foreground">New Patient</span>
                        <span className="text-xs text-muted-foreground">First visit</span>
                      </Label>
                    </div>

                    <div>
                      <RadioGroupItem
                        value="follow-up"
                        id="follow-up"
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor="follow-up"
                        className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-border p-6 transition-all hover:bg-accent peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-accent"
                      >
                        <div className="mb-2 rounded-full bg-primary/10 p-3">
                          <RotateCcw className="h-6 w-6 text-primary" />
                        </div>
                        <span className="font-semibold text-foreground">Follow-up</span>
                        <span className="text-xs text-muted-foreground">Returning visit</span>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Register Button */}
                <Button
                  onClick={handleRegister}
                  disabled={isRegistering}
                  className="w-full"
                  size="lg"
                >
                  {isRegistering ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="mr-2 h-4 w-4 rounded-full border-2 border-primary-foreground border-t-transparent"
                      />
                      Registering...
                    </>
                  ) : (
                    <>
                      <Check className="mr-2 h-4 w-4" />
                      Register Patient
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            {/* Success Card */}
            <Card className="border-status-available/30 bg-status-available-bg">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-status-available p-2">
                    <Check className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Registration Complete</h3>
                    <p className="text-sm text-muted-foreground">
                      Patient is ready to proceed to diagnostics
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* QR Code Card */}
            <Card>
              <CardHeader className="text-center">
                <CardTitle>Patient Journey QR Code</CardTitle>
                <CardDescription>
                  Scan at each department to update status
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center space-y-6">
                <div className="rounded-2xl border-4 border-primary/20 bg-white p-6">
                  <QRCodeSVG
                    value={registeredPatient.visitId}
                    size={200}
                    level="H"
                    includeMargin={false}
                  />
                </div>

                <div className="text-center">
                  <p className="text-2xl font-bold tracking-wider text-foreground">
                    {registeredPatient.visitId}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {registeredPatient.visitType === 'new' ? 'New Patient' : 'Follow-up'} •{' '}
                    {registeredPatient.arrivalTime.toLocaleTimeString()}
                  </p>
                </div>

                <div className="flex w-full gap-3">
                  <Button variant="outline" className="flex-1" onClick={handlePrint}>
                    <Printer className="mr-2 h-4 w-4" />
                    Print QR
                  </Button>
                  <Button className="flex-1" onClick={handleReset}>
                    <UserPlus className="mr-2 h-4 w-4" />
                    Register Another
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </Layout>
  );
};

export default RegisterPatient;
