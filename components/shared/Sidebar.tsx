'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Building2, 
  Briefcase, 
  CreditCard, 
  Search,
  FileText,
  Settings,
  User,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

const agentMenuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/agent/dashboard' },
  { 
    icon: Briefcase, 
    label: 'Jobs', 
    href: '/agent/jobs',
    submenu: [
      { label: 'All Jobs', href: '/agent/jobs' },
      { label: 'Post New Job', href: '/agent/jobs/post' },
    ]
  },
  { icon: CreditCard, label: 'Payments', href: '/agent/payments' },
];

const agentAccountItems = [
  { icon: User, label: 'Profile', href: '/agent/profile' },
  { icon: Settings, label: 'Settings', href: '/agent/settings' },
];

const contractorMenuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/contractor/dashboard' },
  { icon: Search, label: 'Browse Jobs', href: '/contractor/jobs/browse' },
  { icon: FileText, label: 'My Applications', href: '/contractor/applications' },
  { icon: Briefcase, label: 'Active Jobs', href: '/contractor/jobs/active' },
  { icon: CreditCard, label: 'Invoices', href: '/contractor/invoices' },
];

const contractorAccountItems = [
  { icon: User, label: 'Profile', href: '/contractor/profile' },
  { icon: Settings, label: 'Settings', href: '/contractor/settings' },
];

export default function Sidebar() {
  const { currentUser } = useAuth();
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);

  const menuItems = currentUser?.role === 'agent' ? agentMenuItems : contractorMenuItems;
  const accountItems = currentUser?.role === 'agent' ? agentAccountItems : contractorAccountItems;

  const toggleSubmenu = (href: string) => {
    setExpandedMenu(expandedMenu === href ? null : href);
  };

  return (
    <aside className={cn(
      'bg-gradient-to-b from-slate-100 to-slate-200 dark:bg-gradient-to-b dark:from-gray-800 dark:to-gray-700 border-r border-slate-300 dark:border-gray-600 transition-all duration-300 flex flex-col shadow-sm',
      isCollapsed ? 'w-16' : 'w-64'
    )}>
      {/* Header */}
      <div className="p-6 border-b border-slate-400 dark:border-gray-500">
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 rounded-lg overflow-hidden">
            <img 
              src="/img/logo.svg" 
              alt="Taskify Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          {!isCollapsed && (
            <div className="flex-1 ml-3">
              <h1 className="text-xl font-bold text-primary-600 dark:text-primary-400 font-heading">
                Taskify
              </h1>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 capitalize">
                {currentUser?.role} Portal
              </p>
            </div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ml-auto"
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            ) : (
              <ChevronLeft className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            )}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          const hasSubmenu = item.submenu && item.submenu.length > 0;
          const isExpanded = expandedMenu === item.href;

          return (
            <div key={item.href}>
              {hasSubmenu ? (
                <button
                  onClick={() => toggleSubmenu(item.href)}
                  className={cn(
                    'flex items-center justify-between w-full p-3 rounded-lg transition-colors',
                    isActive
                      ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  )}
                >
                  <div className={cn(
                    'flex items-center',
                    isCollapsed ? 'justify-center w-full' : 'space-x-3'
                  )}>
                    <item.icon className="w-5 h-5 flex-shrink-0" />
                    {!isCollapsed && <span className="font-medium">{item.label}</span>}
                  </div>
                  {!isCollapsed && (
                    <ChevronRight className={cn(
                      'w-4 h-4 transition-transform',
                      isExpanded && 'rotate-90'
                    )} />
                  )}
                </button>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center p-3 rounded-lg transition-colors',
                    isCollapsed ? 'justify-center' : 'space-x-3',
                    isActive
                      ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  )}
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  {!isCollapsed && <span className="font-medium">{item.label}</span>}
                </Link>
              )}

              {/* Submenu */}
              {hasSubmenu && isExpanded && !isCollapsed && (
                <div className="ml-8 mt-2 space-y-1">
                  {item.submenu?.map((subItem) => (
                    <Link
                      key={subItem.href}
                      href={subItem.href}
                      className={cn(
                        'block p-2 rounded-lg text-sm transition-colors',
                        pathname === subItem.href
                          ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                      )}
                    >
                      {subItem.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
        
        {/* Account Section */}
        <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700">
          {!isCollapsed && (
            <p className="px-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
              Account
            </p>
          )}
          {accountItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center p-3 rounded-lg transition-colors',
                  isCollapsed ? 'justify-center' : 'space-x-3',
                  isActive
                    ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                )}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!isCollapsed && <span className="font-medium">{item.label}</span>}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3">
          <img
            src={currentUser?.avatar || formData?.avatar}
            alt={currentUser?.name}
            className="w-10 h-10 rounded-full"
          />
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                {currentUser?.name}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                {currentUser?.email}
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}