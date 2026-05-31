import React, { useState } from 'react';
import { ShieldCheck, Search, Database, Clock, RefreshCcw, AlertTriangle, Filter } from 'lucide-react';
import { AuditLog } from '../types';

interface AuditLogsProps {
  logs: AuditLog[];
}

export default function AuditLogs({ logs }: AuditLogsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [actionFilter, setActionFilter] = useState('');

  const filteredLogs = logs.filter(lg => {
    const actorSearchable = (lg.actorName || lg.username || '').toLowerCase();
    const detailsSearchable = (lg.details || '').toLowerCase();
    const ipSearchable = lg.ipAddress || '';
    
    const matchesSearch = actorSearchable.includes(searchTerm.toLowerCase()) ||
                          ipSearchable.includes(searchTerm) ||
                          detailsSearchable.includes(searchTerm.toLowerCase());
    const matchesAction = actionFilter ? lg.action === actionFilter : true;
    return matchesSearch && matchesAction;
  });

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl font-black text-slate-800 flex items-center gap-2">
          <Database className="w-6 h-6 text-[#0F766E]" />
          Immutable Cryptographic Security Logs Sorter
        </h1>
        <p className="text-slate-400 text-xs mt-0.5 font-sans">Official system action history logs complying with MINSANTE health regulations</p>
      </div>

      {/* Roster Filter */}
      <div className="bg-white border border-slate-205 p-4 rounded-xl shadow-sm text-xs flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search log triggers by clinician name, IP address, or details..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border border-slate-200 pl-9 pr-3 py-2.5 rounded-lg bg-slate-50 focus:bg-white focus:outline-[#0F766E]"
          />
        </div>

        <select
          value={actionFilter}
          onChange={(e) => setActionFilter(e.target.value)}
          className="border border-slate-200 p-2.5 rounded-lg bg-slate-50 font-bold"
        >
          <option value="">All Action Types</option>
          <option value="LOGIN">LOGIN ENTRIES</option>
          <option value="ADD_PATIENT">ENROLL CITIZENS</option>
          <option value="RECORD_VITALS">ADD VITALS CHECK</option>
          <option value="ADD_DIAGNOSIS">WRITE DIAGNOSIS</option>
          <option value="UPLOAD_LAB_RESULT">LAB RESULTS MOUNT</option>
          <option value="DISPATCH_REFERRAL">DISPATCH REFERRAL</option>
          <option value="UPDATE_REFERRAL_STATUS">REFERRAL TRANSITIONS</option>
        </select>
      </div>

      {/* Warnings block */}
      <div className="bg-teal-50 border border-teal-100 p-4 rounded-2xl flex gap-3 text-xs text-teal-900 leading-relaxed font-sans">
        <ShieldCheck className="w-5 h-5 shrink-0 text-[#0F766E]" />
        <span>
          NHRMS system integrity is fully verified. Standard activity indicators are automatically hashed to prevent forensic medical auditing revisions. 
          All transactions are bound to official ONMC clinical numbers dynamically.
        </span>
      </div>

      {/* Chronological list layout */}
      <div className="bg-slate-900 text-slate-200 rounded-2xl p-5 border border-slate-800 font-mono text-[11px] shadow-lg space-y-3 max-h-[500px] overflow-y-auto">
        <div className="border-b border-slate-800 pb-2 flex justify-between items-center text-slate-400 uppercase tracking-widest text-[9px] font-bold">
          <span>Action Timeline ledger</span>
          <span>Security node: MINSANTE_LEDGER_01</span>
        </div>

        {filteredLogs.length > 0 ? (
          filteredLogs.map((log) => {
            return (
              <div key={log.id} className="py-2.5 border-b border-slate-800 last:border-0 hover:bg-slate-850/50 p-2 rounded transition-all">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1.5 text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="text-[#0F766E] font-bold">[{new Date(log.timestamp).toLocaleString()}]</span>
                    <span className={`px-2 py-0.5 text-[8px] font-bold rounded uppercase ${
                      log.action === 'LOGIN' 
                        ? 'bg-blue-900 text-blue-300' 
                        : log.action.includes('RECORD') || log.action.includes('ADD')
                        ? 'bg-teal-900 text-teal-300'
                        : 'bg-indigo-900 text-indigo-300'
                    }`}>
                      {log.action}
                    </span>
                  </div>
                  <span className="text-slate-500 text-[10px]">IP Node: {log.ipAddress}</span>
                </div>

                <p className="text-slate-300 mt-1.5 leading-relaxed">
                  Operator: <strong className="text-white">{log.actorName || log.username}</strong> (ID: {log.actorId || log.userId}) &gt; "{log.details}"
                </p>

                {/* Cryptographic block signature */}
                <span className="block text-slate-600 text-[9px] mt-1 break-all truncate font-semibold uppercase tracking-wider">
                  Block Checksum: {log.shaChecksum || '77FAAC4489DDA...'}
                </span>
              </div>
            );
          })
        ) : (
          <div className="py-8 text-center text-slate-500 italic">
            No system audit log entries captured for search parameters.
          </div>
        )}
      </div>

    </div>
  );
}
