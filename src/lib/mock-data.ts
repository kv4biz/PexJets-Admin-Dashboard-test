import { User, Fleet, Quote, EmptyLeg, Subscriber, Message, BlogPost, AuditLog, Notification } from './types';

export const mockUsers: User[] = [
  { email: 'ava@pexjets.com', password: 'Admin@1234', role: 'ADMIN', name: 'Ava Reynolds', avatar: '' },
  { email: 'daniel@pexjets.com', password: 'Member@1234', role: 'MEMBER', name: 'Daniel Cole', avatar: '' }
];

export const mockFleets: Fleet[] = [
  {
    id: '1',
    name: 'Gulfstream G280',
    registration: 'N280GS',
    category: 'Midsize',
    seats: 8,
    luggage: 6,
    interiorHeight: 6.2,
    interiorWidth: 7.2,
    cruiseSpeed: 460,
    status: 'Available',
    images: []
  },
  {
    id: '2',
    name: 'Citation XLS',
    registration: 'N600XL',
    category: 'Light',
    seats: 7,
    luggage: 5,
    interiorHeight: 5.5,
    interiorWidth: 5.5,
    cruiseSpeed: 430,
    status: 'Maintenance',
    images: []
  },
  {
    id: '3',
    name: 'Falcon 2000',
    registration: 'N2000FL',
    category: 'Heavy',
    seats: 12,
    luggage: 8,
    interiorHeight: 6.5,
    interiorWidth: 7.8,
    cruiseSpeed: 490,
    status: 'Available',
    images: []
  },
  {
    id: '4',
    name: 'Phenom 300',
    registration: 'N300PH',
    category: 'Light',
    seats: 6,
    luggage: 4,
    interiorHeight: 4.9,
    interiorWidth: 5.1,
    cruiseSpeed: 450,
    status: 'Available',
    images: []
  },
  {
    id: '5',
    name: 'Global 6000',
    registration: 'N6000GL',
    category: 'Heavy',
    seats: 14,
    luggage: 10,
    interiorHeight: 6.8,
    interiorWidth: 8.2,
    cruiseSpeed: 513,
    status: 'Available',
    images: []
  },
  {
    id: '6',
    name: 'Learjet 75',
    registration: 'N75LJ',
    category: 'Light',
    seats: 8,
    luggage: 5,
    interiorHeight: 5.1,
    interiorWidth: 5.9,
    cruiseSpeed: 465,
    status: 'Available',
    images: []
  },
  {
    id: '7',
    name: 'Challenger 350',
    registration: 'N350CH',
    category: 'Midsize',
    seats: 9,
    luggage: 7,
    interiorHeight: 6.0,
    interiorWidth: 7.2,
    cruiseSpeed: 470,
    status: 'Available',
    images: []
  },
  {
    id: '8',
    name: 'Citation Latitude',
    registration: 'N680LA',
    category: 'Midsize',
    seats: 8,
    luggage: 6,
    interiorHeight: 6.0,
    interiorWidth: 6.5,
    cruiseSpeed: 445,
    status: 'Maintenance',
    images: []
  },
  {
    id: '9',
    name: 'Embraer Legacy 650',
    registration: 'N650EM',
    category: 'Heavy',
    seats: 13,
    luggage: 9,
    interiorHeight: 6.0,
    interiorWidth: 6.9,
    cruiseSpeed: 470,
    status: 'Available',
    images: []
  },
  {
    id: '10',
    name: 'Hawker 900XP',
    registration: 'N900HK',
    category: 'Midsize',
    seats: 8,
    luggage: 6,
    interiorHeight: 5.9,
    interiorWidth: 6.0,
    cruiseSpeed: 450,
    status: 'Available',
    images: []
  }
];

