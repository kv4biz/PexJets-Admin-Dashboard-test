import { useState } from 'react';
import { Card, CardContent, CardHeader } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { mockEmptyLegs } from '../../lib/mock-data';
import { EmptyLeg } from '../../lib/types';
import { toast } from 'sonner@2.0.3';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

export function EmptyLegsPage() {
  const [emptyLegs, setEmptyLegs] = useState(mockEmptyLegs);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingLeg, setEditingLeg] = useState<EmptyLeg | null>(null);

  const [formData, setFormData] = useState({
    from: '',
    to: '',
    date: '',
    fleet: '',
    totalSeats: 8,
    seatsLeft: 8,
    discount: 10,
    status: 'Available' as EmptyLeg['status'],
  });

  const resetForm = () => {
    setFormData({
      from: '',
      to: '',
      date: '',
      fleet: '',
      totalSeats: 8,
      seatsLeft: 8,
      discount: 10,
      status: 'Available',
    });
  };

  const handleAdd = () => {
    resetForm();
    setEditingLeg(null);
    setShowAddModal(true);
  };

  const handleEdit = (leg: EmptyLeg) => {
    setFormData({
      from: leg.from,
      to: leg.to,
      date: leg.date,
      fleet: leg.fleet,
      totalSeats: leg.totalSeats,
      seatsLeft: leg.seatsLeft,
      discount: leg.discount,
      status: leg.status,
    });
    setEditingLeg(leg);
    setShowAddModal(true);
  };

  const handleDelete = (leg: EmptyLeg) => {
    if (confirm(`Delete empty leg ${leg.from} → ${leg.to}?`)) {
      setEmptyLegs(emptyLegs.filter(l => l.id !== leg.id));
      toast.success('Empty leg deleted successfully');
    }
  };

  const handleSave = () => {
    if (!formData.from || !formData.to || !formData.date || !formData.fleet) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (editingLeg) {
      setEmptyLegs(emptyLegs.map(l =>
        l.id === editingLeg.id ? { ...editingLeg, ...formData } : l
      ));
      toast.success('Empty leg updated successfully');
    } else {
      const newLeg: EmptyLeg = {
        id: String(emptyLegs.length + 1),
        ...formData,
      };
      setEmptyLegs([...emptyLegs, newLeg]);
      toast.success('Empty leg created successfully');
    }
    setShowAddModal(false);
    resetForm();
  };

  const getStatusColor = (status: EmptyLeg['status']) => {
    switch (status) {
      case 'Available':
        return 'default';
      case 'Reserved':
        return 'secondary';
      case 'Sold':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-slate-900">Empty Legs</h1>
          <p className="text-slate-600 mt-1">Manage available empty leg flights</p>
        </div>
        <Button onClick={handleAdd}>
          <Plus className="w-4 h-4 mr-2" />
          Create Empty Leg
        </Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>From</TableHead>
                  <TableHead>To</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Fleet</TableHead>
                  <TableHead>Seats Availability</TableHead>
                  <TableHead>Discount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {emptyLegs.map((leg) => (
                  <TableRow key={leg.id}>
                    <TableCell className="text-slate-900">{leg.from}</TableCell>
                    <TableCell className="text-slate-900">{leg.to}</TableCell>
                    <TableCell>{leg.date}</TableCell>
                    <TableCell>{leg.fleet}</TableCell>
                    <TableCell>
                      <div className="space-y-2 min-w-[150px]">
                        <div className="flex justify-between text-slate-600">
                          <span>{leg.seatsLeft} / {leg.totalSeats} available</span>
                        </div>
                        <Progress
                          value={(leg.seatsLeft / leg.totalSeats) * 100}
                          className="h-2"
                        />
                      </div>
                    </TableCell>
                    <TableCell>{leg.discount}%</TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(leg.status)}>
                        {leg.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(leg)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(leg)}
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {emptyLegs.map((leg) => (
              <Card key={leg.id}>
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-slate-900">{leg.from} → {leg.to}</h3>
                      <p className="text-slate-600">{leg.date}</p>
                    </div>
                    <Badge variant={getStatusColor(leg.status)}>
                      {leg.status}
                    </Badge>
                  </div>
                  <div className="space-y-3 mb-4">
                    <div>
                      <p className="text-slate-600">Fleet: {leg.fleet}</p>
                    </div>
                    <div>
                      <div className="flex justify-between text-slate-600 mb-2">
                        <span>Seats: {leg.seatsLeft} / {leg.totalSeats}</span>
                        <span>Discount: {leg.discount}%</span>
                      </div>
                      <Progress
                        value={(leg.seatsLeft / leg.totalSeats) * 100}
                        className="h-2"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1" onClick={() => handleEdit(leg)}>
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1" onClick={() => handleDelete(leg)}>
                      <Trash2 className="w-4 h-4 mr-2 text-red-500" />
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {emptyLegs.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-500">No empty legs available</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add/Edit Modal */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingLeg ? 'Edit Empty Leg' : 'Create Empty Leg'}</DialogTitle>
            <DialogDescription>
              {editingLeg ? 'Update empty leg details' : 'Enter details for the new empty leg'}
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="from">From *</Label>
              <Input
                id="from"
                placeholder="e.g., Ibiza"
                value={formData.from}
                onChange={(e) => setFormData({ ...formData, from: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="to">To *</Label>
              <Input
                id="to"
                placeholder="e.g., Geneva"
                value={formData.to}
                onChange={(e) => setFormData({ ...formData, to: e.target.value })}
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="date">Date *</Label>
              <Input
                id="date"
                placeholder="e.g., Dec 3, 2025"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="fleet">Fleet *</Label>
              <Input
                id="fleet"
                placeholder="e.g., Citation XLS"
                value={formData.fleet}
                onChange={(e) => setFormData({ ...formData, fleet: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="totalSeats">Total Seats</Label>
              <Input
                id="totalSeats"
                type="number"
                value={formData.totalSeats}
                onChange={(e) => setFormData({ ...formData, totalSeats: parseInt(e.target.value) || 0 })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="seatsLeft">Seats Available</Label>
              <Input
                id="seatsLeft"
                type="number"
                value={formData.seatsLeft}
                onChange={(e) => setFormData({ ...formData, seatsLeft: parseInt(e.target.value) || 0 })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="discount">Discount (%)</Label>
              <Input
                id="discount"
                type="number"
                value={formData.discount}
                onChange={(e) => setFormData({ ...formData, discount: parseInt(e.target.value) || 0 })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value: EmptyLeg['status']) => setFormData({ ...formData, status: value })}
              >
                <SelectTrigger id="status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Available">Available</SelectItem>
                  <SelectItem value="Reserved">Reserved</SelectItem>
                  <SelectItem value="Sold">Sold</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              {editingLeg ? 'Update' : 'Create'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
