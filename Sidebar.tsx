import React from 'react';
import { 
  Activity, 
  LayoutDashboard, 
  Users, 
  PlusCircle, 
  BarChart3, 
  LogOut, 
  UserCheck
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: { name: string; username: string; role: string } | null;
  onLogout: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, user, onLogout }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'clients', label: 'Client Directory', icon: Users },
    { id: 'add_client', label: 'Register Client', icon: PlusCircle },
    { id: 'reports', label: 'Reports & Metrics', icon: BarChart3 },
  ];

  return (
    <aside className="w-64 h-full bg-white text-slate-700 flex flex-col shrink-0 border-r border-slate-200" id="app-sidebar">
      {/* Branding Header */}
      <div className="p-6 flex items-center gap-3 select-none">
        <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold shrink-0">
          <Activity className="w-4 h-4" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-emerald-950 leading-none">HYU Wellness</h1>
          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block mt-1">Programme Tracker</span>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        <span className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-3 font-mono">Main Menu</span>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                isActive 
                  ? 'bg-emerald-50 text-emerald-700 shadow-sm border border-emerald-100/50' 
                  : 'hover:bg-slate-50 hover:text-slate-950 text-slate-500 border border-transparent'
              }`}
              id={`nav-item-${item.id}`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* User Information Footer & Logout */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-3 p-2 rounded-xl border border-transparent">
          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 shrink-0 select-none">
            <UserCheck className="w-4 h-4" />
          </div>
          <div className="overflow-hidden flex-1">
            <h4 className="text-xs font-bold text-slate-800 truncate">{user?.name || 'Admin User'}</h4>
            <p className="text-[10px] text-slate-400 truncate font-medium">{user?.role || 'Administrator'}</p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="mt-3 w-full flex items-center justify-center gap-2 px-3 py-2 border border-slate-200 hover:border-red-200 hover:bg-red-50 hover:text-red-600 rounded-xl text-xs font-bold text-slate-500 transition-all cursor-pointer"
          id="btn-logout"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Exit Account</span>
        </button>
      </div>
    </aside>
  );
}
