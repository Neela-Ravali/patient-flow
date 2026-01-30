import { useState } from 'react';
import { Layout } from '@/components/Layout';
import { DEPARTMENTS, Department } from '@/lib/types';
import { QRCodeSVG } from 'qrcode.react';
import {
  Settings,
  Users,
  DoorOpen,
  QrCode,
  AlertTriangle,
  Save,
  Plus,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Slider } from '@/components/ui/slider';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

interface ThresholdConfig {
  queueLength: number;
  avgWaitTime: number;
  staffUtilization: number;
}

const Admin = () => {
  const [thresholds, setThresholds] = useState<Record<Department, ThresholdConfig>>(
    Object.fromEntries(
      Object.entries(DEPARTMENTS).map(([key, config]) => [key, config.thresholds])
    ) as Record<Department, ThresholdConfig>
  );

  const [selectedQRDept, setSelectedQRDept] = useState<Department>('registration');

  const handleThresholdChange = (
    dept: Department,
    field: keyof ThresholdConfig,
    value: number
  ) => {
    setThresholds((prev) => ({
      ...prev,
      [dept]: {
        ...prev[dept],
        [field]: value,
      },
    }));
  };

  const handleSaveThresholds = () => {
    toast.success('Thresholds updated successfully');
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Administration</h1>
          <p className="text-sm text-muted-foreground">
            Configure system settings and thresholds
          </p>
        </div>

        <Tabs defaultValue="thresholds">
          <TabsList>
            <TabsTrigger value="thresholds">
              <AlertTriangle className="mr-2 h-4 w-4" />
              Alert Thresholds
            </TabsTrigger>
            <TabsTrigger value="qrcodes">
              <QrCode className="mr-2 h-4 w-4" />
              QR Codes
            </TabsTrigger>
            <TabsTrigger value="departments">
              <Settings className="mr-2 h-4 w-4" />
              Departments
            </TabsTrigger>
          </TabsList>

          {/* Alert Thresholds Tab */}
          <TabsContent value="thresholds" className="mt-6 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Bottleneck Prediction Thresholds</CardTitle>
                <CardDescription>
                  Configure when alerts are triggered for each department
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {Object.entries(DEPARTMENTS).map(([key, config]) => {
                  const dept = key as Department;
                  const threshold = thresholds[dept];

                  return (
                    <motion.div
                      key={dept}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4 rounded-lg border border-border p-4"
                    >
                      <h4 className="font-semibold text-foreground">{config.name}</h4>

                      <div className="grid gap-6 sm:grid-cols-3">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <Label className="text-sm text-muted-foreground">
                              Queue Length
                            </Label>
                            <span className="text-sm font-medium text-foreground">
                              {threshold.queueLength}
                            </span>
                          </div>
                          <Slider
                            value={[threshold.queueLength]}
                            onValueChange={([v]) =>
                              handleThresholdChange(dept, 'queueLength', v)
                            }
                            max={20}
                            step={1}
                          />
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <Label className="text-sm text-muted-foreground">
                              Avg Wait Time (min)
                            </Label>
                            <span className="text-sm font-medium text-foreground">
                              {threshold.avgWaitTime}
                            </span>
                          </div>
                          <Slider
                            value={[threshold.avgWaitTime]}
                            onValueChange={([v]) =>
                              handleThresholdChange(dept, 'avgWaitTime', v)
                            }
                            max={60}
                            step={5}
                          />
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <Label className="text-sm text-muted-foreground">
                              Staff Utilization (%)
                            </Label>
                            <span className="text-sm font-medium text-foreground">
                              {threshold.staffUtilization}%
                            </span>
                          </div>
                          <Slider
                            value={[threshold.staffUtilization]}
                            onValueChange={([v]) =>
                              handleThresholdChange(dept, 'staffUtilization', v)
                            }
                            max={100}
                            step={5}
                          />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}

                <Button onClick={handleSaveThresholds}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Thresholds
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* QR Codes Tab */}
          <TabsContent value="qrcodes" className="mt-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Department QR Codes</CardTitle>
                  <CardDescription>
                    Generate QR codes for department check-in points
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {Object.entries(DEPARTMENTS).map(([key, config]) => (
                      <Button
                        key={key}
                        variant={selectedQRDept === key ? 'default' : 'outline'}
                        className="h-auto flex-col py-4"
                        onClick={() => setSelectedQRDept(key as Department)}
                      >
                        <QrCode className="mb-2 h-5 w-5" />
                        <span className="text-xs">{config.name}</span>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">
                    {DEPARTMENTS[selectedQRDept].name} QR Code
                  </CardTitle>
                  <CardDescription>
                    Place at department entrance for patient check-in
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center">
                  <div className="rounded-2xl border-4 border-primary/20 bg-white p-6">
                    <QRCodeSVG
                      value={`DEPT:${selectedQRDept.toUpperCase()}`}
                      size={180}
                      level="H"
                    />
                  </div>
                  <p className="mt-4 text-center text-sm text-muted-foreground">
                    Scan to check-in at {DEPARTMENTS[selectedQRDept].name}
                  </p>
                  <Button variant="outline" className="mt-4">
                    Download QR Code
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Departments Tab */}
          <TabsContent value="departments" className="mt-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-base">Service Points</CardTitle>
                  <CardDescription>
                    Manage hospital departments and service areas
                  </CardDescription>
                </div>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Department
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(DEPARTMENTS).map(([key, config], index) => (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between rounded-lg border border-border p-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`h-4 w-4 rounded bg-${config.color}`} />
                        <div>
                          <p className="font-medium text-foreground">{config.name}</p>
                          <p className="text-xs text-muted-foreground">
                            Threshold: {config.thresholds.queueLength} queue /{' '}
                            {config.thresholds.avgWaitTime}min wait
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          Edit
                        </Button>
                        <Button variant="ghost" size="icon" className="text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default Admin;
