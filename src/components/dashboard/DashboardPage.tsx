import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { dashboardStats, monthlyFlightsData, fleetUtilizationData, mockAuditLogs } from '../../lib/mock-data';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Plane, FileText, CheckCircle, Route, Plus, Bell, Activity } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

const COLORS = ['#0f172a', '#334155', '#64748b', '#94a3b8', '#cbd5e1'];

interface DashboardPageProps {
  onNavigate: (page: string) => void;
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const recentActivity = mockAuditLogs.slice(0, 8);

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-slate-900">Dashboard</h1>
          <p className="text-slate-600 mt-1">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => onNavigate('fleets')} size="sm" style={{ backgroundColor: '#0C0C0C' }}>
            <Plus className="w-4 h-4 mr-2" />
            Add Fleet
          </Button>
          <Button onClick={() => onNavigate('empty-legs')} size="sm" variant="outline">
            <Route className="w-4 h-4 mr-2" />
            Empty Leg
          </Button>
          <Button onClick={() => onNavigate('notifications')} size="sm" variant="outline">
            <Bell className="w-4 h-4 mr-2" />
            Announcement
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle>Active Fleets</CardTitle>
            <Plane className="w-4 h-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-slate-900">{dashboardStats.fleets_active}</div>
            <p className="text-slate-600 mt-1">Ready for service</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle>Pending Quotes</CardTitle>
            <FileText className="w-4 h-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-slate-900">{dashboardStats.pending_quotes}</div>
            <p className="text-slate-600 mt-1">Awaiting review</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle>Approved Flights</CardTitle>
            <CheckCircle className="w-4 h-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-slate-900">{dashboardStats.approved_flights}</div>
            <p className="text-slate-600 mt-1">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle>Active Empty Legs</CardTitle>
            <Route className="w-4 h-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-slate-900">{dashboardStats.empty_legs_active}</div>
            <p className="text-slate-600 mt-1">Available deals</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Approved Flights</CardTitle>
            <CardDescription>Flight approvals over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyFlightsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="flights" fill="#0f172a" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Fleet Utilization</CardTitle>
            <CardDescription>Most frequently chartered aircraft</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={fleetUtilizationData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {fleetUtilizationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Real-time Activity Feed */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Real-time Activity
              </CardTitle>
              <CardDescription>Recent actions and updates</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((log) => (
              <div key={log.id} className="flex items-start gap-4 pb-4 border-b border-slate-100 last:border-0">
                <div className="w-2 h-2 bg-slate-900 rounded-full mt-2 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-slate-900">
                    <span>{log.user}</span> {log.action}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span className="text-slate-600">{log.resource}</span>
                    <span className="text-slate-400">•</span>
                    <span className="text-slate-500">
                      {new Date(log.timestamp).toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </div>
                <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-nowrap shrink-0">
                  {log.type.replace('_', ' ')}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="text-center text-slate-500 py-4">
        Empowered by ElVora
      </div>
    </div>
  );
}