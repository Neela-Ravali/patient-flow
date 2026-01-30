import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { StatCard } from '@/components/StatCard';
import { QueueCard } from '@/components/QueueCard';
import { AlertList } from '@/components/AlertItem';
import { mockDepartmentStats, mockAlerts, mockPatients } from '@/lib/mockData';
import { DepartmentStats, Alert } from '@/lib/types';
import { Users, Clock, Activity, TrendingUp, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';

// Simulated real-time data updates
const useRealtimeStats = () => {
  const [stats, setStats] = useState<DepartmentStats[]>(mockDepartmentStats);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prev) =>
        prev.map((stat) => ({
          ...stat,
          queueLength: Math.max(0, stat.queueLength + Math.floor(Math.random() * 3) - 1),
          avgWaitTime: Math.max(1, stat.avgWaitTime + Math.floor(Math.random() * 5) - 2),
          staffUtilization: Math.min(100, Math.max(30, stat.staffUtilization + Math.floor(Math.random() * 10) - 5)),
          activePatients: Math.max(0, stat.activePatients + Math.floor(Math.random() * 3) - 1),
        }))
      );
      setLastUpdate(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return { stats, lastUpdate };
};

const Dashboard = () => {
  const { stats, lastUpdate } = useRealtimeStats();
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);

  const totalPatients = stats.reduce((acc, s) => acc + s.activePatients, 0);
  const totalQueue = stats.reduce((acc, s) => acc + s.queueLength, 0);
  const avgWaitTime = Math.round(stats.reduce((acc, s) => acc + s.avgWaitTime, 0) / stats.length);
  const avgUtilization = Math.round(stats.reduce((acc, s) => acc + s.staffUtilization, 0) / stats.length);

  const handleDismissAlert = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const utilizationData = stats.map((s) => ({
    name: s.department.charAt(0).toUpperCase() + s.department.slice(0, 3),
    utilization: s.staffUtilization,
    queue: s.queueLength,
  }));

  const hourlyData = Array.from({ length: 8 }, (_, i) => ({
    hour: `${9 + i}:00`,
    patients: Math.floor(Math.random() * 20) + 10,
    waitTime: Math.floor(Math.random() * 15) + 5,
  }));

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Operations Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              Real-time patient flow monitoring for Sankara Eye Hospital
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-lg bg-accent px-3 py-1.5">
              <div className="h-2 w-2 animate-status-pulse rounded-full bg-status-available" />
              <span className="text-xs font-medium text-accent-foreground">
                Live • Updated {lastUpdate.toLocaleTimeString()}
              </span>
            </div>
            <Button variant="outline" size="icon">
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* KPI Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Active Patients"
            value={totalPatients}
            subtitle="Currently in hospital"
            icon={Users}
            variant="primary"
            trend={{ value: 12, isPositive: true }}
          />
          <StatCard
            title="Total Queue"
            value={totalQueue}
            subtitle="Waiting across departments"
            icon={Activity}
            variant={totalQueue > 20 ? 'warning' : 'default'}
          />
          <StatCard
            title="Avg Wait Time"
            value={`${avgWaitTime}m`}
            subtitle="Across all departments"
            icon={Clock}
            variant={avgWaitTime > 20 ? 'warning' : 'success'}
          />
          <StatCard
            title="Staff Utilization"
            value={`${avgUtilization}%`}
            subtitle="Average utilization"
            icon={TrendingUp}
            variant={avgUtilization > 85 ? 'critical' : avgUtilization > 70 ? 'warning' : 'success'}
          />
        </div>

        {/* Queue Cards Grid */}
        <div>
          <h2 className="mb-4 text-lg font-semibold text-foreground">Department Queues</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {stats.map((stat) => (
              <QueueCard key={stat.department} stats={stat} />
            ))}
          </div>
        </div>

        {/* Charts and Alerts Row */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Utilization Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-base font-semibold">Staff Utilization by Department</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={utilizationData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis 
                      dataKey="name" 
                      tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                      axisLine={{ stroke: 'hsl(var(--border))' }}
                    />
                    <YAxis 
                      tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                      axisLine={{ stroke: 'hsl(var(--border))' }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                    />
                    <Bar 
                      dataKey="utilization" 
                      fill="hsl(var(--primary))" 
                      radius={[4, 4, 0, 0]}
                      name="Utilization %"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Recent Alerts */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base font-semibold">Recent Alerts</CardTitle>
              <Button variant="ghost" size="sm" className="text-xs">
                View All
              </Button>
            </CardHeader>
            <CardContent>
              <AlertList 
                alerts={alerts.filter((a) => !a.isRead)} 
                onDismiss={handleDismissAlert}
                maxItems={3}
              />
            </CardContent>
          </Card>
        </div>

        {/* Hourly Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">Today's Patient Flow</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={hourlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="hour" 
                    tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                    axisLine={{ stroke: 'hsl(var(--border))' }}
                  />
                  <YAxis 
                    tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                    axisLine={{ stroke: 'hsl(var(--border))' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="patients" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--primary))', strokeWidth: 0 }}
                    name="Patients"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="waitTime" 
                    stroke="hsl(var(--chart-3))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--chart-3))', strokeWidth: 0 }}
                    name="Avg Wait (min)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default Dashboard;
