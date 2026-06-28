import React, { useState } from 'react';
import { 
  Database, 
  Key, 
  FileText, 
  Calendar, 
  Activity, 
  Code, 
  Copy, 
  Check, 
  GitFork, 
  Layers, 
  Table2, 
  Cpu, 
  ExternalLink 
} from 'lucide-react';

export default function ErDiagramView() {
  const [activeSubTab, setActiveSubTab] = useState<'visual' | 'sql' | 'types'>('visual');
  const [copied, setCopied] = useState(false);

  const columns = [
    { name: 'id', type: 'INTEGER', isPk: true, isNullable: false, desc: 'Auto-incrementing unique identifier of the client.', def: 'NULL (Primary Key)' },
    { name: 'client_name', type: 'TEXT', isPk: false, isNullable: false, desc: 'Full legal name of the registered client.', def: 'N/A' },
    { name: 'email', type: 'TEXT', isPk: false, isNullable: false, desc: 'Contact electronic communication address (unique domain verification).', def: 'N/A' },
    { name: 'phone', type: 'TEXT', isPk: false, isNullable: false, desc: 'Verified voice/SMS mobile phone contact string.', def: 'N/A' },
    { name: 'wellness_goal', type: 'TEXT', isPk: false, isNullable: false, desc: 'Custom diagnostic summary detailing health indices/targets.', def: 'N/A' },
    { name: 'programme_type', type: 'TEXT', isPk: false, isNullable: false, desc: 'Categorized service track assigned (e.g. Weight Management, Pilates).', def: 'N/A' },
    { name: 'session_attendance', type: 'INTEGER', isPk: false, isNullable: true, desc: 'Accumulated check-ins count logs or training hours.', def: '0' },
    { name: 'progress_milestone', type: 'TEXT', isPk: false, isNullable: false, desc: 'Latest physical performance gains or baseline review markers.', def: 'N/A' },
    { name: 'start_date', type: 'TEXT', isPk: false, isNullable: false, desc: 'Physical activation schedule start date (YYYY-MM-DD).', def: 'N/A' },
    { name: 'end_date', type: 'TEXT', isPk: false, isNullable: false, desc: 'Target program expiration schedule date (YYYY-MM-DD).', def: 'N/A' },
    { name: 'renewal_date', type: 'TEXT', isPk: false, isNullable: false, desc: 'Next service agreement audit and contract re-signing date.', def: 'N/A' },
    { name: 'status', type: 'TEXT', isPk: false, isNullable: false, desc: 'Roster status category (Active, Completed, Pending).', def: 'N/A' },
    { name: 'created_at', type: 'TEXT', isPk: false, isNullable: true, desc: 'Database audit registration timestamp.', def: 'CURRENT_TIMESTAMP' },
  ];

  const sqlSchema = `-- SQLite Table DDL Schema Code
CREATE TABLE IF NOT EXISTS clients (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  client_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  wellness_goal TEXT NOT NULL,
  programme_type TEXT NOT NULL,
  session_attendance INTEGER DEFAULT 0,
  progress_milestone TEXT NOT NULL,
  start_date TEXT NOT NULL,
  end_date TEXT NOT NULL,
  renewal_date TEXT NOT NULL,
  status TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);`;

  const tsTypes = `// TypeScript Interface Schema Mapping
export interface Client {
  id: number;
  client_name: string;
  email: string;
  phone: string;
  wellness_goal: string;
  programme_type: string;
  session_attendance: number;
  progress_milestone: string;
  start_date: string;
  end_date: string;
  renewal_date: string;
  status: 'Active' | 'Pending' | 'Completed';
  created_at?: string;
}`;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto px-6 py-8 space-y-6 max-w-7xl mx-auto w-full select-none" id="er-diagram-panel">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Database ER Diagram</h2>
          <p className="text-slate-500 text-xs mt-1">
            Visual relational entity mapping, schema definitions, and table details for the SQLite database.
          </p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button 
            onClick={() => setActiveSubTab('visual')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeSubTab === 'visual' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Visual Model
          </button>
          <button 
            onClick={() => setActiveSubTab('sql')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeSubTab === 'sql' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            SQL DDL
          </button>
          <button 
            onClick={() => setActiveSubTab('types')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeSubTab === 'types' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            TS Interfaces
          </button>
        </div>
      </header>

      {/* Main Grid View */}
      {activeSubTab === 'visual' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Visual Entity Mapping Canvas (Cols 1-7) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Interactive Model Node */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md">
              <div className="bg-slate-900 px-5 py-4 flex items-center justify-between border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <Table2 className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-white font-mono">clients</h3>
                    <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Physical SQLite Table</p>
                  </div>
                </div>
                <span className="text-[9px] bg-emerald-950 text-emerald-400 border border-emerald-900 px-2 py-0.5 rounded-md font-mono font-bold">13 Columns</span>
              </div>

              <div className="divide-y divide-slate-100 max-h-[500px] overflow-y-auto custom-scrollbar">
                {columns.map((col) => (
                  <div key={col.name} className="px-5 py-3 hover:bg-slate-50 transition-all flex items-center justify-between group">
                    <div className="flex items-center gap-3.5">
                      {col.isPk ? (
                        <Key className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      ) : (
                        <div className="w-3.5 h-3.5 text-slate-300 flex items-center justify-center shrink-0 text-[10px] font-bold font-mono">#</div>
                      )}
                      <div>
                        <span className="text-xs font-bold text-slate-800 font-mono group-hover:text-emerald-600 transition-colors">{col.name}</span>
                        {!col.isNullable && <span className="text-[10px] text-red-500 ml-1" title="Required (NOT NULL)">*</span>}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 font-mono">
                      <span className="text-[10px] font-bold text-slate-400">{col.type}</span>
                      {col.isPk && (
                        <span className="text-[9px] bg-amber-50 text-amber-700 border border-amber-200 px-1.5 py-0.2 rounded font-bold">PK</span>
                      )}
                      {!col.isNullable && !col.isPk && (
                        <span className="text-[9px] bg-slate-100 text-slate-500 border border-slate-200 px-1.5 py-0.2 rounded font-semibold">NOT NULL</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture Card */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 relative overflow-hidden shadow-lg border border-slate-800">
              <div className="relative z-10 space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500 text-slate-950 flex items-center justify-center shrink-0">
                    <Cpu className="w-3.5 h-3.5" />
                  </div>
                  <h4 className="font-extrabold text-sm">System Storage Engine</h4>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  This application utilizes an embedded **SQLite Database engine** (`database.sqlite` file in root) initialized using native C-bindings over **`better-sqlite3`**. High performance transaction concurrency is sustained using the **Write-Ahead Logging (WAL)** mode.
                </p>
                <div className="pt-2 flex items-center gap-4 text-[11px] text-slate-400 font-semibold font-mono">
                  <span className="flex items-center gap-1"><Layers className="w-3 h-3 text-emerald-500" /> WAL Mode: ON</span>
                  <span className="flex items-center gap-1"><GitFork className="w-3 h-3 text-indigo-400" /> Relations: Single Client-Model</span>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none -mr-12 -mt-12"></div>
            </div>

          </div>

          {/* Interactive Documentation (Cols 8-12) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Field Details Inspector Tab */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                <Database className="w-4 h-4 text-emerald-600" />
                <h4 className="font-extrabold text-sm text-slate-900">Schema Specifications</h4>
              </div>
              
              <div className="space-y-4">
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-2">
                  <p className="font-bold text-slate-700">Client Program Roster Model</p>
                  <p className="text-slate-500 leading-relaxed text-[11px]">
                    The core business entity maps client demographics together with enrollment periods, status flags, and physical accomplishments.
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <h5 className="font-bold text-slate-400 uppercase tracking-widest text-[10px] font-mono">Field Categorizations</h5>
                  <div className="space-y-2.5">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-bold text-slate-800">Keys & Indexes</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Primary Key indices and auto-increment properties.</p>
                      </div>
                      <span className="text-[10px] bg-amber-50 text-amber-700 font-bold px-2 py-0.5 rounded-lg border border-amber-200">1 Field</span>
                    </div>
                    <div className="flex justify-between items-start border-t border-slate-100 pt-2.5">
                      <div>
                        <p className="font-bold text-slate-800">Required Parameters</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Fields containing non-null parameters to ensure integrity.</p>
                      </div>
                      <span className="text-[10px] bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded-lg border border-slate-200">11 Fields</span>
                    </div>
                    <div className="flex justify-between items-start border-t border-slate-100 pt-2.5">
                      <div>
                        <p className="font-bold text-slate-800">Dynamic/Default Tracks</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Parameters initialized by sqlite triggers or default state tracks.</p>
                      </div>
                      <span className="text-[10px] bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded-lg border border-indigo-200">2 Fields</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Concept Enum Mapping Card */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                <GitFork className="w-4 h-4 text-emerald-600" />
                <h4 className="font-extrabold text-sm text-slate-900">Allowed Lookup Options</h4>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <h5 className="font-semibold text-slate-400 uppercase tracking-widest text-[9px] font-mono">Programme Types (programme_type)</h5>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {['Weight Management', 'Pilates Reformer', 'Yoga & Meditation', 'Personal Training', 'HIIT & Conditioning', 'Physiotherapy Active Care', 'Nutrition Coaching'].map((prog) => (
                      <span key={prog} className="text-[10px] bg-slate-50 border border-slate-200 text-slate-600 px-2 py-1 rounded-lg font-medium">{prog}</span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <h5 className="font-semibold text-slate-400 uppercase tracking-widest text-[9px] font-mono">Roster Status Categories (status)</h5>
                  <div className="flex gap-2 mt-2">
                    <span className="text-[10px] bg-emerald-100 text-emerald-700 font-bold px-2.5 py-0.5 rounded-full border border-emerald-200 uppercase">Active</span>
                    <span className="text-[10px] bg-amber-100 text-amber-700 font-bold px-2.5 py-0.5 rounded-full border border-amber-200 uppercase">Pending</span>
                    <span className="text-[10px] bg-blue-100 text-blue-700 font-bold px-2.5 py-0.5 rounded-full border border-blue-200 uppercase">Completed</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* SQL Script View */}
      {activeSubTab === 'sql' && (
        <div className="bg-slate-950 rounded-2xl border border-slate-800 shadow-xl overflow-hidden relative">
          <div className="bg-slate-900 px-5 py-3 border-b border-slate-800 flex items-center justify-between z-10 relative">
            <div className="flex items-center gap-2">
              <Code className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-mono text-slate-300 font-semibold">schema.sql</span>
            </div>
            <button 
              onClick={() => handleCopy(sqlSchema)}
              className="flex items-center gap-1 text-[11px] font-bold text-slate-400 hover:text-white font-mono bg-slate-850 px-2.5 py-1.5 rounded-lg hover:bg-slate-800 transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy SQL Code</span>
                </>
              )}
            </button>
          </div>
          <pre className="p-6 overflow-x-auto text-[11.5px] font-mono text-slate-300 leading-relaxed custom-scrollbar">
            <code>{sqlSchema}</code>
          </pre>
        </div>
      )}

      {/* TypeScript types code view */}
      {activeSubTab === 'types' && (
        <div className="bg-slate-950 rounded-2xl border border-slate-800 shadow-xl overflow-hidden relative">
          <div className="bg-slate-900 px-5 py-3 border-b border-slate-800 flex items-center justify-between z-10 relative">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-mono text-slate-300 font-semibold">src/types.ts</span>
            </div>
            <button 
              onClick={() => handleCopy(tsTypes)}
              className="flex items-center gap-1 text-[11px] font-bold text-slate-400 hover:text-white font-mono bg-slate-850 px-2.5 py-1.5 rounded-lg hover:bg-slate-800 transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Types Script</span>
                </>
              )}
            </button>
          </div>
          <pre className="p-6 overflow-x-auto text-[11.5px] font-mono text-slate-300 leading-relaxed custom-scrollbar">
            <code>{tsTypes}</code>
          </pre>
        </div>
      )}

    </div>
  );
}
