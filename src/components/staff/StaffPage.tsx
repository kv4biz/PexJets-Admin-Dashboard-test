import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { UserPlus, Mail, Phone, Shield, Trash2, Edit, Bell, MessageSquare } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Staff {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'ADMIN' | 'MEMBER';
  status: 'ACTIVE' | 'INACTIVE';
  emailNotifications: boolean;
  whatsappNotifications: boolean;
  createdAt: string;
}

const mockStaff: Staff[] = [
  {
    id: '1',
    name: 'Ava Richardson',
    email: 'ava@pexjets.com',
    phone: '+1 (555) 123-4567',
    role: 'ADMIN',
    status: 'ACTIVE',
    emailNotifications: true,
    whatsappNotifications: true,
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Daniel Torres',
    email: 'daniel@pexjets.com',
    phone: '+1 (555) 234-5678',
    role: 'MEMBER',
    status: 'ACTIVE',
    emailNotifications: true,
    whatsappNotifications: false,
    createdAt: '2024-02-20',
  },
  {
    id: '3',
    name: 'Sarah Mitchell',
    email: 'sarah@pexjets.com',
    phone: '+1 (555) 345-6789',
    role: 'MEMBER',
    status: 'ACTIVE',
    emailNotifications: false,
    whatsappNotifications: true,
    createdAt: '2024-03-10',
  },
  {
    id: '4',
    name: 'Michael Chen',
    email: 'michael@pexjets.com',
    phone: '+1 (555) 456-7890',
    role: 'ADMIN',
    status: 'ACTIVE',
    emailNotifications: true,
    whatsappNotifications: true,
    createdAt: '2024-01-05',
  },
  {
    id: '5',
    name: 'Emily Davis',
    email: 'emily@pexjets.com',
    phone: '+1 (555) 567-8901',
    role: 'MEMBER',
    status: 'INACTIVE',
    emailNotifications: false,
    whatsappNotifications: false,
    createdAt: '2023-11-20',
  },
];

