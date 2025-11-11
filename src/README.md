# PexJets Admin Dashboard — Powered by ElVora

A comprehensive, luxury admin dashboard for managing PexJets private jet concierge services. Built with React, TypeScript, shadcn/ui, and Tailwind CSS.

## Features

### 🔐 Authentication & Security
- Multi-step login flow with email/password
- Forgot password with 3-step recovery (email → verification code → new password)
- Password strength validation
- Toast notifications for all auth actions
- Demo credentials provided for testing
- Role-based access control (ADMIN/MEMBER)

### 📊 Dashboard Overview
- Real-time statistics cards (Active Fleets, Pending Quotes, Approved Flights, Empty Legs)
- Monthly approved flights bar chart (Recharts)
- Fleet utilization donut chart
- Live activity feed with audit log integration
- Quick action buttons (Add Fleet, New Quote, Send Announcement)

### ✈️ Fleet Management
- Comprehensive fleet table with filters (category, status)
- Search functionality
- Add/Edit/Delete aircraft with detailed modal forms
- Fields: Name, Registration, Category, Seats, Luggage, Interior dimensions, Cruise speed
- Cloudinary integration placeholder for image uploads
- Status management (Available/Maintenance)
- Responsive mobile card view

### 📝 Quote Management
- Full quote lifecycle management (Pending → Confirmed → Approved/Rejected)
- Detailed quote view modal with client information
- Flight segment details (from/to locations, date/time, passengers)
- Special requests tracking
- Multi-channel communication (Email/WhatsApp)
- PDF generation and sending capabilities
- Status badges with color coding
- Contact method indicators

### 🛫 Empty Legs
- Create and manage empty leg opportunities
- Seat availability tracker with progress bars
- Discount percentage management
- Status tracking (Available/Reserved/Sold)
- Link to fleet information
- Visual seat occupancy indicators

### 👥 Subscribers
- Subscriber list management
- Multi-channel preferences (Email/WhatsApp)
- Send announcements to individual or all subscribers
- Announcement modal with title, message, and attachment upload
- Channel selection (Email, WhatsApp, or Both)
- Creation date tracking

### 💬 Messages
- Inbox with read/unread status
- Message details view
- Reply via Email or WhatsApp
- Mark as read/unread functionality
- Search and filter capabilities
- Unread message counter

### 📰 Blog Management
- Create, edit, and delete blog posts
- Rich text content editor (Markdown/HTML support)
- Cover image upload (Cloudinary integration)
- Tag management
- Publish/Unpublish toggle
- Author and date tracking
- Draft and published states

### 🔔 Notifications
- Real-time notification feed
- Type-based icons (Quote, Fleet, Message, System)
- Mark individual or all as read
- Delete notifications
- Visual distinction for unread items
- Timestamp display

### 📋 Audit Log (Admin Only)
- Complete system activity tracking
- 20+ audit log entries across all modules
- Filter by user and date
- Search functionality
- Action type badges with color coding
- Resource and timestamp tracking

### ⚙️ Settings
Four comprehensive tabs:

**General:**
- System name configuration
- Company logo upload
- Color mode (Light/Dark/Auto)

**Notifications:**
- Email notification toggle
- WhatsApp notification toggle
- Granular notification type controls

**Integrations:**
- Cloudinary (Cloud Name, API Key)
- WhatsApp API (Token, Phone Number)
- SMTP Configuration (Host, Port, Credentials)

**Security:**
- Change password
- Two-factor authentication (MFA) toggle
- QR code for authenticator apps
- Audit log retention settings

### 👤 Profile
- Personal information management
- Profile picture upload
- Contact details (phone, location)
- Email and role (read-only)
- Notification preferences
- Granular notification type controls
- Account information (created date, last login, status)

## Tech Stack

- **Framework:** React 18 with TypeScript
- **Styling:** Tailwind CSS v4.0
- **UI Components:** shadcn/ui
- **Charts:** Recharts
- **Icons:** Lucide React
- **Toasts:** Sonner
- **State Management:** React Context API

## Demo Credentials

```
Admin Account:
Email: ava@pexjets.com
Password: Admin@1234

Member Account:
Email: daniel@pexjets.com
Password: Member@1234
```

## Mock Data

The application includes comprehensive mock datasets:
- 10 Fleets (Light/Midsize/Heavy categories)
- 10 Quotes (all statuses: Pending, Confirmed, Approved, Rejected)
- 3 Empty Legs
- 6 Subscribers
- 5 Messages
- 5 Blog Posts
- 20 Audit Log Entries
- 5 Notifications

## Responsive Design

The dashboard is fully responsive across all breakpoints:

- **Desktop (≥1024px):** Full sidebar with multi-column layouts
- **Tablet (768px-1023px):** Collapsible sidebar, 2-column layouts
- **Mobile (<768px):** Top navigation with dropdown menu, stacked card layouts

Tables automatically convert to card views on mobile devices for optimal usability.

## Key Features

### Toast Notifications
Every action triggers appropriate toast feedback:
- Success: Login, save operations, status changes
- Error: Invalid credentials, validation failures
- Info: Processing states, warnings

### Modal Dialogs
Comprehensive modal system for:
- Authentication flows (multi-step forgot password)
- CRUD operations (Add/Edit entities)
- Detail views (Quotes, Messages, etc.)
- Announcements and communications

### Empty States
All pages include thoughtful empty states when no data is available.

### Loading States
Buttons show loading spinners and disable during async operations.

### Form Validation
Inline validation with helpful error messages and password strength indicators.

## Component Structure

```
/components
  /auth - Login and authentication flows
  /layout - App layout with sidebar
  /dashboard - Dashboard overview
  /fleets - Fleet management
  /quotes - Quote management
  /empty-legs - Empty legs management
  /subscribers - Subscriber management
  /messages - Message inbox
  /blog - Blog post management
  /notifications - Notification feed
  /audit - Audit log (admin only)
  /settings - System settings
  /profile - User profile
  /ui - shadcn/ui components
```

## Navigation

Main menu items:
- Dashboard
- Fleets
- Quotes
- Empty Legs
- Subscribers
- Messages
- Blog
- Notifications

Admin-only:
- Audit Log

Settings & User:
- Settings
- Profile
- Logout

## Branding

**Footer Text:**
- Login page: "Powered by ElVora"
- Dashboard: "Empowered by ElVora"
- Sidebar: "Empowered by ElVora"

## Design Philosophy

The dashboard follows a luxury, minimal, clean aesthetic:
- Generous white space
- Subtle shadows and borders
- Consistent spacing and typography
- Professional color palette (slate tones)
- Smooth transitions and animations
- Intuitive information hierarchy

## Future Enhancements

Potential areas for expansion:
- Real backend API integration
- WebSocket for real-time updates
- Advanced reporting and analytics
- Calendar view for bookings
- Multi-language support
- Dark mode implementation
- Export capabilities (CSV, PDF)
- Advanced filtering and sorting
- Drag-and-drop file uploads
- Real-time chat support
