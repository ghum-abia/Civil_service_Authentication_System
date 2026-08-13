import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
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
import { useAuthStore } from '../../store/useAuthStore';

export const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Civil Servants', path: '/dashboard/servants', icon: Users },
    { label: 'MDAs & Departments', path: '/dashboard/mdas', icon: Building2 },
    { label: 'Leave Lifecycles', path: '/dashboard/leaves', icon: CalendarDays },
    { label: 'Promotions', path: '/dashboard/promotions', icon: TrendingUp },
    { label: 'Retirements', path: '/dashboard/retirements', icon: UserMinus },
    { label: 'Transfers & Postings', path: '/dashboard/transfers', icon: ArrowLeftRight },
    { label: 'Audit Trail', path: '/dashboard/audit', icon: ScrollText },
  ];

  return (
    <>
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation Panel */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-slate-300 flex flex-col transition-transform duration-300 ease-in-out lg:static lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Sidebar Header / Brand */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800">
          <div className="flex items-center">
            <Building2 className="w-7 h-7 text-blue-500 mr-3" />
            <span className="font-bold text-base text-white tracking-wide">CivicRecords</span>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/dashboard'}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) => `
                  flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors
                  ${isActive 
                    ? 'bg-blue-600 text-white' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
                `}
              >
                <Icon className="w-5 h-5 mr-3 shrink-0" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Superadmin User Profile Footer */}
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center mb-3 px-2">
            <div className="w-9 h-9 rounded-full bg-blue-500/20 text-blue-400 font-bold flex items-center justify-center mr-3 shrink-0">
              {user?.firstName?.[0] || 'S'}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-white truncate">
                {user?.firstName ? `${user.firstName} ${user.lastName || ''}` : 'Super Admin'}
              </p>
              <p className="text-xs text-slate-400 truncate">{user?.email || 'System Controller'}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center px-4 py-2 border border-slate-700 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;