export function StaffPage() {
  const [staff, setStaff] = useState<Staff[]>(mockStaff);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'MEMBER' as 'ADMIN' | 'MEMBER',
    password: '',
    emailNotifications: true,
    whatsappNotifications: false,
  });

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      role: 'MEMBER',
      password: '',
      emailNotifications: true,
      whatsappNotifications: false,
    });
  };

  const handleAddStaff = () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.password) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newStaff: Staff = {
      id: String(staff.length + 1),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      role: formData.role,
      status: 'ACTIVE',
      emailNotifications: formData.emailNotifications,
      whatsappNotifications: formData.whatsappNotifications,
      createdAt: new Date().toISOString().split('T')[0],
    };

    setStaff([...staff, newStaff]);
    toast.success(`Staff member ${formData.name} added successfully`);
    setShowAddDialog(false);
    resetForm();
  };

  const handleEditStaff = () => {
    if (!selectedStaff) return;

    const updatedStaff = staff.map((s) =>
      s.id === selectedStaff.id
        ? {
            ...s,
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            role: formData.role,
            emailNotifications: formData.emailNotifications,
            whatsappNotifications: formData.whatsappNotifications,
          }
        : s
    );

    setStaff(updatedStaff);
    toast.success(`Staff member updated successfully`);
    setShowEditDialog(false);
    setSelectedStaff(null);
    resetForm();
  };

  const handleDeleteStaff = (id: string) => {
    const staffMember = staff.find((s) => s.id === id);
    if (staffMember) {
      setStaff(staff.filter((s) => s.id !== id));
      toast.success(`Staff member ${staffMember.name} removed`);
    }
  };

  const handleToggleNotification = (id: string, type: 'email' | 'whatsapp') => {
    const updatedStaff = staff.map((s) => {
      if (s.id === id) {
        if (type === 'email') {
          return { ...s, emailNotifications: !s.emailNotifications };
        } else {
          return { ...s, whatsappNotifications: !s.whatsappNotifications };
        }
      }
      return s;
    });

    setStaff(updatedStaff);
    const staffMember = staff.find((s) => s.id === id);
    toast.success(`${type === 'email' ? 'Email' : 'WhatsApp'} notifications ${type === 'email' ? (staffMember?.emailNotifications ? 'disabled' : 'enabled') : (staffMember?.whatsappNotifications ? 'disabled' : 'enabled')} for ${staffMember?.name}`);
  };

  const openEditDialog = (staffMember: Staff) => {
    setSelectedStaff(staffMember);
    setFormData({
      name: staffMember.name,
      email: staffMember.email,
      phone: staffMember.phone,
      role: staffMember.role,
      password: '',
      emailNotifications: staffMember.emailNotifications,
      whatsappNotifications: staffMember.whatsappNotifications,
    });
    setShowEditDialog(true);
  };

  const filteredStaff = staff.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeStaffCount = staff.filter((s) => s.status === 'ACTIVE').length;
  const adminCount = staff.filter((s) => s.role === 'ADMIN').length;

  return (
    <div className="p-4 md:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-slate-900">Staff Management</h1>
          <p className="text-slate-600 mt-1">Manage team members and their permissions</p>
        </div>
        <Button onClick={() => setShowAddDialog(true)} style={{ backgroundColor: '#0C0C0C' }}>
          <UserPlus className="w-4 h-4 mr-2" />
          Add Staff Member
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Total Staff</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-slate-900">{staff.length}</div>
            <p className="text-slate-600 mt-1">Team members</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Active Staff</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-slate-900">{activeStaffCount}</div>
            <p className="text-slate-600 mt-1">Currently active</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Administrators</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-slate-900">{adminCount}</div>
            <p className="text-slate-600 mt-1">Admin accounts</p>
          </CardContent>
        </Card>
      </div>

      {/* Staff Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <CardTitle>All Staff Members</CardTitle>
              <CardDescription>View and manage your team</CardDescription>
            </div>
            <Input
              placeholder="Search staff..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="md:w-72"
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Email Notifications</TableHead>
                  <TableHead>WhatsApp Notifications</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStaff.map((staffMember) => (
                  <TableRow key={staffMember.id}>
                    <TableCell>
                      <div>
                        <div className="text-slate-900">{staffMember.name}</div>
                        <div className="text-slate-500">{staffMember.email}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-slate-600">
                        <Phone className="w-4 h-4" />
                        {staffMember.phone}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={staffMember.role === 'ADMIN' ? 'default' : 'secondary'}
                        style={staffMember.role === 'ADMIN' ? { backgroundColor: '#0C0C0C' } : {}}
                      >
                        <Shield className="w-3 h-3 mr-1" />
                        {staffMember.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={staffMember.status === 'ACTIVE' ? 'default' : 'secondary'}>
                        {staffMember.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={staffMember.emailNotifications}
                          onCheckedChange={() => handleToggleNotification(staffMember.id, 'email')}
                        />
                        <Mail className="w-4 h-4 text-slate-400" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={staffMember.whatsappNotifications}
                          onCheckedChange={() => handleToggleNotification(staffMember.id, 'whatsapp')}
                        />
                        <MessageSquare className="w-4 h-4 text-slate-400" />
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openEditDialog(staffMember)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteStaff(staffMember.id)}
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Add Staff Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Staff Member</DialogTitle>
            <DialogDescription>Create a new staff account with role and permissions</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                placeholder="john@pexjets.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password *</Label>
              <Input
                id="password"
                type="password"
                placeholder="Create a secure password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Select
                value={formData.role}
                onValueChange={(value: 'ADMIN' | 'MEMBER') =>
                  setFormData({ ...formData, role: value })
                }
              >
                <SelectTrigger id="role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="MEMBER">Member</SelectItem>
                  <SelectItem value="ADMIN">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3 pt-2">
              <Label>Notification Preferences</Label>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-700">Email Notifications</span>
                </div>
                <Switch
                  checked={formData.emailNotifications}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, emailNotifications: checked })
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-700">WhatsApp Notifications</span>
                </div>
                <Switch
                  checked={formData.whatsappNotifications}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, whatsappNotifications: checked })
                  }
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => { setShowAddDialog(false); resetForm(); }}>
              Cancel
            </Button>
            <Button onClick={handleAddStaff} style={{ backgroundColor: '#0C0C0C' }}>
              Add Staff Member
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Staff Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Staff Member</DialogTitle>
            <DialogDescription>Update staff information and permissions</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Full Name</Label>
              <Input
                id="edit-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-email">Email Address</Label>
              <Input
                id="edit-email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-phone">Phone Number</Label>
              <Input
                id="edit-phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-role">Role</Label>
              <Select
                value={formData.role}
                onValueChange={(value: 'ADMIN' | 'MEMBER') =>
                  setFormData({ ...formData, role: value })
                }
              >
                <SelectTrigger id="edit-role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="MEMBER">Member</SelectItem>
                  <SelectItem value="ADMIN">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3 pt-2">
              <Label>Notification Preferences</Label>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-700">Email Notifications</span>
                </div>
                <Switch
                  checked={formData.emailNotifications}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, emailNotifications: checked })
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-700">WhatsApp Notifications</span>
                </div>
                <Switch
                  checked={formData.whatsappNotifications}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, whatsappNotifications: checked })
                  }
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => { setShowEditDialog(false); resetForm(); }}>
              Cancel
            </Button>
            <Button onClick={handleEditStaff} style={{ backgroundColor: '#0C0C0C' }}>
              Update Staff Member
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
