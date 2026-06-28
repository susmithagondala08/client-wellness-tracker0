import React, { useEffect, useState } from 'react';
import { 
  Users, 
  Activity, 
  CheckCircle2, 
  Calendar, 
  AlertTriangle, 
  ArrowRight,
  TrendingUp,
  PlusCircle,
  Sparkles,
  RefreshCw,
  Clock,
  UserCheck,
  Search
} from 'lucide-react';
import { DashboardStats, AlertItem } from '../types';

interface DashboardViewProps {
  onNavigate: (tab: string) => void;
  onViewClient: (clientId: number) => void;
  onRefreshTrigger?: number;
}

export default function DashboardView({ onNavigate, onViewClient, onRefreshTrigger }: DashboardViewProps) {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [resStats, resAlerts] = await Promise.all([
        fetch('/api/dashboard'),
        fetch('/api/alerts')
      ]);

      if (!resStats.ok || !resAlerts.ok) {
        throw new Error('Failed to load dashboard metrics');
      }

      const statsData = await resStats.json();
      const alertsData = await resAlerts.json();

      setStats(statsData);
      setAlerts(alertsData);
      setError('');
    } catch (err: any) {
      setError(err.message || 'Failed connecting to database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [onRefreshTrigger]);

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-12 bg-slate-50">
        <div className="w-10 h-10 border-3 border-emerald-500/20 border-t-emerald-600 rounded-full animate-spin mb-4" />
        <p className="text-sm text-slate-500 font-medium font-mono">Compiling analytic boards...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 max-w-2xl mx-auto bg-slate-50">
        <div className="bg-red-50 border border-red-100 rounded-2xl p-6 text-center shadow-lg shadow-red-900/5">
          <AlertTriangle className="w-12 h-12 text-red-600 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-900 mb-1">Retrieval Malfunction</h3>
          <p className="text-sm text-slate-600 mb-4">{error}</p>
          <button 
            onClick={fetchDashboardData}
            className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-semibold transition-all shadow-sm"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  // Calculate days remaining helper
  const getDaysRemainingNumber = (dateStr: string) => {
    const today = new Date('2026-06-15');
    const renewal = new Date(dateStr);
    const diffTime = renewal.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const getDaysRemainingMessage = (dateStr: string) => {
    const diffDays = getDaysRemainingNumber(dateStr);
    if (diffDays === 0) return 'Renewing today';
    if (diffDays < 0) return `Overdue ${Math.abs(diffDays)}d`;
    return `Exp. ${diffDays}d`;
  };

  const filteredRecentClients = stats?.recentClients 
    ? stats.recentClients.filter(client => {
        return (
          client.client_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          client.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
          client.programme_type.toLowerCase().includes(searchTerm.toLowerCase())
        );
      })
    : [];

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 px-6 py-8 space-y-6 max-w-7xl mx-auto w-full" id="dashboard-view-panel">
      {/* HEADER */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Programme Dashboard</h2>
          <p className="text-slate-500 text-sm">Track and manage client wellness journeys smoothly</p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={fetchDashboardData}
            className="p-2.5 text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:border-slate-300 rounded-xl transition-all shadow-sm"
            title="Refresh statistics"
            id="btn-sync-dashboard"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <button
            onClick={() => onNavigate('add_client')}
            className="bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-shadow shadow-lg shadow-emerald-600/10 flex items-center gap-2 cursor-pointer"
            id="btn-register-dashboard"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Register New Client</span>
          </button>
        </div>
      </header>

      {/* STAT CARDS BENTO ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 select-none">
        
        {/* Total Clients */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 font-mono">Total Clients</p>
            <h3 className="text-3xl font-extrabold text-slate-900 font-mono tracking-tight">{stats?.totalClients ?? 0}</h3>
          </div>
          <p className="text-[10px] text-emerald-600 mt-2 font-semibold flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +12% from last month
          </p>
        </div>

        {/* Active Programmes */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 font-mono">Active Programmes</p>
            <h3 className="text-3xl font-extrabold text-emerald-600 font-mono tracking-tight">{stats?.activeProgrammes ?? 0}</h3>
          </div>
          <p className="text-[10px] text-slate-500 mt-2 font-medium">Currently in progress</p>
        </div>

        {/* Completed */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 font-mono">Completed</p>
            <h3 className="text-3xl font-extrabold text-slate-900 font-mono tracking-tight">{stats?.completedProgrammes ?? 0}</h3>
          </div>
          <p className="text-[10px] text-blue-600 mt-2 font-semibold">88% Satisfaction rate</p>
        </div>

        {/* Renewals Due (changes style based on alerts) */}
        {alerts.length > 0 ? (
          <div className="bg-orange-50 p-5 rounded-2xl border border-orange-100 shadow-sm ring-1 ring-orange-200 flex flex-col justify-between">
            <div>
              <p className="text-[10px] font-bold text-orange-600 uppercase tracking-wider mb-1 font-mono">Renewals Due</p>
              <h3 className="text-3xl font-extrabold text-orange-700 font-mono tracking-tight">{stats?.upcomingRenewals ?? 0}</h3>
            </div>
            <p className="text-[10px] text-orange-500 mt-2 font-bold flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5 text-orange-600 animate-pulse" />
              Alert: Next 7 days
            </p>
          </div>
        ) : (
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 font-mono">Renewals Due</p>
              <h3 className="text-3xl font-extrabold text-slate-900 font-mono tracking-tight">{stats?.upcomingRenewals ?? 0}</h3>
            </div>
            <p className="text-[10px] text-slate-500 mt-2 font-medium">Next 7 days</p>
          </div>
        )}
      </div>

      {/* CORE BENTO GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* RECENT RECOGNIZED PROGRAMMES - BIG BENTO (Col Span 3) */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden" id="dashboard-recent-bento">
          <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/20">
            <div>
              <h4 className="font-bold text-slate-900 text-sm">Active Programmes</h4>
              <p className="text-xs text-slate-400">The most recently updated client wellness files</p>
            </div>
            
            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name, email, status..."
                className="w-full pl-9 pr-3 py-1.5 bg-white border border-slate-200 outline-none rounded-lg text-xs text-slate-900 placeholder-slate-400 font-medium focus:border-emerald-600 transition-all"
                id="dashboard-client-search"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>

            <button
              onClick={() => onNavigate('clients')}
              className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>View Directory</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex-1 overflow-x-auto">
            {filteredRecentClients && filteredRecentClients.length > 0 ? (
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50/50 text-[10px] uppercase text-slate-400 font-bold border-b border-slate-100">
                  <tr>
                    <th className="px-5 py-3.5">Client & Email</th>
                    <th className="px-5 py-3.5">Programme</th>
                    <th className="px-5 py-3.5">Attendance</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="text-xs divide-y divide-slate-100">
                  {filteredRecentClients.map((client) => {
                    const progressFraction = client.session_attendance !== undefined 
                      ? Math.min(100, Math.round((client.session_attendance / 15) * 100))
                      : 40;

                    return (
                      <tr key={client.id} className="hover:bg-slate-50/40 transition-all group">
                        <td className="px-5 py-4">
                          <p 
                            onClick={() => onViewClient(client.id)}
                            className="font-bold text-slate-800 hover:text-emerald-600 cursor-pointer transition-colors"
                          >
                            {client.client_name}
                          </p>
                          <p className="text-[10px] text-slate-400 tracking-tight font-mono">{client.email}</p>
                        </td>
                        <td className="px-5 py-4 text-slate-600 font-medium">
                          {client.programme_type}
                        </td>
                        <td className="px-5 py-4">
                          <div className="w-24">
                            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                              <div 
                                className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
                                style={{ width: `${progressFraction}%` }} 
                              />
                            </div>
                            <p className="text-[9px] mt-1 text-slate-400 font-mono">
                              {client.session_attendance ?? 0} sessions logged
                            </p>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            client.status === 'Active' 
                              ? 'bg-emerald-100 text-emerald-700' 
                              : client.status === 'Completed'
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-slate-100 text-slate-500'
                          }`}>
                            {client.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <button
                            onClick={() => onViewClient(client.id)}
                            className="text-xs text-slate-400 font-bold hover:text-emerald-600 transition-colors uppercase font-mono cursor-pointer"
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <div className="p-12 text-center text-slate-400 text-xs">
                {searchTerm ? 'No registered records matching search criteria.' : "No registered records in directory. Let's seed information."}
              </div>
            )}
          </div>
        </div>

        {/* RENEWALS ALERTS LIST (Col Span 1) */}
        <div className="lg:col-span-1 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col" id="dashboard-alerts-bento">
          <h4 className="font-bold text-slate-900 text-sm mb-4">Renewal Alerts</h4>
          
          <div className="space-y-3 flex-1 overflow-y-auto max-h-[300px]">
            {alerts.length > 0 ? (
              alerts.map((alert) => {
                const daysRemaining = getDaysRemainingNumber(alert.renewal_date);
                const isCritical = daysRemaining <= 3;

                return (
                  <div 
                    key={alert.id}
                    onClick={() => onViewClient(alert.id)}
                    className={`p-3 rounded-xl border transition-all hover:scale-[1.01] hover:shadow-xs cursor-pointer ${
                      isCritical 
                        ? 'bg-red-50 border-red-100 hover:border-red-200' 
                        : 'bg-slate-50 border-slate-100 hover:border-slate-200'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <p className={`text-xs font-bold ${isCritical ? 'text-red-900' : 'text-slate-900'}`}>
                        {alert.client_name}
                      </p>
                      <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md font-mono ${
                        isCritical ? 'bg-red-100 text-red-700' : 'bg-slate-200/50 text-slate-600'
                      }`}>
                        {getDaysRemainingMessage(alert.renewal_date)}
                      </span>
                    </div>
                    <p className={`text-[10px] ${isCritical ? 'text-red-700/80' : 'text-slate-500'} mt-1 uppercase font-semibold font-mono tracking-tight`}>
                      {alert.programme_type}
                    </p>
                  </div>
                );
              })
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-4">
                <CheckCircle2 className="w-8 h-8 text-slate-300 mb-2" />
                <p className="text-xs text-slate-400 font-bold">All clear</p>
                <p className="text-[10px] text-slate-400 mt-1">No pending expirations inside next 7 days</p>
              </div>
            )}
          </div>
          
          <button 
            onClick={() => onNavigate('clients')}
            className="mt-4 w-full py-2.5 text-xs font-bold text-slate-500 hover:text-emerald-700 border-t border-slate-100 transition-colors uppercase font-mono cursor-pointer"
          >
            View All Renewals
          </button>
        </div>

      </div>

      {/* LOWER BENTO ROW (emerald report + active services list) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* PROGRESS REPORT CARD - DEEP EMERALD */}
        <div className="bg-emerald-900 rounded-2xl p-6 text-white relative overflow-hidden flex flex-col justify-between shadow-sm min-h-[220px]" id="dashboard-progress-bento">
          <div className="relative z-10">
            <span className="text-[9px] font-bold text-emerald-300 tracking-widest uppercase block mb-1">Clinic Insights</span>
            <h4 className="text-lg font-bold">Weekly Progress Report</h4>
            <p className="text-emerald-200/80 text-xs mt-1 leading-relaxed max-w-md">
              Overall client attendance is up by 18% this week. Keeping direct logs increases motivational persistence across active weight management and physiotherapy programmes.
            </p>
          </div>

          <div className="relative z-10 mt-6 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full border-4 border-emerald-500 border-t-white flex items-center justify-center font-extrabold text-sm font-mono shrink-0">
              72%
            </div>
            <div className="text-xs">
              <p className="font-bold">Goal Achieved</p>
              <p className="text-emerald-300/80">Retention Target: 85% this quarter</p>
            </div>
          </div>

          {/* Decorative gradients */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-900 rounded-full -mr-16 -mt-16 pointer-events-none opacity-60"></div>
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-emerald-800 rounded-full -mb-10 -mr-10 pointer-events-none opacity-40"></div>
        </div>

        {/* ACTIVE SERVICES */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between min-h-[220px]" id="dashboard-services-bento">
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-4">Focus Services Rates</h4>
            
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <li className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-800">Weight Management</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">3 Month Intensive</p>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 font-mono">
                  Popular
                </span>
              </li>

              <li className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-800">Pilates Reformer</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Pack of 12 sessions</p>
                </div>
                <span className="text-[10px] font-bold text-slate-600 bg-slate-200/50 px-2 py-0.5 rounded-full font-mono">
                  Core
                </span>
              </li>

              <li className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-800">Yoga & Mindfulness</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Rolling subscription</p>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 font-mono">
                  Mind
                </span>
              </li>

              <li className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-800">Personal Coach pack</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Hourly direct tracking</p>
                </div>
                <span className="text-[10px] font-bold text-slate-600 bg-slate-200/50 px-2 py-0.5 rounded-full font-mono">
                  Custom
                </span>
              </li>
            </ul>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium font-sans">Configured for general wellness programs</span>
            <button 
              onClick={() => onNavigate('reports')}
              className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 transition-colors uppercase font-mono cursor-pointer"
            >
              <span>View Report Analytics</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
