export interface User {
  email: string;
  password: string;
  role: 'ADMIN' | 'MEMBER';
  name: string;
  avatar?: string;
}

export interface Fleet {
  id: string;
  name: string;
  registration: string;
  category: 'Light' | 'Midsize' | 'Heavy';
  seats: number;
  luggage: number;
  interiorHeight: number;
  interiorWidth: number;
  cruiseSpeed: number;
  status: 'Available' | 'Maintenance';
  images: string[];
}

export interface Quote {
  id: string;
  clientName: string;
  route: string;
  fromLocation: string;
  toLocation: string;
  date: string;
  datetime: string;
  fleet: string;
  status: 'Pending' | 'Confirmed' | 'Approved' | 'Rejected';
  price: number;
  contact: 'Email' | 'WhatsApp';
  passengerCount: number;
  specialRequests?: string;
  email: string;
  phone?: string;
}

export interface EmptyLeg {
  id: string;
  from: string;
  to: string;
  date: string;
  fleet: string;
  totalSeats: number;
  seatsLeft: number;
  discount: number;
  status: 'Available' | 'Reserved' | 'Sold';
}

export interface Subscriber {
  id: string;
  name: string;
  email: string;
  whatsapp?: string;
  channels: ('Email' | 'WhatsApp')[];
  created: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  title: string;
  content: string;
  read: boolean;
  date: string;
}

export interface BlogPost {
  id: string;
  title: string;
  author: string;
  date: string;
  tags: string[];
  status: 'Published' | 'Draft';
  content: string;
  coverImage?: string;
}

export interface AuditLog {
  id: string;
  user: string;
  type: string;
  action: string;
  resource: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  type: 'quote' | 'fleet' | 'message' | 'system';
  message: string;
  timestamp: string;
  read: boolean;
}