export const mockQuotes: Quote[] = [
  {
    id: '1',
    clientName: 'John Wayne',
    route: 'London → Nice',
    fromLocation: 'London Luton Airport',
    toLocation: 'Nice Côte d\'Azur Airport',
    date: 'Nov 23, 2025',
    datetime: '2025-11-23T14:00:00',
    fleet: 'Gulfstream G280',
    status: 'Pending',
    price: 28500,
    contact: 'Email',
    passengerCount: 6,
    email: 'john.wayne@example.com',
    specialRequests: 'Champagne service and light catering'
  },
  {
    id: '2',
    clientName: 'Sarah Liu',
    route: 'Paris → Dubai',
    fromLocation: 'Paris Le Bourget',
    toLocation: 'Dubai International Airport',
    date: 'Nov 27, 2025',
    datetime: '2025-11-27T09:30:00',
    fleet: 'Citation XLS',
    status: 'Approved',
    price: 45200,
    contact: 'WhatsApp',
    passengerCount: 4,
    email: 'sarah.liu@domain.com',
    phone: '+971501234567',
    specialRequests: 'Vegetarian meals'
  },
  {
    id: '3',
    clientName: 'Michael Tan',
    route: 'Dubai → Lagos',
    fromLocation: 'Dubai International Airport',
    toLocation: 'Murtala Muhammed International Airport',
    date: 'Dec 2, 2025',
    datetime: '2025-12-02T16:00:00',
    fleet: 'Falcon 2000',
    status: 'Confirmed',
    price: 52000,
    contact: 'Email',
    passengerCount: 8,
    email: 'michael.tan@business.com'
  },
  {
    id: '4',
    clientName: 'Elena Rodriguez',
    route: 'New York → Los Angeles',
    fromLocation: 'Teterboro Airport',
    toLocation: 'Van Nuys Airport',
    date: 'Dec 5, 2025',
    datetime: '2025-12-05T08:00:00',
    fleet: 'Challenger 350',
    status: 'Approved',
    price: 38000,
    contact: 'Email',
    passengerCount: 7,
    email: 'elena.rodriguez@corp.com'
  },
  {
    id: '5',
    clientName: 'Oliver Chen',
    route: 'Singapore → Tokyo',
    fromLocation: 'Singapore Seletar Airport',
    toLocation: 'Tokyo Haneda Airport',
    date: 'Dec 8, 2025',
    datetime: '2025-12-08T11:00:00',
    fleet: 'Global 6000',
    status: 'Rejected',
    price: 62000,
    contact: 'WhatsApp',
    passengerCount: 10,
    email: 'oliver.chen@tech.sg',
    phone: '+6591234567'
  },
  {
    id: '6',
    clientName: 'Isabella Martinez',
    route: 'Miami → Nassau',
    fromLocation: 'Miami Opa-Locka Executive Airport',
    toLocation: 'Nassau Lynden Pindling International',
    date: 'Nov 28, 2025',
    datetime: '2025-11-28T13:30:00',
    fleet: 'Phenom 300',
    status: 'Pending',
    price: 12500,
    contact: 'Email',
    passengerCount: 5,
    email: 'isabella.martinez@realty.com'
  },
  {
    id: '7',
    clientName: 'Lucas Anderson',
    route: 'London → Ibiza',
    fromLocation: 'London Biggin Hill',
    toLocation: 'Ibiza Airport',
    date: 'Dec 12, 2025',
    datetime: '2025-12-12T10:00:00',
    fleet: 'Learjet 75',
    status: 'Confirmed',
    price: 18900,
    contact: 'WhatsApp',
    passengerCount: 6,
    email: 'lucas.anderson@events.uk',
    phone: '+447891234567'
  },
  {
    id: '8',
    clientName: 'Sophia Kim',
    route: 'Seoul → Hong Kong',
    fromLocation: 'Gimpo International Airport',
    toLocation: 'Hong Kong International Airport',
    date: 'Dec 15, 2025',
    datetime: '2025-12-15T15:00:00',
    fleet: 'Citation Latitude',
    status: 'Approved',
    price: 32000,
    contact: 'Email',
    passengerCount: 6,
    email: 'sophia.kim@finance.kr'
  },
  {
    id: '9',
    clientName: 'James O\'Connor',
    route: 'Dublin → Geneva',
    fromLocation: 'Dublin Airport',
    toLocation: 'Geneva International Airport',
    date: 'Dec 18, 2025',
    datetime: '2025-12-18T07:00:00',
    fleet: 'Hawker 900XP',
    status: 'Pending',
    price: 24000,
    contact: 'Email',
    passengerCount: 5,
    email: 'james.oconnor@law.ie'
  },
  {
    id: '10',
    clientName: 'Amara Okafor',
    route: 'Lagos → London',
    fromLocation: 'Murtala Muhammed International Airport',
    toLocation: 'London Luton Airport',
    date: 'Dec 20, 2025',
    datetime: '2025-12-20T22:00:00',
    fleet: 'Embraer Legacy 650',
    status: 'Approved',
    price: 58000,
    contact: 'WhatsApp',
    passengerCount: 9,
    email: 'amara.okafor@oil.ng',
    phone: '+2348091234567'
  }
];

