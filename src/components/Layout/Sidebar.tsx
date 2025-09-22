import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { 
  GraduationCap, 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  Building2, 
  UserCheck, 
  Calendar, 
  Clock, 
  CreditCard,
  Calculator,
  Library,
  Home,
  Bell,
  FileText,
  Activity,
  Settings,

} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  mobileMenuOpen: boolean;
  onMobileMenuClose: () => void;
}

interface MenuItem {
  icon: React.ElementType;
  label: string;
  path: string;
  roles: string[];
}

const menuItems: MenuItem[] = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/', roles: ['admin', 'registrar', 'faculty', 'student', 'accountant', 'guest'] },
  { icon: Users, label: 'Students', path: '/students', roles: ['admin', 'registrar', 'faculty'] },
  { icon: BookOpen, label: 'Courses', path: '/courses', roles: ['admin', 'registrar', 'faculty'] },
  { icon: Building2, label: 'Departments', path: '/departments', roles: ['admin', 'registrar'] },
  { icon: UserCheck, label: 'Faculty', path: '/faculty', roles: ['admin', 'registrar'] },
  { icon: Calendar, label: 'Attendance', path: '/attendance', roles: ['admin', 'registrar', 'faculty', 'student'] },
  { icon: Clock, label: 'Timetable', path: '/timetable', roles: ['admin', 'registrar', 'faculty', 'student'] },
  { icon: Users, label: 'Enrollment', path: '/enrollment', roles: ['admin', 'registrar', 'student'] },
  { icon: CreditCard, label: 'Fees & Payments', path: '/fees', roles: ['admin', 'registrar', 'accountant', 'student'] },
  { icon: Calculator, label: 'Accounting', path: '/accounting', roles: ['admin', 'accountant'] },
  { icon: Library, label: 'Library', path: '/library', roles: ['admin', 'faculty', 'student'] },
  { icon: Home, label: 'Hostel', path: '/hostel', roles: ['admin', 'student'] },
  { icon: Bell, label: 'Notifications', path: '/notifications', roles: ['admin', 'registrar', 'faculty', 'student', 'accountant', 'guest'] },
  { icon: FileText, label: 'Reports', path: '/reports', roles: ['admin', 'registrar', 'accountant'] },
  { icon: Activity, label: 'Audit Logs', path: '/audit-logs', roles: ['admin'] },
  { icon: Settings, label: 'Settings', path: '/settings', roles: ['admin', 'registrar', 'faculty', 'student', 'accountant', 'guest'] }
];

export default function Sidebar({ collapsed, mobileMenuOpen, onMobileMenuClose }: SidebarProps) {
  const { user } = useAuth();

  const filteredMenuItems = menuItems.filter(item => 
    user && item.roles.includes(user.role)
  );

  const sidebarVariants = {
    expanded: { width: '16rem' },
    collapsed: { width: '4rem' }
  };

  const mobileSidebarVariants = {
    open: { x: 0 },
    closed: { x: '-100%' }
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.div
        className="hidden lg:block bg-white border-r border-gray-200 shadow-sm relative z-30"
        variants={sidebarVariants}
        animate={collapsed ? 'collapsed' : 'expanded'}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center">
              <GraduationCap className="h-8 w-8 text-blue-600 flex-shrink-0" />
              <AnimatePresence>
                {!collapsed && (
                  <motion.div
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    className="ml-3 overflow-hidden"
                  >
                    <h1 className="text-xl font-bold text-gray-900 whitespace-nowrap">UniMS</h1>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {filteredMenuItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onMobileMenuClose}
                  className={({ isActive }) =>
                    `group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                        : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                    }`
                  }
                >
                  <Icon className="flex-shrink-0 h-5 w-5" />
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: 'auto' }}
                        exit={{ opacity: 0, width: 0 }}
                        className="ml-3 overflow-hidden whitespace-nowrap"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </NavLink>
              );
            })}
          </nav>

          {/* User Profile */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center">
              <img
                className="h-8 w-8 rounded-full flex-shrink-0"
                src={user?.avatar || 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?w=100&h=100&fit=crop&crop=face'}
                alt={user?.name}
              />
              <AnimatePresence>
                {!collapsed && (
                  <motion.div
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    className="ml-3 overflow-hidden"
                  >
                    <div className="text-sm font-medium text-gray-900 whitespace-nowrap">
                      {user?.name}
                    </div>
                    <div className="text-xs text-gray-500 capitalize whitespace-nowrap">
                      {user?.role}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Mobile Sidebar */}
      <motion.div
        className="lg:hidden fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-200 shadow-lg z-50"
        variants={mobileSidebarVariants}
        animate={mobileMenuOpen ? 'open' : 'closed'}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center">
              <GraduationCap className="h-8 w-8 text-blue-600" />
              <h1 className="ml-3 text-xl font-bold text-gray-900">UniMS</h1>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {filteredMenuItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onMobileMenuClose}
                  className={({ isActive }) =>
                    `group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                        : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                    }`
                  }
                >
                  <Icon className="flex-shrink-0 h-5 w-5 mr-3" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* User Profile */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center">
              <img
                className="h-8 w-8 rounded-full"
                src={user?.avatar || 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?w=100&h=100&fit=crop&crop=face'}
                alt={user?.name}
              />
              <div className="ml-3">
                <div className="text-sm font-medium text-gray-900">
                  {user?.name}
                </div>
                <div className="text-xs text-gray-500 capitalize">
                  {user?.role}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}