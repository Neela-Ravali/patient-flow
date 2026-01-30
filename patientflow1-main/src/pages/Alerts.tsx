import { useState } from 'react';
import { Layout } from '@/components/Layout';
import { AlertList } from '@/components/AlertItem';
import { mockAlerts } from '@/lib/mockData';
import { Alert, DEPARTMENTS } from '@/lib/types';
import { Bell, CheckCheck, Filter, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const Alerts = () => {
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);

  const unreadAlerts = alerts.filter((a) => !a.isRead);
  const criticalAlerts = alerts.filter((a) => a.severity === 'critical');
  const warningAlerts = alerts.filter((a) => a.severity === 'warning');

  const handleDismiss = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
    toast.success('Alert dismissed');
  };

  const handleMarkAllRead = () => {
    setAlerts((prev) => prev.map((a) => ({ ...a, isRead: true })));
    toast.success('All alerts marked as read');
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Alert Center</h1>
            <p className="text-sm text-muted-foreground">
              Bottleneck predictions and system notifications
            </p>
          </div>
          <Button variant="outline" onClick={handleMarkAllRead}>
            <CheckCheck className="mr-2 h-4 w-4" />
            Mark All Read
          </Button>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="border-alert-critical/30 bg-alert-critical-bg">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-alert-critical/20 p-2.5">
                    <AlertTriangle className="h-5 w-5 text-alert-critical" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      {criticalAlerts.length}
                    </p>
                    <p className="text-xs text-muted-foreground">Critical Alerts</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-alert-warning/30 bg-alert-warning-bg">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-alert-warning/20 p-2.5">
                    <AlertTriangle className="h-5 w-5 text-alert-warning" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      {warningAlerts.length}
                    </p>
                    <p className="text-xs text-muted-foreground">Warnings</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-2.5">
                    <Bell className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      {unreadAlerts.length}
                    </p>
                    <p className="text-xs text-muted-foreground">Unread</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Alert List */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">All Alerts</CardTitle>
            <CardDescription>
              Predicted bottlenecks and system notifications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all">
              <TabsList className="mb-6">
                <TabsTrigger value="all">All ({alerts.length})</TabsTrigger>
                <TabsTrigger value="critical">Critical ({criticalAlerts.length})</TabsTrigger>
                <TabsTrigger value="warning">Warning ({warningAlerts.length})</TabsTrigger>
                <TabsTrigger value="unread">Unread ({unreadAlerts.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="all">
                <AlertList alerts={alerts} onDismiss={handleDismiss} />
              </TabsContent>

              <TabsContent value="critical">
                <AlertList alerts={criticalAlerts} onDismiss={handleDismiss} />
              </TabsContent>

              <TabsContent value="warning">
                <AlertList alerts={warningAlerts} onDismiss={handleDismiss} />
              </TabsContent>

              <TabsContent value="unread">
                <AlertList alerts={unreadAlerts} onDismiss={handleDismiss} />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Prediction Engine Info */}
        <Card className="border-primary/20 bg-accent">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <div className="h-2 w-2 animate-status-pulse rounded-full bg-primary" />
              Bottleneck Prediction Engine
            </CardTitle>
            <CardDescription>
              Rule-based predictions running every 5 minutes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-card p-4">
                <p className="text-sm font-medium text-foreground">Queue Threshold</p>
                <p className="text-xs text-muted-foreground">
                  Alert if queue exceeds department limit
                </p>
              </div>
              <div className="rounded-lg bg-card p-4">
                <p className="text-sm font-medium text-foreground">Wait Time Threshold</p>
                <p className="text-xs text-muted-foreground">
                  Alert if avg wait time exceeds limit
                </p>
              </div>
              <div className="rounded-lg bg-card p-4">
                <p className="text-sm font-medium text-foreground">Utilization Threshold</p>
                <p className="text-xs text-muted-foreground">
                  Alert if staff utilization {'>'} 80%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default Alerts;
