"use client";
"use client";
import React, { useState } from 'react';
import {
  Dashboard,
  UserMultiple,
  Building,
  DocumentMultiple_02,
  ChartLineData,
  Settings,
  Notification,
  UserAvatar,
  Logout,
  Activity,
  WarningAlt,
  Search,
  ChevronDown,
  ChevronRight,
} from '@carbon/icons-react';
import { useRouter, usePathname } from 'next/navigation';

const SECZimDashboard = ({children}) => {
  const router = useRouter();
  const pathname = usePathname();
  const [expandedMenus, setExpandedMenus] = useState({
    smi: true,
    case: false,
    report: false,
    user: false,
  });

  const user = {
    name: 'John Doe',
    role: 'ADMIN',
    email: 'john.doe@seczim.co.zw'
  };

  // Menu configuration in JSON
  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: Dashboard,
      path: '/seczim',
      type: 'item'
    },
    {
      id: 'smi',
      label: 'SMI Management',
      icon: Building,
      type: 'group',
      children: [
        { id: 'smi-list', label: 'All Institutions', path: '/seczim/institutions' },
        { id: 'smi-onboarding', label: 'Onboarding', path: '/seczim/onboarding' },
        { id: 'smi-risk', label: 'Risk Assessment', path: '/seczim/risk-assessment' }
      ]
    },
    {
      id: 'case',
      label: 'Case Management',
      icon: DocumentMultiple_02,
      type: 'group',
      children: [
        { id: 'case-active', label: 'Active Cases', path: '/seczim/cases/active' },
        { id: 'case-new', label: 'New Investigation', path: '/seczim/cases/new' },
        { id: 'case-closed', label: 'Closed Cases', path: '/seczim/cases/closed' }
      ]
    },
    {
      id: 'alerts',
      label: 'Alerts & Suspicious Activity',
      icon: WarningAlt,
      path: '/seczim/alerts',
      type: 'item'
    },
    {
      id: 'report',
      label: 'Reports & Analytics',
      icon: ChartLineData,
      type: 'group',
      children: [
        { id: 'report-dashboard', label: 'Analytics Dashboard', path: '/seczim/reports/analytics' },
        { id: 'report-regulatory', label: 'Regulatory Reports', path: '/seczim/reports/regulatory' },
        { id: 'report-custom', label: 'Custom Reports', path: '/seczim/reports/custom' }
      ]
    },
    {
      id: 'audit',
      label: 'Audit Logs',
      icon: Activity,
      path: '/seczim/audit-logs',
      type: 'item'
    },
    {
      id: 'user',
      label: 'User Management',
      icon: UserMultiple,
      type: 'group',
      children: [
        { id: 'user-list', label: 'All Users', path: '/seczim/users' },
        { id: 'user-roles', label: 'Roles & Permissions', path: '/seczim/users/roles' },
        { id: 'user-activity', label: 'User Activity', path: '/seczim/users/activity' }
      ]
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      path: '/seczim/settings',
      type: 'item'
    }
  ];

  const handleLogout = () => {
    document.cookie = 'auth_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    window.location.href = '/login';
  };

  const toggleMenu = (menu) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menu]: !prev[menu]
    }));
  };

  const navigateTo = (path) => {
    router.push(path);
  };

  const getActiveItem = () => {
    // Remove /seczim prefix and get the current section
    const currentPath = pathname.replace('/seczim', '') || '/';
    if (currentPath === '/') return 'dashboard';
    
    // Find the active item by matching paths
    for (const item of menuItems) {
      if (item.type === 'item' && item.path === pathname) {
        return item.id;
      }
      if (item.type === 'group' && item.children) {
        const activeChild = item.children.find(child => child.path === pathname);
        if (activeChild) return activeChild.id;
      }
    }
    
    return 'dashboard';
  };

  const getPageTitle = () => {
    const activeId = getActiveItem();
    
    // Find the active item
    for (const item of menuItems) {
      if (item.id === activeId) return item.label;
      if (item.children) {
        const child = item.children.find(child => child.id === activeId);
        if (child) return child.label;
      }
    }
    
    return 'Dashboard Overview';
  };

  const getBreadcrumb = () => {
    const activeId = getActiveItem();
    const breadcrumbs = ['Home'];
    
    // Find parent and child for breadcrumb
    for (const item of menuItems) {
      if (item.id === activeId) {
        breadcrumbs.push(item.label);
        break;
      }
      if (item.children) {
        const child = item.children.find(child => child.id === activeId);
        if (child) {
          breadcrumbs.push(item.label, child.label);
          break;
        }
      }
    }
    
    return breadcrumbs.join(' / ');
  };

  const MenuItem = ({ icon: Icon, label, id, path, onClick, isActive }) => (
    <button
      onClick={() => {
        if (path) navigateTo(path);
        onClick?.();
      }}
      className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
        isActive 
          ? 'bg-amber-50 border-l-4 border-amber-800 text-amber-900 font-medium' 
          : 'text-gray-700 hover:bg-gray-50 border-l-4 border-transparent'
      }`}
    >
      <Icon size={20} className={isActive ? 'text-amber-800' : 'text-gray-600'} />
      <span className="text-sm">{label}</span>
    </button>
  );

  const MenuGroup = ({ icon: Icon, label, id, children }) => {
    const isExpanded = expandedMenus[id];
    const hasActiveChild = children.some(child => child.props.isActive);

    return (
      <div>
        <button
          onClick={() => toggleMenu(id)}
          className={`w-full flex items-center justify-between px-4 py-3 text-left transition-colors ${
            hasActiveChild ? 'bg-amber-50 text-amber-900' : 'text-gray-700 hover:bg-gray-50'
          }`}
        >
          <div className="flex items-center gap-3">
            <Icon size={20} className={hasActiveChild ? 'text-amber-800' : 'text-gray-600'} />
            <span className="text-sm font-medium">{label}</span>
          </div>
          {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </button>
        {isExpanded && (
          <div className="bg-gray-50">
            {children}
          </div>
        )}
      </div>
    );
  };

  const SubMenuItem = ({ label, id, path, onClick, isActive }) => (
    <button
      onClick={() => {
        if (path) navigateTo(path);
        onClick?.();
      }}
      className={`w-full flex items-center gap-3 pl-12 pr-4 py-2.5 text-left text-sm transition-colors ${
        isActive 
          ? 'bg-amber-100 text-amber-900 font-medium border-l-4 border-amber-800' 
          : 'text-gray-600 hover:bg-gray-100 border-l-4 border-transparent'
      }`}
    >
      {label}
    </button>
  );

  const activeItem = getActiveItem();

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar - Fixed width */}
      <aside className="h-full w-64 bg-white border-r border-gray-200 z-40">
        {/* Sidebar Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-amber-800 flex items-center justify-center text-white font-bold text-xs">
              SEC
            </div>
            <span className="font-semibold text-gray-900 text-sm">SECZim AML/TF</span>
          </div>
        </div>

        {/* User Info */}
        <div className="px-4 py-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-800 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
              {user.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-gray-900 truncate">{user.name}</div>
              <div className="text-xs text-gray-600">{user.role}</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-2">
          {menuItems.map((item) => {
            if (item.type === 'item') {
              return (
                <MenuItem
                  key={item.id}
                  icon={item.icon}
                  label={item.label}
                  id={item.id}
                  path={item.path}
                  isActive={activeItem === item.id}
                />
              );
            }
            
            if (item.type === 'group') {
              return (
                <MenuGroup 
                  key={item.id}
                  icon={item.icon}
                  label={item.label}
                  id={item.id}
                >
                  {item.children.map((child) => (
                    <SubMenuItem
                      key={child.id}
                      label={child.label}
                      id={child.id}
                      path={child.path}
                      isActive={activeItem === child.id}
                    />
                  ))}
                </MenuGroup>
              );
            }
            
            return null;
          })}

          <div className="my-2 border-t border-gray-200"></div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-left text-red-600 hover:bg-red-50 transition-colors border-l-4 border-transparent"
          >
            <Logout size={20} />
            <span className="text-sm">Logout</span>
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col ml-64 min-w-0">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 fixed top-0 right-0 z-30 transition-all duration-300"
          style={{ left: '16rem' }}
        >
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold text-gray-900">
              {getPageTitle()}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
              <Search size={20} className="text-gray-700" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
              <Notification size={20} className="text-gray-700" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-600 rounded-full"></span>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <UserAvatar size={20} className="text-gray-700" />
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto mt-16 p-6">
          {/* Breadcrumb */}
          <div className="text-sm text-gray-600 mb-4">
            {getBreadcrumb()}
          </div>

            {children}

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-gray-200 text-center text-sm text-gray-600">
            <p>© 2024 Securities and Exchange Commission of Zimbabwe. All rights reserved.</p>
            <p className="mt-1">AML/TF Monitoring Platform v1.0</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SECZimDashboard;