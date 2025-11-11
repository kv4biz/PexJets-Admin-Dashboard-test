import { useState } from 'react';
import { Card, CardContent, CardHeader } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Checkbox } from '../ui/checkbox';
import { mockSubscribers } from '../../lib/mock-data';
import { Subscriber } from '../../lib/types';
import { toast } from 'sonner@2.0.3';
import { Search, Send, Trash2, Mail, MessageCircle, Upload } from 'lucide-react';

export function SubscribersPage() {
  const [subscribers, setSubscribers] = useState(mockSubscribers);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [selectedSubscriber, setSelectedSubscriber] = useState<Subscriber | null>(null);

  const [announcementData, setAnnouncementData] = useState({
    title: '',
    message: '',
    channel: 'Email' as 'Email' | 'WhatsApp' | 'Both',
  });

  const filteredSubscribers = subscribers.filter((sub) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      sub.name.toLowerCase().includes(searchLower) ||
      sub.email.toLowerCase().includes(searchLower)
    );
  });

  const handleSendAnnouncement = (subscriber?: Subscriber) => {
    setSelectedSubscriber(subscriber || null);
    setAnnouncementData({
      title: '',
      message: '',
      channel: 'Email',
    });
    setShowAnnouncementModal(true);
  };

  const handleDelete = (subscriber: Subscriber) => {
    if (confirm(`Delete subscriber ${subscriber.name}?`)) {
      setSubscribers(subscribers.filter(s => s.id !== subscriber.id));
      toast.success('Subscriber deleted successfully');
    }
  };

  const handleSend = () => {
    if (!announcementData.title || !announcementData.message) {
      toast.error('Please fill in all fields');
      return;
    }

    const recipient = selectedSubscriber ? selectedSubscriber.name : `${subscribers.length} subscribers`;
    toast.success(`Announcement sent to ${recipient} via ${announcementData.channel}`);
    setShowAnnouncementModal(false);
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-slate-900">Subscribers</h1>
          <p className="text-slate-600 mt-1">Manage your subscriber list</p>
        </div>
        <Button onClick={() => handleSendAnnouncement()}>
          <Send className="w-4 h-4 mr-2" />
          Send Announcement
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search subscribers..."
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
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>WhatsApp</TableHead>
                  <TableHead>Channels</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSubscribers.map((subscriber) => (
                  <TableRow key={subscriber.id}>
                    <TableCell className="text-slate-900">{subscriber.name}</TableCell>
                    <TableCell>{subscriber.email}</TableCell>
                    <TableCell>{subscriber.whatsapp || '—'}</TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        {subscriber.channels.map((channel) => (
                          <Badge key={channel} variant="outline">
                            {channel === 'Email' ? (
                              <Mail className="w-3 h-3 mr-1" />
                            ) : (
                              <MessageCircle className="w-3 h-3 mr-1" />
                            )}
                            {channel}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      {new Date(subscriber.created).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleSendAnnouncement(subscriber)}
                        >
                          <Send className="w-4 h-4 mr-2" />
                          Send
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(subscriber)}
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
            {filteredSubscribers.map((subscriber) => (
              <Card key={subscriber.id}>
                <CardContent className="pt-6">
                  <div className="space-y-3 mb-4">
                    <div>
                      <h3 className="text-slate-900">{subscriber.name}</h3>
                      <p className="text-slate-600">{subscriber.email}</p>
                      {subscriber.whatsapp && (
                        <p className="text-slate-600">{subscriber.whatsapp}</p>
                      )}
                    </div>
                    <div className="flex gap-1">
                      {subscriber.channels.map((channel) => (
                        <Badge key={channel} variant="outline">
                          {channel === 'Email' ? (
                            <Mail className="w-3 h-3 mr-1" />
                          ) : (
                            <MessageCircle className="w-3 h-3 mr-1" />
                          )}
                          {channel}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleSendAnnouncement(subscriber)}
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Send
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleDelete(subscriber)}
                    >
                      <Trash2 className="w-4 h-4 mr-2 text-red-500" />
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredSubscribers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-500">No subscribers found</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Announcement Modal */}
      <Dialog open={showAnnouncementModal} onOpenChange={setShowAnnouncementModal}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Send Announcement</DialogTitle>
            <DialogDescription>
              {selectedSubscriber
                ? `Send a message to ${selectedSubscriber.name}`
                : `Send a message to all subscribers`}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                placeholder="Announcement title"
                value={announcementData.title}
                onChange={(e) => setAnnouncementData({ ...announcementData, title: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message *</Label>
              <Textarea
                id="message"
                placeholder="Your announcement message"
                rows={6}
                value={announcementData.message}
                onChange={(e) => setAnnouncementData({ ...announcementData, message: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label>Channel</Label>
              <div className="flex gap-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="email-channel"
                    checked={announcementData.channel === 'Email' || announcementData.channel === 'Both'}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setAnnouncementData({
                          ...announcementData,
                          channel: announcementData.channel === 'WhatsApp' ? 'Both' : 'Email',
                        });
                      } else {
                        setAnnouncementData({
                          ...announcementData,
                          channel: announcementData.channel === 'Both' ? 'WhatsApp' : 'Email',
                        });
                      }
                    }}
                  />
                  <Label htmlFor="email-channel" className="cursor-pointer">Email</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="whatsapp-channel"
                    checked={announcementData.channel === 'WhatsApp' || announcementData.channel === 'Both'}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setAnnouncementData({
                          ...announcementData,
                          channel: announcementData.channel === 'Email' ? 'Both' : 'WhatsApp',
                        });
                      } else {
                        setAnnouncementData({
                          ...announcementData,
                          channel: announcementData.channel === 'Both' ? 'Email' : 'WhatsApp',
                        });
                      }
                    }}
                  />
                  <Label htmlFor="whatsapp-channel" className="cursor-pointer">WhatsApp</Label>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Attachment (Optional)</Label>
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-slate-400 transition-colors cursor-pointer">
                <Upload className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                <p className="text-slate-600">Upload PDF or flyer</p>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAnnouncementModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleSend}>
              <Send className="w-4 h-4 mr-2" />
              Send
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