export const mockEmptyLegs: EmptyLeg[] = [
  {
    id: '1',
    from: 'Ibiza',
    to: 'Geneva',
    date: 'Dec 3, 2025',
    fleet: 'Citation XLS',
    totalSeats: 7,
    seatsLeft: 2,
    discount: 20,
    status: 'Available'
  },
  {
    id: '2',
    from: 'Milan',
    to: 'London',
    date: 'Dec 8, 2025',
    fleet: 'Falcon 2000',
    totalSeats: 12,
    seatsLeft: 0,
    discount: 15,
    status: 'Sold'
  },
  {
    id: '3',
    from: 'Nice',
    to: 'Rome',
    date: 'Dec 10, 2025',
    fleet: 'Gulfstream G280',
    totalSeats: 8,
    seatsLeft: 5,
    discount: 10,
    status: 'Reserved'
  }
];

export const mockSubscribers: Subscriber[] = [
  {
    id: '1',
    name: 'Emily Ross',
    email: 'emily@example.com',
    whatsapp: '+447818345678',
    channels: ['Email'],
    created: '2025-10-15'
  },
  {
    id: '2',
    name: 'Noah Adeyemi',
    email: 'noah@flyme.com',
    whatsapp: '+2348031234567',
    channels: ['WhatsApp'],
    created: '2025-10-20'
  },
  {
    id: '3',
    name: 'Chloe Bennett',
    email: 'chloe.bennett@travel.com',
    whatsapp: '+14155551234',
    channels: ['Email', 'WhatsApp'],
    created: '2025-10-22'
  },
  {
    id: '4',
    name: 'Liam Murphy',
    email: 'liam.murphy@elite.ie',
    channels: ['Email'],
    created: '2025-11-01'
  },
  {
    id: '5',
    name: 'Zara Hassan',
    email: 'zara@luxury.ae',
    whatsapp: '+971505551234',
    channels: ['Email', 'WhatsApp'],
    created: '2025-11-05'
  },
  {
    id: '6',
    name: 'Ethan Williams',
    email: 'ethan.w@corp.us',
    channels: ['Email'],
    created: '2025-11-08'
  }
];

export const mockMessages: Message[] = [
  {
    id: '1',
    name: 'John Wayne',
    email: 'john@example.com',
    title: 'Flight Inquiry',
    content: 'I am interested in chartering a jet from London to Nice next week. Could you provide availability and pricing?',
    read: false,
    date: '2025-11-09'
  },
  {
    id: '2',
    name: 'Sarah Liu',
    email: 'sarah@domain.com',
    title: 'Empty Leg Request',
    content: 'Do you have any empty legs available from Paris to Dubai in late November?',
    read: true,
    date: '2025-11-10'
  },
  {
    id: '3',
    name: 'Robert Collins',
    email: 'robert.collins@finance.uk',
    title: 'Corporate Account Setup',
    content: 'We are looking to establish a corporate account for our executive team. Please send details on packages and benefits.',
    read: false,
    date: '2025-11-10'
  },
  {
    id: '4',
    name: 'Maria Gonzalez',
    email: 'maria@events.es',
    title: 'Group Charter - 20 Passengers',
    content: 'Planning a corporate event in Monaco. Need 2-3 jets for 20 passengers from Barcelona on December 15th.',
    read: true,
    date: '2025-11-11'
  },
  {
    id: '5',
    name: 'Ahmed Al-Rashid',
    email: 'ahmed@invest.qa',
    title: 'Membership Inquiry',
    content: 'What are the benefits of your premium membership program? I fly frequently between Doha and London.',
    read: false,
    date: '2025-11-11'
  }
];

