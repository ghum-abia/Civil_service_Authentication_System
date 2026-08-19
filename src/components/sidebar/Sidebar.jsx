import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';

import { 
  LayoutDashboard, 
  Users, 
  Building2, 
  CalendarDays, 
  TrendingUp, 
  UserMinus, 
  ArrowLeftRight, 
  ScrollText, 
  LogOut, 
  X 
} from 'lucide-react';

export const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Civil Servants', path: '/dashboard/servants', icon: Users },
    { label: 'Departments', path: '/dashboard/departments', icon: Building2 },
    { label: 'MDAs', path: '/dashboard/mdas', icon: Building2 },
    { label: 'Leaves', path: '/dashboard/leaves', icon: CalendarDays },
    { label: 'Promotions', path: '/dashboard/promotions', icon: TrendingUp },
    { label: 'Retirements', path: '/dashboard/retirements', icon: UserMinus },
    { label: 'Transfers & Postings', path: '/dashboard/transfers', icon: ArrowLeftRight },
    { label: 'Audit Trail', path: '/dashboard/audit', icon: ScrollText },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Light Enterprise Sidebar */}
      <aside className={`
        fixed inset-y-0 pt-6 left-0 z-50 w-64 bg-white border-r border-slate-200 text-slate-700 flex flex-col transition-transform duration-300 ease-in-out lg:static lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Brand Header */}
        <div className="h-18 flex items-center justify-between px-6 border-b border-slate-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-[#0A2342] flex items-center justify-center text-white font-bold shadow-sm">
              CAS
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-slate-900 text-base block tracking-tight">Civil Service Records</span>
              <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Superadmin Portal</span>
            </div>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-400 hover:text-slate-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 pt-10 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/dashboard'}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) => `
                  flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150
                  ${isActive 
                    ? 'bg-blue-50/80 text-blue-700 shadow-2xs font-semibold' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
                `}
              >
                <Icon className={`w-5 h-5 mr-3 shrink-0 transition-colors`} />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* User Profile & Logout Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50">
          <div className="flex items-center mb-3 px-2">
            <div className="w-9 h-9 rounded-full bg-[#0A2342] text-white font-semibold flex items-center justify-center mr-3 shrink-0 text-sm shadow-2xs">
              {user?.firstName?.[0] || 'S'}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-slate-800 truncate">
                {user?.firstName ? `${user.firstName} ${user.lastName || ''}` : 'Super Admin'}
              </p>
              <p className="text-xs text-slate-400 truncate">{user?.email || 'admin@gov.ng'}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 hover:bg-white hover:text-red-600 hover:border-red-200 transition-all shadow-2xs"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;