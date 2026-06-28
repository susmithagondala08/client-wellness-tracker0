import React, { useState } from 'react';
import { 
  X, 
  User, 
  Mail, 
  Phone, 
  Award, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  Sparkles,
  Edit3,
  Trash2,
  Bookmark,
  Activity,
  Compass
} from 'lucide-react';
import { Client } from '../types';

interface ClientDetailModalProps {
  client: Client;
  onClose: () => void;
  onEditTrigger: (client: Client) => void;
  onDeleteTrigger: (id: number) => void;
}

export default function ClientDetailModal({ client, onClose, onEditTrigger, onDeleteTrigger }: ClientDetailModalProps) {
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  // Calculate days remaining helper
  const getDaysRemainingMessage = (dateStr: string) => {
    const today = new Date('2026-06-15');
    const renewal = new Date(dateStr);
    const diffTime = renewal.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return { text: 'Renewal is due today!', color: 'text-amber-700 bg-amber-50 border-amber-200' };
    if (diffDays < 0) return { text: `Renewal is overdue by ${Math.abs(diffDays)} days`, color: 'text-red-700 bg-red-50 border-red-200' };
    if (diffDays <= 7) return { text: `Renewal in ${diffDays} days (Alert Active)`, color: 'text-amber-600 bg-amber-50/50 border-amber-200' };
    return { text: `Renewal in ${diffDays} days`, color: 'text-slate-600 bg-slate-50 border-slate-200' };
  };

  const renewalAlert = getDaysRemainingMessage(client.renewal_date);

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 select-none" id="client-detail-overlay">
      <div 
        className="bg-white w-full max-w-2xl rounded-2xl border border-slate-100 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-5 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-slate-900">
              <User className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest block">Client Profile Document</span>
              <h2 className="text-lg font-bold tracking-tight text-white">{client.client_name}</h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer"
            title="Dismiss view"
            id="modal-close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
          
          {/* Header Info Banner */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Status & ID Card */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Unique Database ID</span>
                <span className="font-mono text-sm font-extrabold text-slate-900">
                  #CRAW-{String(client.id).padStart(4, '0')}
                </span>
              </div>
              <div className="space-y-1 text-right">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Active Status</span>
                <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold font-mono border ${
                  client.status === 'Active' 
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                    : client.status === 'Completed'
                      ? 'bg-blue-50 text-blue-700 border-blue-100'
                      : 'bg-amber-50 text-amber-700 border-amber-100'
                }`}>
                  {client.status}
                </span>
              </div>
            </div>

            {/* Attendance Score Card */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Sessions Registered</span>
                <span className="font-mono text-lg font-extrabold text-emerald-600 block leading-tight">
                  {client.session_attendance}
                </span>
              </div>
              <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                <Activity className="w-4.5 h-4.5" />
              </div>
            </div>
          </div>

          {/* Renewal Danger alert notification block within detail view */}
          <div className={`p-4 rounded-xl border flex items-start gap-3.5 ${renewalAlert.color} animate-pulse`}>
            <Clock className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold">Automatic Renewal alert</p>
              <p className="text-[11px] mt-0.5 font-medium leading-relaxed">
                {renewalAlert.text}. The target renewal baseline is logged for{' '}
                <span className="font-bold underline">{client.renewal_date}</span>.
              </p>
            </div>
          </div>

          {/* Detailed Specifications */}
          <div className="space-y-4">
            
            <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-2">
              Primary Directory Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Email Address */}
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] text-slate-400 font-bold block uppercase tracking-wider">Email Address</span>
                  <a href={`mailto:${client.email}`} className="text-xs font-semibold text-slate-800 hover:text-emerald-600 transition-all underline">
                    {client.email}
                  </a>
                </div>
              </div>

              {/* Telephone */}
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] text-slate-400 font-bold block uppercase tracking-wider">Phone Directory</span>
                  <a href={`tel:${client.phone}`} className="text-xs font-semibold text-slate-800 hover:text-emerald-600 transition-all">
                    {client.phone}
                  </a>
                </div>
              </div>

              {/* Programme Type */}
              <div className="flex items-start gap-3 col-span-1 md:col-span-2">
                <Bookmark className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] text-slate-400 font-bold block uppercase tracking-wider">Programme Assignment</span>
                  <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md">
                    {client.programme_type}
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Wellness Focus */}
          <div className="space-y-4 pt-1">
            <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-2">
              Active Focus & Milestones
            </h3>

            <div className="space-y-3">
              {/* Goal */}
              <div className="bg-slate-50/50 p-4 border border-slate-100 rounded-xl">
                <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider flex items-center gap-1.5 mb-1">
                  <Award className="w-3.5 h-3.5 text-slate-500" /> Target Wellness Goal
                </span>
                <p className="text-xs text-slate-700 font-medium leading-relaxed">
                  {client.wellness_goal || "General wellness and health fitness improvement."}
                </p>
              </div>

              {/* Progress Milestones */}
              <div className="bg-slate-50/50 p-4 border border-slate-100 rounded-xl">
                <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider flex items-center gap-1.5 mb-1">
                  <Compass className="w-3.5 h-3.5 text-slate-500" /> Milestone progress record
                </span>
                <p className="text-xs text-slate-700 font-semibold leading-relaxed font-sans">
                  {client.progress_milestone || "Awaiting secondary assessment indicators."}
                </p>
              </div>
            </div>
          </div>

          {/* Timelines and Duration */}
          <div className="space-y-4 pt-1">
            <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-2">
              Timeline Benchmarks
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              
              <div className="bg-slate-50/50 p-3 rounded-lg border border-slate-100">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Registration date</span>
                <span className="font-mono text-xs font-semibold text-slate-800">{client.start_date}</span>
              </div>

              <div className="bg-slate-50/50 p-3 rounded-lg border border-slate-100">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Duration expiration</span>
                <span className="font-mono text-xs font-semibold text-slate-800">{client.end_date}</span>
              </div>

              <div className="bg-slate-50/50 p-3 rounded-lg border border-slate-100">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Renewal Deadline</span>
                <span className="font-mono text-xs font-bold text-amber-700">{client.renewal_date}</span>
              </div>

            </div>
          </div>

        </div>

        {/* Modal Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          {showConfirmDelete ? (
            <div className="flex items-center gap-2.5 w-full justify-between bg-red-50 p-2 border border-red-100 rounded-lg animate-slide-up">
              <span className="text-[10px] font-bold text-red-700 uppercase tracking-wide">Are you sure? This action is irreversible.</span>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => onDeleteTrigger(client.id)}
                  className="px-2.5 py-1.5 bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold rounded-md cursor-pointer transition-colors shadow-xs"
                >
                  Yes, Delete
                </button>
                <button
                  onClick={() => setShowConfirmDelete(false)}
                  className="px-2.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 text-[10px] font-bold rounded-md cursor-pointer transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <button
                onClick={() => {
                  setShowConfirmDelete(true);
                }}
                className="px-3.5 py-2 hover:bg-red-50 hover:text-red-600 font-bold rounded-lg text-xs text-slate-500 hover:border-red-200 border border-slate-200 transition-all flex items-center gap-1.5 cursor-pointer"
                id="modal-delete"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Permanently</span>
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={onClose}
                  className="px-4 py-2 hover:bg-slate-100 rounded-lg text-xs font-bold text-slate-600 border border-slate-200 bg-white transition-all cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    onEditTrigger(client);
                  }}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-all flex items-center gap-1.5 shadow-md shadow-emerald-600/10 active:translate-y-px cursor-pointer"
                  id="modal-edit"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Modify Client File</span>
                </button>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