export const mockBlogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Flying Smart in 2025',
    author: 'Ava Reynolds',
    date: '2025-11-10',
    tags: ['Travel', 'Tips'],
    status: 'Published',
    content: 'Discover the latest trends in private jet travel and how to make the most of your charter experience...'
  },
  {
    id: '2',
    title: '7 Myths About Private Jets',
    author: 'Daniel Cole',
    date: '2025-11-11',
    tags: ['Education', 'Industry'],
    status: 'Draft',
    content: 'Debunking common misconceptions about private aviation and what you should really know...'
  },
  {
    id: '3',
    title: 'The Ultimate Guide to Empty Legs',
    author: 'Ava Reynolds',
    date: '2025-11-08',
    tags: ['Deals', 'Guide'],
    status: 'Published',
    content: 'Learn how to take advantage of empty leg flights and save up to 75% on your next trip...'
  },
  {
    id: '4',
    title: 'Sustainable Aviation: Our Commitment',
    author: 'Daniel Cole',
    date: '2025-11-05',
    tags: ['Sustainability', 'Company'],
    status: 'Published',
    content: 'How PexJets is leading the way in sustainable private aviation with carbon offset programs...'
  },
  {
    id: '5',
    title: 'Top Destinations for Winter 2025',
    author: 'Ava Reynolds',
    date: '2025-11-03',
    tags: ['Travel', 'Destinations'],
    status: 'Published',
    content: 'From alpine ski resorts to tropical paradises, explore the hottest destinations this winter...'
  }
];

