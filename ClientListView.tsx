import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Eye, 
  Edit3, 
  Trash2, 
  ChevronLeft, 
  ChevronRight, 
  AlertTriangle,
  User, 
  Activity,
  Calendar,
  Sparkles,
  PlusCircle,
  HelpCircle
} from 'lucide-react';
import { Client } from '../types';

interface ClientListViewProps {
  onEditClient: (client: Client) => void;
  onViewClient: (clientId: number) => void;
  onRegisterNew: () => void;
  refreshTrigger: number;
  triggerRefresh: () => void;
}

export default function ClientListView({ onEditClient, onViewClient, onRegisterNew, refreshTrigger, triggerRefresh }: ClientListViewProps) {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [generating, setGenerating] = useState(false);

  // Filtering State
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [programmeFilter, setProgrammeFilter] = useState('All');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Deletion state
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const fetchClients = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/clients');
      if (!res.ok) throw new Error('Failed to retrieve client registry');
      const data = await res.json();
      setClients(data);
      setError('');
    } catch (err: any) {
      setError(err.message || 'Connecting to backend database failed.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, [refreshTrigger]);

  const handleGenerateAutomatic = async () => {
    try {
      setGenerating(true);
      setError('');
      const res = await fetch('/api/clients/generate-automatic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      if (res.ok) {
        triggerRefresh();
      } else {
        setError('Failed to generate automatic client record');
      }
    } catch (err) {
      setError('Network failure connecting to the database.');
    } finally {
      setGenerating(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      setError('');
      const response = await fetch(`/api/clients/${id}`, { method: 'DELETE' });
      if (response.ok) {
        triggerRefresh(); // will cause fetchClients via trigger chain
        setDeletingId(null);
      } else {
        const errData = await response.json();
        setError(errData.error || 'Failed deleting client');
      }
    } catch (err) {
      setError('Error connecting to backend database.');
    }
  };

  // Determine if client renewal is within 7 days is active
  const isRenewalWarningActive = (dateStr: string) => {
    const today = new Date('2026-06-15');
    const renewal = new Date(dateStr);
    const diffTime = renewal.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= -2 && diffDays <= 7; // up to 7 days in future, or overdue
  };

  // 1. Filter Logic
  const filteredClients = clients.filter(client => {
    const matchesSearch = 
      client.client_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.wellness_goal.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.programme_type.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'All' || client.status === statusFilter;
    const matchesProgramme = programmeFilter === 'All' || client.programme_type === programmeFilter;

    return matchesSearch && matchesStatus && matchesProgramme;
  });

  // Unique list of programmes for filter dropdown
  const uniqueProgrammes = Array.from(new Set(clients.map(c => c.programme_type)));

  // 2. Pagination Logic
  const totalItems = filteredClients.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const currentClients = filteredClients.slice(startIndex, startIndex + itemsPerPage);

  // Reset page relative to search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter, programmeFilter]);

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-12">
        <div className="w-10 h-10 border-3 border-emerald-500/20 border-t-emerald-600 rounded-full animate-spin mb-4" />
        <p className="text-sm text-slate-500 font-medium">Synchronizing client records, please wait...</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 max-w-7xl mx-auto w-full" id="client-list-panel">
      
      {/* Title & Stats */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-emerald-600 tracking-wider uppercase flex items-center gap-1.5 mb-1">
            <Sparkles className="w-3.5 h-3.5" /> 
            HYU Wellness Registry
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Client Database Directory</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage personal detail logs, progress achievements, and active statuses across all enrolled accounts.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start md:self-center shrink-0">
          <button
            onClick={handleGenerateAutomatic}
            disabled={generating}
            className="px-4 py-2.5 bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 text-emerald-700 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs active:translate-y-px transition-all cursor-pointer disabled:opacity-50"
            title="Automatically generate a fully-populated randomized wellness client profile in the directory"
            id="btn-auto-generate"
          >
            {generating ? (
              <div className="w-4 h-4 border-2 border-emerald-700/30 border-t-emerald-700 rounded-full animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4 text-emerald-600 animate-pulse" />
            )}
            <span>⚡ Auto-Generate Client</span>
          </button>

          <button
            onClick={onRegisterNew}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/10 active:translate-y-px transition-all cursor-pointer"
            id="btn-add-client"
          >
            <PlusCircle className="w-4.5 h-4.5" />
            <span>Add Client Record</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-xs text-red-700 font-semibold shadow-sm">
          ⚠️ Connection Failure: {error}
        </div>
      )}

      {/* Filter and Search Box Control Panel */}
      <div className="bg-white border border-slate-100 shadow-xs rounded-2xl p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Keyword Search (6 Cols) */}
        <div className="md:col-span-5 relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, email, status, goals..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 outline-none rounded-lg text-sm text-slate-900 placeholder-slate-400 font-medium focus:border-emerald-600 focus:bg-white transition-all"
            id="search-client-input"
          />
          <Search className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>

        {/* Programme Type Selector (4 Cols) */}
        <div className="md:col-span-4 flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={programmeFilter}
            onChange={(e) => setProgrammeFilter(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 outline-none rounded-lg text-xs font-bold text-slate-700 focus:border-emerald-600 focus:bg-white transition-all"
            id="filter-client-programme"
          >
            <option value="All">All Programme Types</option>
            {uniqueProgrammes.map(prog => (
              <option key={prog} value={prog}>{prog}</option>
            ))}
          </select>
        </div>

        {/* Status Selector (3 Cols) */}
        <div className="md:col-span-3 flex items-center gap-1">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 outline-none rounded-lg text-xs font-bold text-slate-700 focus:border-emerald-600 focus:bg-white transition-all"
            id="filter-client-status"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active Enrolments</option>
            <option value="Completed">Completed Objectives</option>
            <option value="Pending">Pending Inductions</option>
          </select>
        </div>
      </div>

      {/* Main Database Table Container */}
      <div className="bg-white border border-slate-100 shadow-sm shadow-slate-100 rounded-2xl overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse" id="clients-table">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 select-none">
                <th className="py-3 px-5">Client Profile</th>
                <th className="py-3 px-5">Wellness Goal / Programme</th>
                <th className="py-3 px-4 text-center">Sessions</th>
                <th className="py-3 px-4">Milestone Indicator</th>
                <th className="py-3 px-4">Renewal Alerts</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {currentClients.length > 0 ? (
                currentClients.map((client) => {
                  const isExpiring = isRenewalWarningActive(client.renewal_date) && client.status === 'Active';
                  return (
                    <tr key={client.id} className="hover:bg-slate-50/50 transition-colors group">
                      
                      {/* Column 1: Profile card info */}
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 hover:bg-emerald-100 transition-colors flex items-center justify-center text-emerald-700 text-xs font-mono font-bold shrink-0">
                            {client.client_name.charAt(0)}
                          </div>
                          <div className="leading-tight">
                            <span 
                              onClick={() => onViewClient(client.id)}
                              className="font-bold text-slate-900 group-hover:text-emerald-700 transition-colors block cursor-pointer"
                            >
                              {client.client_name}
                            </span>
                            <span className="text-[11px] text-slate-400 font-semibold font-mono block">
                              #CRAW-{String(client.id).padStart(4, '0')}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Column 2: Progress Objective */}
                      <td className="py-4 px-5">
                        <div className="max-w-[180px] leading-snug">
                          <span className="text-xs font-bold text-slate-800 line-clamp-1">
                            {client.programme_type}
                          </span>
                          <span className="text-[10px] text-slate-500 font-medium block mt-0.5 line-clamp-1" title={client.wellness_goal}>
                            Goal: {client.wellness_goal}
                          </span>
                        </div>
                      </td>

                      {/* Column 3: Attendance count */}
                      <td className="py-4 px-4 text-center">
                        <div className="inline-flex flex-col items-center">
                          <span className="font-mono text-xs font-extrabold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-100">
                            {client.session_attendance}
                          </span>
                        </div>
                      </td>

                      {/* Column 4: Milestone updates */}
                      <td className="py-4 px-4">
                        <div className="max-w-[150px]">
                          <p className="text-[11px] text-slate-600 font-medium italic line-clamp-2" title={client.progress_milestone}>
                            {client.progress_milestone || "None documented."}
                          </p>
                        </div>
                      </td>

                      {/* Column 5: Renewal deadlines */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <div className="leading-none">
                            <span className={`text-xs font-bold block ${isExpiring ? 'text-amber-600 font-extrabold' : 'text-slate-800'}`}>
                              {client.renewal_date}
                            </span>
                            {isExpiring && (
                              <span className="inline-flex items-center gap-0.5 text-[9px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.2 rounded mt-0.5">
                                <AlertTriangle className="w-2.5 h-2.5 animate-pulse" />
                                <span>Alert Active</span>
                              </span>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Column 6: Status badge */}
                      <td className="py-4 px-4 text-center">
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold font-mono border ${
                          client.status === 'Active' 
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                            : client.status === 'Completed'
                              ? 'bg-blue-50 text-blue-700 border-blue-100'
                              : 'bg-amber-50 text-amber-700 border-amber-100'
                        }`}>
                          {client.status}
                        </span>
                      </td>

                      {/* Column 7: Multi action buttons */}
                      <td className="py-4 px-5 text-right">
                        {deletingId === client.id ? (
                          <div className="inline-flex items-center gap-1 animate-slide-up bg-red-50 p-1 rounded-lg border border-red-100">
                            <span className="text-[10px] font-extrabold text-red-700 px-1">Confirm?</span>
                            <button
                              onClick={() => handleDelete(client.id)}
                              className="px-2 py-0.5 bg-red-600 text-white rounded text-[10px] font-bold hover:bg-red-700 cursor-pointer"
                            >
                              Yes
                            </button>
                            <button
                              onClick={() => setDeletingId(null)}
                              className="px-2 py-0.5 bg-white text-slate-600 border border-slate-200 rounded text-[10px] font-bold hover:bg-slate-100 cursor-pointer"
                            >
                              No
                            </button>
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-1.5">
                            {/* View Action */}
                            <button
                              onClick={() => onViewClient(client.id)}
                              className="p-1.5 text-slate-500 hover:text-emerald-700 hover:bg-slate-100 rounded-lg transition-all cursor-pointer"
                              title="Inspect wellness profile"
                              id={`btn-view-${client.id}`}
                            >
                              <Eye className="w-4 h-4" />
                            </button>

                            {/* Edit Action */}
                            <button
                              onClick={() => onEditClient(client)}
                              className="p-1.5 text-slate-500 hover:text-emerald-700 hover:bg-slate-100 rounded-lg transition-all cursor-pointer"
                              title="Modify details"
                              id={`btn-edit-${client.id}`}
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>

                            {/* Delete Action */}
                            <button
                              onClick={() => setDeletingId(client.id)}
                              className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all cursor-pointer"
                              title="Delete permanently"
                              id={`btn-delete-${client.id}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </td>

                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-slate-400 text-xs">
                    No results found matching search terms or status criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Database pagination footer */}
        <div className="p-4 bg-slate-50/55 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs select-none">
          <p className="text-slate-500 font-semibold">
            Displaying <span className="text-slate-900 font-extrabold">{totalItems > 0 ? startIndex + 1 : 0}</span> to{' '}
            <span className="text-slate-900 font-extrabold">{endIndex}</span> of{' '}
            <span className="text-slate-900 font-extrabold">{totalItems}</span> matching wellness entries
          </p>

          <div className="inline-flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="p-1.5 bg-white border border-slate-200 text-slate-600 rounded-md hover:bg-slate-50 disabled:opacity-40 select-none transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-semibold text-slate-700">
              Page <span className="text-slate-900 font-extrabold">{currentPage}</span> of{' '}
              <span className="text-slate-900 font-extrabold">{totalPages}</span>
            </span>
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 bg-white border border-slate-200 text-slate-600 rounded-md hover:bg-slate-50 disabled:opacity-40 select-none transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
