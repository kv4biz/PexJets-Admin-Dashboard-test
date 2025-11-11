import { useState } from 'react';
import { Card, CardContent, CardHeader } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { mockQuotes } from '../../lib/mock-data';
import { Quote } from '../../lib/types';
import { toast } from 'sonner@2.0.3';
import { Search, Eye, CheckCircle, XCircle, Mail, MessageCircle, FileText } from 'lucide-react';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';

export function QuotesPage() {
  const [quotes, setQuotes] = useState(mockQuotes);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const filteredQuotes = quotes.filter((quote) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      quote.clientName.toLowerCase().includes(searchLower) ||
      quote.route.toLowerCase().includes(searchLower) ||
      quote.fleet.toLowerCase().includes(searchLower)
    );
  });

  const handleView = (quote: Quote) => {
    setSelectedQuote(quote);
    setShowDetailsModal(true);
  };

  const handleStatusChange = (quoteId: string, newStatus: Quote['status']) => {
    setQuotes(quotes.map(q => 
      q.id === quoteId ? { ...q, status: newStatus } : q
    ));
    toast.success(`Quote status updated to ${newStatus}`);
    setShowDetailsModal(false);
  };

  const handleSendPDF = (quote: Quote, method: 'email' | 'whatsapp') => {
    if (method === 'email') {
      toast.success(`Quote PDF sent to ${quote.email}`);
    } else {
      toast.success(`Quote PDF sent via WhatsApp to ${quote.phone || 'client'}`);
    }
  };

  const getStatusColor = (status: Quote['status']) => {
    switch (status) {
      case 'Pending':
        return 'secondary';
      case 'Confirmed':
        return 'default';
      case 'Approved':
        return 'default';
      case 'Rejected':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div>
        <h1 className="text-slate-900">Quote Management</h1>
        <p className="text-slate-600 mt-1">Review and manage flight quotes</p>
      </div>

      <Card>
        <CardHeader>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search by client, route, or fleet..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardHeader>
        <CardContent>
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Client Name</TableHead>
                  <TableHead>Route</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Fleet</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredQuotes.map((quote) => (
                  <TableRow key={quote.id}>
                    <TableCell className="text-slate-900">{quote.clientName}</TableCell>
                    <TableCell>{quote.route}</TableCell>
                    <TableCell>{quote.date}</TableCell>
                    <TableCell>{quote.fleet}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(quote.status)}>
                        {quote.status}
                      </Badge>
                    </TableCell>
                    <TableCell>${quote.price.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {quote.contact === 'Email' ? (
                          <Mail className="w-3 h-3 mr-1" />
                        ) : (
                          <MessageCircle className="w-3 h-3 mr-1" />
                        )}
                        {quote.contact}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleView(quote)}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {filteredQuotes.map((quote) => (
              <Card key={quote.id}>
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-slate-900">{quote.clientName}</h3>
                      <p className="text-slate-600">{quote.route}</p>
                    </div>
                    <Badge variant={getStatusColor(quote.status)}>
                      {quote.status}
                    </Badge>
                  </div>
                  <div className="space-y-2 text-slate-600 mb-4">
                    <div className="flex justify-between">
                      <span>Date:</span>
                      <span>{quote.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Fleet:</span>
                      <span>{quote.fleet}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Price:</span>
                      <span className="text-slate-900">${quote.price.toLocaleString()}</span>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => handleView(quote)}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredQuotes.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-500">No quotes found</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quote Details Modal */}
      <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Quote Details</DialogTitle>
            <DialogDescription>Review and manage this quote</DialogDescription>
          </DialogHeader>

          {selectedQuote && (
            <div className="space-y-6">
              {/* Client Information */}
              <div className="space-y-3">
                <h3 className="text-slate-900">Client Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-600">
                  <div>
                    <Label>Name</Label>
                    <p className="text-slate-900">{selectedQuote.clientName}</p>
                  </div>
                  <div>
                    <Label>Email</Label>
                    <p className="text-slate-900">{selectedQuote.email}</p>
                  </div>
                  {selectedQuote.phone && (
                    <div>
                      <Label>Phone</Label>
                      <p className="text-slate-900">{selectedQuote.phone}</p>
                    </div>
                  )}
                  <div>
                    <Label>Preferred Contact</Label>
                    <Badge variant="outline">
                      {selectedQuote.contact === 'Email' ? (
                        <Mail className="w-3 h-3 mr-1" />
                      ) : (
                        <MessageCircle className="w-3 h-3 mr-1" />
                      )}
                      {selectedQuote.contact}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Flight Segment */}
              <div className="space-y-3">
                <h3 className="text-slate-900">Flight Segment</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <Label>From</Label>
                    <p className="text-slate-900">{selectedQuote.fromLocation}</p>
                  </div>
                  <div>
                    <Label>To</Label>
                    <p className="text-slate-900">{selectedQuote.toLocation}</p>
                  </div>
                  <div>
                    <Label>Date & Time</Label>
                    <p className="text-slate-900">
                      {new Date(selectedQuote.datetime).toLocaleString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <div>
                    <Label>Fleet</Label>
                    <p className="text-slate-900">{selectedQuote.fleet}</p>
                  </div>
                  <div>
                    <Label>Passengers</Label>
                    <p className="text-slate-900">{selectedQuote.passengerCount}</p>
                  </div>
                  <div>
                    <Label>Price</Label>
                    <p className="text-slate-900">${selectedQuote.price.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              {/* Special Requests */}
              {selectedQuote.specialRequests && (
                <div className="space-y-2">
                  <Label>Special Requests</Label>
                  <div className="bg-slate-50 rounded-lg p-4">
                    <p className="text-slate-900">{selectedQuote.specialRequests}</p>
                  </div>
                </div>
              )}

              {/* Current Status */}
              <div className="space-y-2">
                <Label>Current Status</Label>
                <Badge variant={getStatusColor(selectedQuote.status)} className="text-sm px-3 py-1">
                  {selectedQuote.status}
                </Badge>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2 pt-4 border-t">
                {selectedQuote.status === 'Pending' && (
                  <>
                    <Button
                      onClick={() => handleStatusChange(selectedQuote.id, 'Confirmed')}
                      variant="outline"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Confirm
                    </Button>
                    <Button
                      onClick={() => handleStatusChange(selectedQuote.id, 'Approved')}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve
                    </Button>
                    <Button
                      onClick={() => handleStatusChange(selectedQuote.id, 'Rejected')}
                      variant="destructive"
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject
                    </Button>
                  </>
                )}
                {selectedQuote.status === 'Confirmed' && (
                  <Button
                    onClick={() => handleStatusChange(selectedQuote.id, 'Approved')}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve
                  </Button>
                )}
                <Button
                  variant="outline"
                  onClick={() => handleSendPDF(selectedQuote, 'email')}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Send PDF via Email
                </Button>
                {selectedQuote.phone && (
                  <Button
                    variant="outline"
                    onClick={() => handleSendPDF(selectedQuote, 'whatsapp')}
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Send via WhatsApp
                  </Button>
                )}
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDetailsModal(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