export const mockAuditLogs: AuditLog[] = [
  { id: '1', user: 'Ava Reynolds', type: 'FLEET_CREATED', action: 'Added Citation XLS', resource: 'Fleet #7', timestamp: '2025-11-11T12:23:00' },
  { id: '2', user: 'Daniel Cole', type: 'QUOTE_APPROVED', action: 'Approved Quote #34', resource: 'Quote', timestamp: '2025-11-11T09:10:00' },
  { id: '3', user: 'Ava Reynolds', type: 'QUOTE_CREATED', action: 'Created Quote #35', resource: 'Quote', timestamp: '2025-11-11T08:45:00' },
  { id: '4', user: 'Daniel Cole', type: 'EMPTY_LEG_CREATED', action: 'Added Empty Leg Milan → London', resource: 'Empty Leg #2', timestamp: '2025-11-10T16:30:00' },
  { id: '5', user: 'Ava Reynolds', type: 'BLOG_PUBLISHED', action: 'Published "Flying Smart in 2025"', resource: 'Blog Post #1', timestamp: '2025-11-10T14:00:00' },
  { id: '6', user: 'Daniel Cole', type: 'SUBSCRIBER_ADDED', action: 'Added subscriber Emily Ross', resource: 'Subscriber #1', timestamp: '2025-11-10T11:20:00' },
  { id: '7', user: 'Ava Reynolds', type: 'FLEET_UPDATED', action: 'Updated Gulfstream G280 status', resource: 'Fleet #1', timestamp: '2025-11-10T10:15:00' },
  { id: '8', user: 'Daniel Cole', type: 'MESSAGE_READ', action: 'Read message from John Wayne', resource: 'Message #1', timestamp: '2025-11-09T17:45:00' },
  { id: '9', user: 'Ava Reynolds', type: 'QUOTE_CONFIRMED', action: 'Confirmed Quote #32', resource: 'Quote', timestamp: '2025-11-09T15:30:00' },
  { id: '10', user: 'Daniel Cole', type: 'SETTINGS_UPDATED', action: 'Updated notification preferences', resource: 'Settings', timestamp: '2025-11-09T13:00:00' },
  { id: '11', user: 'Ava Reynolds', type: 'USER_LOGIN', action: 'Logged in', resource: 'System', timestamp: '2025-11-09T09:00:00' },
  { id: '12', user: 'Daniel Cole', type: 'FLEET_UPDATED', action: 'Set Citation XLS to Maintenance', resource: 'Fleet #2', timestamp: '2025-11-08T18:20:00' },
  { id: '13', user: 'Ava Reynolds', type: 'QUOTE_REJECTED', action: 'Rejected Quote #29', resource: 'Quote', timestamp: '2025-11-08T16:10:00' },
  { id: '14', user: 'Daniel Cole', type: 'BLOG_CREATED', action: 'Created draft "7 Myths About Private Jets"', resource: 'Blog Post #2', timestamp: '2025-11-08T14:30:00' },
  { id: '15', user: 'Ava Reynolds', type: 'EMPTY_LEG_UPDATED', action: 'Updated Nice → Rome empty leg', resource: 'Empty Leg #3', timestamp: '2025-11-08T11:45:00' },
  { id: '16', user: 'Daniel Cole', type: 'SUBSCRIBER_DELETED', action: 'Removed inactive subscriber', resource: 'Subscriber #12', timestamp: '2025-11-07T16:00:00' },
  { id: '17', user: 'Ava Reynolds', type: 'QUOTE_APPROVED', action: 'Approved Quote #28', resource: 'Quote', timestamp: '2025-11-07T13:20:00' },
  { id: '18', user: 'Daniel Cole', type: 'FLEET_CREATED', action: 'Added Hawker 900XP', resource: 'Fleet #10', timestamp: '2025-11-07T10:30:00' },
  { id: '19', user: 'Ava Reynolds', type: 'SETTINGS_UPDATED', action: 'Updated integration settings', resource: 'Settings', timestamp: '2025-11-06T15:45:00' },
  { id: '20', user: 'Daniel Cole', type: 'MESSAGE_REPLIED', action: 'Replied to Sarah Liu', resource: 'Message #2', timestamp: '2025-11-06T12:00:00' }
];

export const mockNotifications: Notification[] = [
  { id: '1', type: 'quote', message: 'New quote submitted by John Wayne', timestamp: '2025-11-11T14:30:00', read: false },
  { id: '2', type: 'fleet', message: 'Citation XLS maintenance completed', timestamp: '2025-11-11T12:00:00', read: false },
  { id: '3', type: 'message', message: 'New message from Ahmed Al-Rashid', timestamp: '2025-11-11T10:15:00', read: true },
  { id: '4', type: 'quote', message: 'Quote #34 approved and sent to client', timestamp: '2025-11-11T09:10:00', read: true },
  { id: '5', type: 'system', message: 'Daily backup completed successfully', timestamp: '2025-11-11T03:00:00', read: true }
];

export const dashboardStats = {
  fleets_active: 12,
  pending_quotes: 5,
  approved_flights: 9,
  empty_legs_active: 3
};

export const monthlyFlightsData = [
  { month: 'Jun', flights: 12 },
  { month: 'Jul', flights: 18 },
  { month: 'Aug', flights: 24 },
  { month: 'Sep', flights: 19 },
  { month: 'Oct', flights: 27 },
  { month: 'Nov', flights: 9 }
];

export const fleetUtilizationData = [
  { name: 'Gulfstream G280', value: 24 },
  { name: 'Falcon 2000', value: 18 },
  { name: 'Citation XLS', value: 15 },
  { name: 'Global 6000', value: 12 },
  { name: 'Others', value: 31 }
];
