import React, { useEffect, useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { 
  BarChart2, 
  PieChart as PieIcon, 
  Award, 
  TrendingUp, 
  Users, 
  Activity, 
  CheckCircle, 
  RefreshCw,
  Sparkles,
  Info
} from 'lucide-react';
import { ReportData, DashboardStats } from '../types';

export default function ReportsView() {
  const [data, setData] = useState<ReportData | null>(null);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchReportsData = async () => {
    try {
      setLoading(true);
      const [resReports, resStats] = await Promise.all([
        fetch('/api/reports'),
        fetch('/api/dashboard')
      ]);

      if (!resReports.ok || !resStats.ok) {
        throw new Error('Failed to load analytical reports');
      }

      const reportsData = await resReports.json();
      const statsData = await resStats.json();

      setData(reportsData);
      setStats(statsData);
      setError('');
    } catch (err: any) {
      setError(err.message || 'database connection offline.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReportsData();
  }, []);

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-12">
        <div className="w-10 h-10 border-3 border-emerald-500/20 border-t-emerald-600 rounded-full animate-spin mb-4" />
        <p className="text-sm text-slate-500 font-semibold">Running database query and generating charts...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-8 text-center bg-red-50/55 border border-red-100 rounded-2xl max-w-xl mx-auto mt-12 shadow-sm">
        <p className="text-xs font-bold text-red-700">⚠️ Analytical Load Error: {error}</p>
        <button 
          onClick={fetchReportsData}
          className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold font-sans"
        >
          Retry Connection
        </button>
      </div>
    );
  }

  // Pre-selected colors matching our organic wellness branding
  const COLOR_PALETTE = ['#059669', '#0284c7', '#0f172a', '#ca8a04', '#7c3aed', '#ec4899', '#f97316'];
  const STATUS_COLORS: Record<string, string> = {
    'Active': '#059669',
    'Completed': '#0284c7',
    'Pending': '#eab308'
  };

  // Prepare status data for charting
  const statusChartData = data.statusDistribution.map(item => ({
    ...item,
    fill: STATUS_COLORS[item.name] || '#64748b'
  }));

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 max-w-7xl mx-auto w-full animate-fade-in" id="reports-view-panel">
      {/* Upper Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-emerald-600 tracking-wider uppercase flex items-center gap-1.5 mb-1">
            <Sparkles className="w-3.5 h-3.5" /> 
            HYU WELLNESS ANALYTICS
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Reports & Business Insights</h1>
          <p className="text-sm text-slate-500 mt-1">
            Real-time analytics and charts displaying client progress, distribution profiles, and total hours completed.
          </p>
        </div>

        <button
          onClick={fetchReportsData}
          className="px-3.5 py-2 text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:border-slate-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm active:scale-95 cursor-pointer self-start md:self-center"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Sync Analytics</span>
        </button>
      </div>

      {/* Visual Analytics Counter Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Total portfolio count */}
        <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Total Wellness Portfolio</span>
              <span className="text-xl font-extrabold text-slate-900 font-mono leading-tight">{stats?.totalClients ?? 0} Clients</span>
            </div>
          </div>
        </div>

        {/* Active programmes count */}
        <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Active Programme Load</span>
              <span className="text-xl font-extrabold text-slate-900 font-mono leading-tight">{stats?.activeProgrammes ?? 0} Enrolled</span>
            </div>
          </div>
        </div>

        {/* Completed count */}
        <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Goals Achieved</span>
              <span className="text-xl font-extrabold text-slate-900 font-mono leading-tight">{stats?.completedProgrammes ?? 0} Reconciled</span>
            </div>
          </div>
        </div>

        {/* Impending renewal count */}
        <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-xs">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold ${stats && stats.upcomingRenewals > 0 ? 'bg-amber-50 text-amber-600' : 'bg-slate-50 text-slate-500'}`}>
              <Info className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Renewal Warnings</span>
              <span className="text-xl font-extrabold text-slate-900 font-mono leading-tight">{stats?.upcomingRenewals ?? 0} Alerts</span>
            </div>
          </div>
        </div>

      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Chart 1: Programme Distribution (Pie chart) */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 flex flex-col h-[380px]">
          <div className="flex items-center gap-2 mb-5">
            <PieIcon className="w-4.5 h-4.5 text-emerald-600" />
            <div>
              <h2 className="text-sm font-bold text-slate-950">Programme Distribution</h2>
              <p className="text-[11px] text-slate-500">Breakdown of clients across all available active session packages</p>
            </div>
          </div>

          <div className="flex-1 min-h-0 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.programmeDistribution}
                  cx="50%"
                  cy="45%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {data.programmeDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLOR_PALETTE[index % COLOR_PALETTE.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ background: '#0f172a', border: 'none', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ fontSize: '11px', fontWeight: 'bold' }}
                />
                <Legend 
                  verticalAlign="bottom" 
                  align="center"
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: '10px', height: '40px', overflowY: 'auto' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Client Status (Bar chart) */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 flex flex-col h-[380px]">
          <div className="flex items-center gap-2 mb-5">
            <TrendingUp className="w-4.5 h-4.5 text-emerald-600" />
            <div>
              <h2 className="text-sm font-bold text-slate-950">Programme Status Summary</h2>
              <p className="text-[11px] text-slate-500">Aggregated quantities showing client journey progression</p>
            </div>
          </div>

          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={statusChartData}
                margin={{ top: 20, right: 10, left: -20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 10, fontWeight: 'bold' }} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 10, fontWeight: 'bold' }} allowDecimals={false} />
                <Tooltip 
                  cursor={{ fill: 'rgba(241,245,249,0.5)' }}
                  contentStyle={{ background: '#0f172a', border: 'none', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ fontSize: '11px', fontWeight: 'bold' }}
                />
                <Bar dataKey="value" name="Clients Count" radius={[4, 4, 0, 0]}>
                  {statusChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Top Attendance Honors Row */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 flex flex-col h-[350px]">
        <div className="flex items-center gap-2 mb-5">
          <Award className="w-4.5 h-4.5 text-emerald-600" />
          <div>
            <h2 className="text-sm font-bold text-slate-950">Client Attendance Statistics</h2>
            <p className="text-[11px] text-slate-500">Attendance analysis highlighting top participating wellness schedules</p>
          </div>
        </div>

        <div className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data.attendanceStatistics}
              margin={{ top: 10, right: 10, left: -25, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis 
                dataKey="name" 
                stroke="#64748b" 
                tick={{ fontSize: 9, fontWeight: 'bold' }} 
                interval={0}
                angle={-15}
                textAnchor="end"
              />
              <YAxis stroke="#64748b" tick={{ fontSize: 10, fontWeight: 'bold' }} />
              <Tooltip 
                cursor={{ fill: 'rgba(224,242,254,0.3)' }}
                contentStyle={{ background: '#0f172a', border: 'none', borderRadius: '8px', color: '#fff' }}
                itemStyle={{ fontSize: '11px', fontWeight: 'bold' }}
              />
              <Legend verticalAlign="top" height={30} wrapperStyle={{ fontSize: '10px' }} />
              <Bar dataKey="attendance" name="Session Attendance (Completed)" fill="#059669" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
