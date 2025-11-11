import { useState } from 'react';
import { AuthProvider, useAuth } from './lib/auth-context';
import { LoginPage } from './components/auth/LoginPage';
import { AppLayout } from './components/layout/AppLayout';
import { DashboardPage } from './components/dashboard/DashboardPage';
import { FleetsPage } from './components/fleets/FleetsPage';
import { QuotesPage } from './components/quotes/QuotesPage';
import { EmptyLegsPage } from './components/empty-legs/EmptyLegsPage';
import { SubscribersPage } from './components/subscribers/SubscribersPage';
import { MessagesPage } from './components/messages/MessagesPage';
import { BlogPage } from './components/blog/BlogPage';
import { NotificationsPage } from './components/notifications/NotificationsPage';
import { AuditLogPage } from './components/audit/AuditLogPage';
import { StaffPage } from './components/staff/StaffPage';
import { SettingsPage } from './components/settings/SettingsPage';
import { ProfilePage } from './components/profile/ProfilePage';
import { Toaster } from './components/ui/sonner';

function AppContent() {
  const { isAuthenticated, user } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage onNavigate={setCurrentPage} />;
      case 'fleets':
        return <FleetsPage />;
      case 'quotes':
        return <QuotesPage />;
      case 'empty-legs':
        return <EmptyLegsPage />;
      case 'subscribers':
        return <SubscribersPage />;
      case 'messages':
        return <MessagesPage />;
      case 'blog':
        return <BlogPage />;
      case 'notifications':
        return <NotificationsPage />;
      case 'audit-log':
        return user?.role === 'ADMIN' ? <AuditLogPage /> : <DashboardPage onNavigate={setCurrentPage} />;
      case 'staff':
        return user?.role === 'ADMIN' ? <StaffPage /> : <DashboardPage onNavigate={setCurrentPage} />;
      case 'settings':
        return <SettingsPage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <DashboardPage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <AppLayout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </AppLayout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
      <Toaster position="top-right" richColors />
    </AuthProvider>
  );
}