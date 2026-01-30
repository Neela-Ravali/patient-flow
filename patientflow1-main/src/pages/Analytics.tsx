import { Layout } from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DEPARTMENTS } from '@/lib/types';
import { Calendar, TrendingUp, Clock, Users, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts';

// Mock historical data
const dailyVisitsData = [
  { day: 'Mon', patients: 145, newPatients: 89, followUps: 56 },
  { day: 'Tue', patients: 162, newPatients: 98, followUps: 64 },
  { day: 'Wed', patients: 178, newPatients: 105, followUps: 73 },
  { day: 'Thu', patients: 155, newPatients: 92, followUps: 63 },
  { day: 'Fri', patients: 189, newPatients: 118, followUps: 71 },
  { day: 'Sat', patients: 134, newPatients: 78, followUps: 56 },
  { day: 'Sun', patients: 98, newPatients: 52, followUps: 46 },
];

const hourlyPatternData = [
  { hour: '08:00', patients: 12 },
  { hour: '09:00', patients: 28 },
  { hour: '10:00', patients: 42 },
  { hour: '11:00', patients: 38 },
  { hour: '12:00', patients: 25 },
  { hour: '13:00', patients: 18 },
  { hour: '14:00', patients: 35 },
  { hour: '15:00', patients: 45 },
  { hour: '16:00', patients: 32 },
  { hour: '17:00', patients: 20 },
];

const departmentDistribution = [
  { name: 'Registration', value: 100, color: 'hsl(var(--dept-registration))' },
  { name: 'Diagnostics', value: 85, color: 'hsl(var(--dept-diagnostics))' },
  { name: 'Consultation', value: 75, color: 'hsl(var(--dept-consultation))' },
  { name: 'Procedures', value: 35, color: 'hsl(var(--dept-procedures))' },
  { name: 'Pharmacy', value: 90, color: 'hsl(var(--dept-pharmacy))' },
];

const waitTimeHistory = [
  { date: 'Week 1', registration: 8, diagnostics: 18, consultation: 22, pharmacy: 5 },
  { date: 'Week 2', registration: 10, diagnostics: 20, consultation: 25, pharmacy: 7 },
  { date: 'Week 3', registration: 7, diagnostics: 15, consultation: 20, pharmacy: 4 },
  { date: 'Week 4', registration: 9, diagnostics: 22, consultation: 28, pharmacy: 6 },
];

const alertHistory = [
  { date: 'Mon', critical: 2, warning: 5, info: 8 },
  { date: 'Tue', critical: 1, warning: 7, info: 12 },
  { date: 'Wed', critical: 3, warning: 4, info: 6 },
  { date: 'Thu', critical: 0, warning: 6, info: 10 },
  { date: 'Fri', critical: 4, warning: 8, info: 5 },
  { date: 'Sat', critical: 1, warning: 3, info: 7 },
  { date: 'Sun', critical: 0, warning: 2, info: 4 },
];

const Analytics = () => {
  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
            <p className="text-sm text-muted-foreground">
              Historical data and performance insights
            </p>
          </div>
          <Select defaultValue="week">
            <SelectTrigger className="w-[180px]">
              <Calendar className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Summary Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-2.5">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">1,061</p>
                    <p className="text-xs text-muted-foreground">Total Visits (Week)</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="border-status-available/30 bg-status-available-bg">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-status-available/20 p-2.5">
                    <TrendingUp className="h-5 w-5 text-status-available" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">+12%</p>
                    <p className="text-xs text-muted-foreground">vs Last Week</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-2.5">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">16m</p>
                    <p className="text-xs text-muted-foreground">Avg Wait Time</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-2.5">
                    <BarChart3 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">72%</p>
                    <p className="text-xs text-muted-foreground">Avg Utilization</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Charts */}
        <Tabs defaultValue="visits">
          <TabsList>
            <TabsTrigger value="visits">Patient Visits</TabsTrigger>
            <TabsTrigger value="waittime">Wait Times</TabsTrigger>
            <TabsTrigger value="alerts">Alert History</TabsTrigger>
          </TabsList>

          <TabsContent value="visits" className="mt-6 space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Daily Visits Chart */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-base">Daily Patient Visits</CardTitle>
                  <CardDescription>New patients vs follow-ups this week</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={dailyVisitsData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="day" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                        <YAxis tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px',
                          }}
                        />
                        <Bar dataKey="newPatients" name="New Patients" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="followUps" name="Follow-ups" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Department Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Department Load</CardTitle>
                  <CardDescription>Patient distribution</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={departmentDistribution}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {departmentDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px',
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 space-y-2">
                    {departmentDistribution.map((dept) => (
                      <div key={dept.name} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 rounded" style={{ backgroundColor: dept.color }} />
                          <span className="text-muted-foreground">{dept.name}</span>
                        </div>
                        <span className="font-medium text-foreground">{dept.value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Hourly Pattern */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Peak Hours Analysis</CardTitle>
                <CardDescription>Patient arrivals by hour</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={hourlyPatternData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="hour" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                      <YAxis tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px',
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="patients"
                        stroke="hsl(var(--primary))"
                        fill="hsl(var(--primary) / 0.2)"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="waittime" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Wait Time Trends by Department</CardTitle>
                <CardDescription>Average wait times over the past 4 weeks (minutes)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={waitTimeHistory}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="date" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                      <YAxis tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px',
                        }}
                      />
                      <Line type="monotone" dataKey="registration" name="Registration" stroke="hsl(var(--dept-registration))" strokeWidth={2} />
                      <Line type="monotone" dataKey="diagnostics" name="Diagnostics" stroke="hsl(var(--dept-diagnostics))" strokeWidth={2} />
                      <Line type="monotone" dataKey="consultation" name="Consultation" stroke="hsl(var(--dept-consultation))" strokeWidth={2} />
                      <Line type="monotone" dataKey="pharmacy" name="Pharmacy" stroke="hsl(var(--dept-pharmacy))" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="alerts" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Alert Frequency</CardTitle>
                <CardDescription>Alerts triggered this week by severity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={alertHistory}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="date" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                      <YAxis tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px',
                        }}
                      />
                      <Bar dataKey="critical" name="Critical" fill="hsl(var(--alert-critical))" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="warning" name="Warning" fill="hsl(var(--alert-warning))" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="info" name="Info" fill="hsl(var(--alert-info))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default Analytics;
