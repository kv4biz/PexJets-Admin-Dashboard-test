import { ReactNode, useState } from 'react';
import { useAuth } from '../../lib/auth-context';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from '../ui/sidebar';
import {
  LayoutDashboard,
  Plane,
  FileText,
  Route,
  Users,
  MessageSquare,
  FileEdit,
  Bell,
  FileBarChart,
  Settings,
  UserCircle,
  LogOut,
  Menu,
  UserCog,
} from 'lucide-react';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback } from '../ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { Badge } from '../ui/badge';

interface AppLayoutProps {
  children: ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'fleets', label: 'Fleets', icon: Plane },
  { id: 'quotes', label: 'Quotes', icon: FileText },
  { id: 'empty-legs', label: 'Empty Legs', icon: Route },
  { id: 'subscribers', label: 'Subscribers', icon: Users },
  { id: 'messages', label: 'Messages', icon: MessageSquare },
  { id: 'blog', label: 'Blog', icon: FileEdit },
  { id: 'notifications', label: 'Notifications', icon: Bell },
];

const adminMenuItems = [
  { id: 'audit-log', label: 'Audit Log', icon: FileBarChart },
  { id: 'staff', label: 'Staff', icon: UserCog },
];

const bottomMenuItems = [
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'profile', label: 'Profile', icon: UserCircle },
];

export function AppLayout({ children, currentPage, onNavigate }: AppLayoutProps) {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAdmin = user?.role === 'ADMIN';
  const notificationCount = 3; // Mock notification count

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-slate-50">
        {/* Desktop Sidebar - Black with White Text */}
        <Sidebar className="hidden md:flex bg-black">
          <SidebarHeader className="p-4" style={{ borderBottom: '1px solid #1a1a1a' }}>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-none flex items-center justify-center" style={{ backgroundColor: '#D4AF37' }}>
                <Plane className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-white">PexJets</h2>
                <p className="text-slate-400">Admin Portal</p>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="text-slate-400">Main Menu</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        onClick={() => handleNavigate(item.id)}
                        isActive={currentPage === item.id}
                        className={currentPage === item.id ? 'bg-[#D4AF37] text-black hover:bg-[#D4AF37] hover:text-black' : 'text-white hover:bg-[#1a1a1a] hover:text-white'}
                      >
                        <item.icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {isAdmin && (
              <SidebarGroup>
                <SidebarGroupLabel className="text-slate-400">Admin</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {adminMenuItems.map((item) => (
                      <SidebarMenuItem key={item.id}>
                        <SidebarMenuButton
                          onClick={() => handleNavigate(item.id)}
                          isActive={currentPage === item.id}
                          className={currentPage === item.id ? 'bg-[#D4AF37] text-black hover:bg-[#D4AF37] hover:text-black' : 'text-white hover:bg-[#1a1a1a] hover:text-white'}
                        >
                          <item.icon className="w-4 h-4" />
                          <span>{item.label}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            )}

            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  {bottomMenuItems.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        onClick={() => handleNavigate(item.id)}
                        isActive={currentPage === item.id}
                        className={currentPage === item.id ? 'bg-[#D4AF37] text-black hover:bg-[#D4AF37] hover:text-black' : 'text-white hover:bg-[#1a1a1a] hover:text-white'}
                      >
                        <item.icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="p-4" style={{ borderTop: '1px solid #1a1a1a' }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Avatar className="w-8 h-8">
                  <AvatarFallback style={{ backgroundColor: '#D4AF37', color: '#0C0C0C' }}>
                    {user?.name.split(' ').map(n => n[0]).join('') || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-white truncate">{user?.name}</p>
                  <p className="text-slate-400">{user?.role}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={logout}
                className="shrink-0 text-white hover:bg-[#1a1a1a] hover:text-white"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
            <div className="mt-4 pt-4" style={{ borderTop: '1px solid #1a1a1a' }}>
              <p className="text-center text-slate-400">Powered by <span style={{ color: '#D4AF37' }}>ElVora</span></p>
            </div>
          </SidebarFooter>
        </Sidebar>

        {/* Mobile Navigation */}
        <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-none flex items-center justify-center" style={{ backgroundColor: '#0C0C0C' }}>
                <Plane className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-slate-900">PexJets</h2>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>

          {mobileMenuOpen && (
            <div className="border-t border-slate-200 bg-white">
              <div className="p-4 space-y-1">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavigate(item.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 transition-colors ${
                      currentPage === item.id
                        ? 'bg-slate-100 text-slate-900'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                ))}
                {isAdmin && adminMenuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavigate(item.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 transition-colors ${
                      currentPage === item.id
                        ? 'bg-slate-100 text-slate-900'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                ))}
                {bottomMenuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavigate(item.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 transition-colors ${
                      currentPage === item.id
                        ? 'bg-slate-100 text-slate-900'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                ))}
                <button
                  onClick={logout}
                  className="w-full flex items-center space-x-3 px-3 py-2 text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Main Content with Sticky Topbar */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Sticky Topbar - Desktop Only */}
          <div className="hidden md:block sticky top-0 z-40 bg-white border-b border-slate-200">
            <div className="flex items-center justify-end px-6 py-3 gap-4">
              {/* Notification Icon with Badge */}
              <button
                onClick={() => handleNavigate('notifications')}
                className="relative p-2 hover:bg-slate-100 transition-colors"
              >
                <Bell className="w-5 h-5 text-slate-700" />
                {notificationCount > 0 && (
                  <Badge
                    className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0"
                    style={{ backgroundColor: '#D4AF37', color: '#0C0C0C', fontSize: '0.625rem' }}
                  >
                    {notificationCount}
                  </Badge>
                )}
              </button>

              {/* User Avatar Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2 p-1 hover:bg-slate-100 transition-colors">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback style={{ backgroundColor: '#0C0C0C', color: 'white' }}>
                        {user?.name.split(' ').map(n => n[0]).join('') || 'U'}
                      </AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-slate-900">{user?.name}</p>
                      <p className="text-slate-500">{user?.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => handleNavigate('profile')}>
                    <UserCircle className="w-4 h-4 mr-2" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleNavigate('settings')}>
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Main Content Area */}
          <main className="flex-1 overflow-auto">
            <div className="md:hidden h-16" /> {/* Spacer for mobile header */}
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}