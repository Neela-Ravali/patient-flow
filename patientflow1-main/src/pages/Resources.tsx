import { useState } from 'react';
import { Layout } from '@/components/Layout';
import { ResourceGrid } from '@/components/ResourceCard';
import { mockResources } from '@/lib/mockData';
import { Resource, Department, DEPARTMENTS } from '@/lib/types';
import { Users, DoorOpen, Plus, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const Resources = () => {
  const [resources, setResources] = useState<Resource[]>(mockResources);
  const [departmentFilter, setDepartmentFilter] = useState<Department | 'all'>('all');
  const [activeTab, setActiveTab] = useState<'all' | 'staff' | 'rooms'>('all');

  const filteredResources = resources.filter((r) => {
    const matchesDept = departmentFilter === 'all' || r.department === departmentFilter;
    const matchesType =
      activeTab === 'all' ||
      (activeTab === 'staff' && r.type === 'staff') ||
      (activeTab === 'rooms' && r.type === 'room');
    return matchesDept && matchesType;
  });

  const handleStatusChange = (id: string, status: Resource['status']) => {
    setResources((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status, currentPatientId: status === 'available' ? undefined : r.currentPatientId } : r))
    );
    toast.success('Status updated', {
      description: `Resource marked as ${status}`,
    });
  };

  const stats = {
    totalStaff: resources.filter((r) => r.type === 'staff').length,
    availableStaff: resources.filter((r) => r.type === 'staff' && r.status === 'available').length,
    totalRooms: resources.filter((r) => r.type === 'room').length,
    availableRooms: resources.filter((r) => r.type === 'room' && r.status === 'available').length,
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Resources</h1>
            <p className="text-sm text-muted-foreground">
              Manage staff and room availability
            </p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Resource
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0 }}
          >
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-2.5">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.totalStaff}</p>
                    <p className="text-xs text-muted-foreground">Total Staff</p>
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
            <Card className="border-status-available/30 bg-status-available-bg">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-status-available/20 p-2.5">
                    <Users className="h-5 w-5 text-status-available" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.availableStaff}</p>
                    <p className="text-xs text-muted-foreground">Staff Available</p>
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
                    <DoorOpen className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.totalRooms}</p>
                    <p className="text-xs text-muted-foreground">Total Rooms</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="border-status-available/30 bg-status-available-bg">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-status-available/20 p-2.5">
                    <DoorOpen className="h-5 w-5 text-status-available" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.availableRooms}</p>
                    <p className="text-xs text-muted-foreground">Rooms Available</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Filters and Content */}
        <Card>
          <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-base font-semibold">Resource Directory</CardTitle>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <Select
                  value={departmentFilter}
                  onValueChange={(v) => setDepartmentFilter(v as Department | 'all')}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="All Departments" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    {Object.entries(DEPARTMENTS).map(([key, config]) => (
                      <SelectItem key={key} value={key}>
                        {config.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)}>
              <TabsList className="mb-6">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="staff">Staff</TabsTrigger>
                <TabsTrigger value="rooms">Rooms</TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab}>
                <ResourceGrid
                  resources={filteredResources}
                  onStatusChange={handleStatusChange}
                />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default Resources;
