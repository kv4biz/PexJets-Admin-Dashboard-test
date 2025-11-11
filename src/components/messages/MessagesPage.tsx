import { useState } from 'react';
import { Card, CardContent, CardHeader } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { mockMessages } from '../../lib/mock-data';
import { Message } from '../../lib/types';
import { toast } from 'sonner@2.0.3';
import { Search, Eye, Mail, MessageCircle, CheckCircle } from 'lucide-react';

export function MessagesPage() {
  const [messages, setMessages] = useState(mockMessages);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [replyMethod, setReplyMethod] = useState<'email' | 'whatsapp'>('email');
  const [replyText, setReplyText] = useState('');

  const filteredMessages = messages.filter((msg) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      msg.name.toLowerCase().includes(searchLower) ||
      msg.email.toLowerCase().includes(searchLower) ||
      msg.title.toLowerCase().includes(searchLower)
    );
  });

  const handleView = (message: Message) => {
    setSelectedMessage(message);
    if (!message.read) {
      setMessages(messages.map(m =>
        m.id === message.id ? { ...m, read: true } : m
      ));
    }
    setShowViewModal(true);
  };

  const handleToggleRead = (message: Message) => {
    setMessages(messages.map(m =>
      m.id === message.id ? { ...m, read: !m.read } : m
    ));
    toast.success(message.read ? 'Marked as unread' : 'Marked as read');
  };

  const handleReply = (method: 'email' | 'whatsapp') => {
    setReplyMethod(method);
    setReplyText('');
    setShowViewModal(false);
    setShowReplyModal(true);
  };

  const handleSendReply = () => {
    if (!replyText) {
      toast.error('Please enter a reply message');
      return;
    }
    toast.success(`Reply sent via ${replyMethod === 'email' ? 'Email' : 'WhatsApp'}`);
    setShowReplyModal(false);
  };

  const unreadCount = messages.filter(m => !m.read).length;

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div>
        <h1 className="text-slate-900">Messages</h1>
        <p className="text-slate-600 mt-1">
          {unreadCount} unread message{unreadCount !== 1 ? 's' : ''}
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search messages..."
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
                  <TableHead>Title</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMessages.map((message) => (
                  <TableRow key={message.id} className={!message.read ? 'bg-slate-50' : ''}>
                    <TableCell className={!message.read ? 'text-slate-900' : ''}>{message.name}</TableCell>
                    <TableCell>{message.email}</TableCell>
                    <TableCell className={!message.read ? 'text-slate-900' : ''}>{message.title}</TableCell>
                    <TableCell>
                      {new Date(message.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </TableCell>
                    <TableCell>
                      <Badge variant={message.read ? 'secondary' : 'default'}>
                        {message.read ? 'Read' : 'Unread'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleView(message)}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          View
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleToggleRead(message)}
                        >
                          <CheckCircle className="w-4 h-4" />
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
            {filteredMessages.map((message) => (
              <Card key={message.id} className={!message.read ? 'border-slate-900' : ''}>
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-slate-900">{message.name}</h3>
                      <p className="text-slate-600">{message.email}</p>
                    </div>
                    <Badge variant={message.read ? 'secondary' : 'default'}>
                      {message.read ? 'Read' : 'Unread'}
                    </Badge>
                  </div>
                  <p className="text-slate-900 mb-2">{message.title}</p>
                  <p className="text-slate-500 mb-4">
                    {new Date(message.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleView(message)}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleToggleRead(message)}
                    >
                      Mark {message.read ? 'Unread' : 'Read'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredMessages.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-500">No messages found</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* View Message Modal */}
      <Dialog open={showViewModal} onOpenChange={setShowViewModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Message Details</DialogTitle>
            <DialogDescription>View and reply to this message</DialogDescription>
          </DialogHeader>

          {selectedMessage && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>From</Label>
                  <p className="text-slate-900">{selectedMessage.name}</p>
                </div>
                <div>
                  <Label>Email</Label>
                  <p className="text-slate-900">{selectedMessage.email}</p>
                </div>
                <div>
                  <Label>Date</Label>
                  <p className="text-slate-900">
                    {new Date(selectedMessage.date).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                </div>
                <div>
                  <Label>Status</Label>
                  <Badge variant={selectedMessage.read ? 'secondary' : 'default'}>
                    {selectedMessage.read ? 'Read' : 'Unread'}
                  </Badge>
                </div>
              </div>

              <div>
                <Label>Subject</Label>
                <p className="text-slate-900 mt-1">{selectedMessage.title}</p>
              </div>

              <div>
                <Label>Message</Label>
                <div className="mt-2 bg-slate-50 rounded-lg p-4">
                  <p className="text-slate-900">{selectedMessage.content}</p>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowViewModal(false)}>
              Close
            </Button>
            <Button onClick={() => handleReply('email')}>
              <Mail className="w-4 h-4 mr-2" />
              Reply via Email
            </Button>
            <Button variant="outline" onClick={() => handleReply('whatsapp')}>
              <MessageCircle className="w-4 h-4 mr-2" />
              Reply via WhatsApp
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reply Modal */}
      <Dialog open={showReplyModal} onOpenChange={setShowReplyModal}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Reply to {selectedMessage?.name}</DialogTitle>
            <DialogDescription>
              Send reply via {replyMethod === 'email' ? 'Email' : 'WhatsApp'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reply">Your Reply</Label>
              <Textarea
                id="reply"
                rows={8}
                placeholder="Type your reply..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowReplyModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleSendReply}>
              {replyMethod === 'email' ? (
                <Mail className="w-4 h-4 mr-2" />
              ) : (
                <MessageCircle className="w-4 h-4 mr-2" />
              )}
              Send Reply
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
