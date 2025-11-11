import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { mockFleets } from '../../lib/mock-data';
import { Fleet } from '../../lib/types';
import { toast } from 'sonner@2.0.3';
import { Plus, Search, Edit, Trash2, Upload } from 'lucide-react';

export function FleetsPage() {
  const [fleets, setFleets] = useState(mockFleets);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingFleet, setEditingFleet] = useState<Fleet | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    registration: '',
    category: 'Light' as Fleet['category'],
    seats: 6,
    luggage: 4,
    interiorHeight: 5.0,
    interiorWidth: 5.0,
    cruiseSpeed: 400,
    status: 'Available' as Fleet['status'],
  });

  const filteredFleets = fleets.filter((fleet) => {
    const matchesSearch = fleet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fleet.registration.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || fleet.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || fleet.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const resetForm = () => {
    setFormData({
      name: '',
      registration: '',
      category: 'Light',
      seats: 6,
      luggage: 4,
      interiorHeight: 5.0,
      interiorWidth: 5.0,
      cruiseSpeed: 400,
      status: 'Available',
    });
  };

  const handleAdd = () => {
    resetForm();
    setEditingFleet(null);
    setShowAddModal(true);
  };

  const handleEdit = (fleet: Fleet) => {
    setFormData({
      name: fleet.name,
      registration: fleet.registration,
      category: fleet.category,
      seats: fleet.seats,
      luggage: fleet.luggage,
      interiorHeight: fleet.interiorHeight,
      interiorWidth: fleet.interiorWidth,
      cruiseSpeed: fleet.cruiseSpeed,
      status: fleet.status,
    });
    setEditingFleet(fleet);
    setShowAddModal(true);
  };

  const handleDelete = (fleet: Fleet) => {
    if (confirm(`Are you sure you want to delete ${fleet.name}?`)) {
      setFleets(fleets.filter(f => f.id !== fleet.id));
      toast.success(`Fleet ${fleet.name} deleted successfully`);
    }
  };

  const handleSave = () => {
    if (!formData.name || !formData.registration) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (editingFleet) {
      setFleets(fleets.map(f =>
        f.id === editingFleet.id
          ? { ...editingFleet, ...formData }
          : f
      ));
      toast.success(`Fleet ${formData.name} updated successfully`);
    } else {
      const newFleet: Fleet = {
        id: String(fleets.length + 1),
        ...formData,
        images: [],
      };
      setFleets([...fleets, newFleet]);
      toast.success(`Fleet ${formData.name} added successfully`);
    }
    setShowAddModal(false);
    resetForm();
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-slate-900">Fleet Management</h1>
          <p className="text-slate-600 mt-1">Manage your aircraft fleet</p>
        </div>
        <Button onClick={handleAdd}>
          <Plus className="w-4 h-4 mr-2" />
          Add Fleet
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search fleets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Light">Light</SelectItem>
                <SelectItem value="Midsize">Midsize</SelectItem>
                <SelectItem value="Heavy">Heavy</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Available">Available</SelectItem>
                <SelectItem value="Maintenance">Maintenance</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Seats</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Cruise Speed</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFleets.map((fleet) => (
                  <TableRow key={fleet.id}>
                    <TableCell>
                      <div>
                        <div className="text-slate-900">{fleet.name}</div>
                        <div className="text-slate-500">{fleet.registration}</div>
                      </div>
                    </TableCell>
                    <TableCell>{fleet.category}</TableCell>
                    <TableCell>{fleet.seats}</TableCell>
                    <TableCell>
                      <Badge variant={fleet.status === 'Available' ? 'default' : 'secondary'}>
                        {fleet.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{fleet.cruiseSpeed} knots</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(fleet)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(fleet)}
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
            {filteredFleets.map((fleet) => (
              <Card key={fleet.id}>
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-slate-900">{fleet.name}</h3>
                      <p className="text-slate-500">{fleet.registration}</p>
                    </div>
                    <Badge variant={fleet.status === 'Available' ? 'default' : 'secondary'}>
                      {fleet.status}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-slate-600 mb-4">
                    <div>Category: {fleet.category}</div>
                    <div>Seats: {fleet.seats}</div>
                    <div className="col-span-2">Cruise Speed: {fleet.cruiseSpeed} knots</div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1" onClick={() => handleEdit(fleet)}>
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1" onClick={() => handleDelete(fleet)}>
                      <Trash2 className="w-4 h-4 mr-2 text-red-500" />
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredFleets.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-500">No fleets found matching your filters</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add/Edit Modal */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingFleet ? 'Edit Fleet' : 'Add New Fleet'}</DialogTitle>
            <DialogDescription>
              {editingFleet ? 'Update fleet information' : 'Enter details for the new aircraft'}
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Aircraft Name *</Label>
              <Input
                id="name"
                placeholder="e.g., Gulfstream G280"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="registration">Registration *</Label>
              <Input
                id="registration"
                placeholder="e.g., N280GS"
                value={formData.registration}
                onChange={(e) => setFormData({ ...formData, registration: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select
                value={formData.category}
                onValueChange={(value: Fleet['category']) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger id="category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Light">Light</SelectItem>
                  <SelectItem value="Midsize">Midsize</SelectItem>
                  <SelectItem value="Heavy">Heavy</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value: Fleet['status']) => setFormData({ ...formData, status: value })}
              >
                <SelectTrigger id="status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Available">Available</SelectItem>
                  <SelectItem value="Maintenance">Maintenance</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="seats">Seats</Label>
              <Input
                id="seats"
                type="number"
                value={formData.seats}
                onChange={(e) => setFormData({ ...formData, seats: parseInt(e.target.value) || 0 })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="luggage">Luggage Capacity</Label>
              <Input
                id="luggage"
                type="number"
                value={formData.luggage}
                onChange={(e) => setFormData({ ...formData, luggage: parseInt(e.target.value) || 0 })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="interiorHeight">Interior Height (ft)</Label>
              <Input
                id="interiorHeight"
                type="number"
                step="0.1"
                value={formData.interiorHeight}
                onChange={(e) => setFormData({ ...formData, interiorHeight: parseFloat(e.target.value) || 0 })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="interiorWidth">Interior Width (ft)</Label>
              <Input
                id="interiorWidth"
                type="number"
                step="0.1"
                value={formData.interiorWidth}
                onChange={(e) => setFormData({ ...formData, interiorWidth: parseFloat(e.target.value) || 0 })}
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="cruiseSpeed">Cruise Speed (knots)</Label>
              <Input
                id="cruiseSpeed"
                type="number"
                value={formData.cruiseSpeed}
                onChange={(e) => setFormData({ ...formData, cruiseSpeed: parseInt(e.target.value) || 0 })}
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label>Aircraft Images</Label>
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-slate-400 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-slate-600">Click to upload images (Cloudinary integration)</p>
                <p className="text-slate-500 mt-1">PNG, JPG up to 10MB</p>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              {editingFleet ? 'Update Fleet' : 'Add Fleet'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
