'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Download, 
  ExternalLink, 
  ShieldCheck, 
  ShieldAlert, 
  Calendar, 
  FileText,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  CheckCircle2,
  XCircle,
  Hash,
  Database,
  Trash2,
  PlusCircle,
  Sparkles
} from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { useToast } from '@/lib/ToastContext';
import Link from 'next/link';

// Initial baseline verified sample records
const INITIAL_COMMITTED_LOGS = [
  { id: 'CERT-8829', name: 'Stanford CS Neural Specialization', date: '5/12/2024, 02:32 PM', status: 'genuine', confidence: 98, user: 'Dev' },
  { id: 'CERT-3310', name: 'MIT Artificial Intelligence Spec', date: '5/11/2024, 10:15 AM', status: 'forgery', confidence: 42, user: 'Dev' },
  { id: 'CERT-2291', name: 'Harvard Advanced Data Science Certificate', date: '5/10/2024, 04:45 PM', status: 'genuine', confidence: 95, user: 'Dev' },
  { id: 'CERT-1044', name: 'Google Cloud Solutions Architect Seal', date: '5/09/2024, 11:20 AM', status: 'genuine', confidence: 99, user: 'Dev' },
  { id: 'CERT-7732', name: 'Ethereum Smart Contract Foundation', date: '5/08/2024, 09:30 AM', status: 'forgery', confidence: 58, user: 'Dev' }
];

export default function History() {
  const { user } = useAuth();
  const { toast } = useToast();

  const [historyList, setHistoryList] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'genuine' | 'forgery'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [skeletonLoading, setSkeletonLoading] = useState(true);
  const itemsPerPage = 5;

  const activeUserId = user?.id || 'guest';
  const historyKey = `certiguard_history_${activeUserId}`;

  // Synchronize history records on account mount
  useEffect(() => {
    const startLoadTimer = setTimeout(() => {
      setSkeletonLoading(true);
    }, 0);

    const timer = setTimeout(() => {
      try {
        const stored = localStorage.getItem(historyKey);
        if (stored) {
          setHistoryList(JSON.parse(stored));
        } else {
          // Initialize with standard sample logs
          localStorage.setItem(historyKey, JSON.stringify(INITIAL_COMMITTED_LOGS));
          setHistoryList(INITIAL_COMMITTED_LOGS);
        }
      } catch (err) {
        console.error("Historical log fetching occurred:", err);
      } finally {
        setSkeletonLoading(false);
      }
    }, 1100); // Premium skeleton sweep loading sequence

    return () => {
      clearTimeout(startLoadTimer);
      clearTimeout(timer);
    };
  }, [historyKey]);

  // Handle archival voiding
  const clearFullHistoryLogs = () => {
    try {
      localStorage.setItem(historyKey, JSON.stringify([]));
      setHistoryList([]);
      toast.success("Verification history ledger cleared successfully!");
    } catch (e) {
      toast.error("Wiping historical archives failed.");
    }
  };

  const filteredHistory = historyList.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || item.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const totalPages = Math.max(1, Math.ceil(filteredHistory.length / itemsPerPage));
  
  // Ensure we are inside bounds of pagination limits
  useEffect(() => {
    if (currentPage > totalPages) {
      const pageTimer = setTimeout(() => {
        setCurrentPage(totalPages);
      }, 0);
      return () => clearTimeout(pageTimer);
    }
  }, [totalPages, currentPage]);

  const paginatedData = filteredHistory.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="py-12 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto font-sans text-slate-800 leading-relaxed min-h-screen relative z-10">
      
      {/* Decorative ambient blurred ring */}
      <div className="absolute top-1/4 right-10 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-50 text-purple-600 text-[10px] font-mono font-black uppercase tracking-widest rounded-full border border-purple-200/50 mb-3.5 block w-fit">
            <Database className="w-3.5 h-3.5" />
            <span>Secured Audit Chronology</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-2 font-jakarta">
            Verification History
          </h1>
          <p className="text-sm text-slate-500 font-medium">
            Review forensic verified certificates, parameters, and tamper markers.
          </p>
        </div>

        {historyList.length > 0 && (
          <button
            onClick={clearFullHistoryLogs}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4.5 py-3 border border-rose-200 text-rose-600 hover:bg-rose-50 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer active:scale-95"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear Ledger Logs</span>
          </button>
        )}
      </div>

      {/* TOOLBAR */}
      <div className="bg-white rounded-3xl border border-slate-100 p-4.5 md:p-6 mb-8 shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 font-bold" />
          <input 
            type="text" 
            placeholder="Search by certificate name or validation ID..."
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            className="w-full pl-12 pr-6 py-3 bg-slate-50 hover:bg-slate-50/70 border-0 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 rounded-2xl text-sm font-semibold transition-all placeholder:text-slate-300"
          />
        </div>
        
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 shrink-0">
          {(['all', 'genuine', 'forgery'] as const).map((status) => (
            <button
              key={status}
              onClick={() => { setFilterStatus(status); setCurrentPage(1); }}
              className={`px-4.5 py-3 rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all whitespace-nowrap ${
                filterStatus === status 
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-600/10' 
                  : 'bg-slate-50 text-slate-500 border border-slate-100 hover:bg-slate-100'
              }`}
            >
              {status === 'all' ? 'All Logs' : status === 'genuine' ? 'Authentic' : 'Suspicious Alert'}
            </button>
          ))}
        </div>
      </div>

      {/* TABLE DATA PORT AREA */}
      <div className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden shadow-sm relative">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-left">
                <th className="px-6 md:px-8 py-4.5 text-[9px] font-mono font-black text-slate-400 uppercase tracking-widest">Target Document Name</th>
                <th className="px-6 md:px-8 py-4.5 text-[9px] font-mono font-black text-slate-400 uppercase tracking-widest">Verdict Seal</th>
                <th className="px-6 md:px-8 py-4.5 text-[9px] font-mono font-black text-slate-400 uppercase tracking-widest">Confidence Scores</th>
                <th className="px-6 md:px-8 py-4.5 text-[9px] font-mono font-black text-slate-400 uppercase tracking-widest">Committed Record On</th>
                <th className="px-6 md:px-8 py-4.5 text-[9px] font-mono font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              <AnimatePresence mode="wait">
                
                {/* ADVANCED AUTOMATED SKELETON LOADING ROWS SECTIONS */}
                {skeletonLoading ? (
                  Array.from({ length: 4 }).map((_, rIdx) => (
                    <tr key={`skeleton-${rIdx}`} className="animate-pulse">
                      <td className="px-6 md:px-8 py-5.5">
                        <div className="flex items-center gap-4.5">
                          <div className="w-11 h-11 bg-slate-100 rounded-xl shrink-0" />
                          <div className="space-y-2 flex-grow">
                            <div className="h-3 bg-slate-100 rounded w-2/3" />
                            <div className="h-2.5 bg-slate-100 rounded w-1/3" />
                          </div>
                        </div>
                      </td>
                      <td className="px-6 md:px-8 py-5.5">
                        <div className="h-5 bg-slate-100 rounded-full w-24" />
                      </td>
                      <td className="px-6 md:px-8 py-5.5">
                        <div className="space-y-1.5 w-24">
                          <div className="h-1.5 bg-slate-100 rounded-full w-full" />
                        </div>
                      </td>
                      <td className="px-6 md:px-8 py-5.5">
                        <div className="h-3.5 bg-slate-100 rounded w-28" />
                      </td>
                      <td className="px-6 md:px-8 py-5.5 text-right">
                        <div className="h-8 bg-slate-100 rounded ml-auto w-12" />
                      </td>
                    </tr>
                  ))
                ) : filteredHistory.length === 0 ? (
                  
                  // PREMIUM DYNAMIC ADVANCED EMPTY STATE WITH FLOATING particles
                  <tr>
                    <td colSpan={5} className="py-20 text-center">
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="max-w-md mx-auto space-y-6 px-4"
                      >
                        <div className="relative w-24 h-24 mx-auto mb-4">
                          {/* Pulsing floating dynamic ring particle background */}
                          <div className="absolute inset-x-0 -inset-y-2 bg-purple-500 rounded-full blur-2xl opacity-10 animate-pulse" />
                          <div className="w-20 h-20 bg-purple-50 text-purple-600 border border-purple-100 rounded-3xl mx-auto flex items-center justify-center relative">
                            <Database className="w-10 h-10 animate-bounce" />
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <h3 className="text-xl font-bold text-slate-950 font-jakarta">No Verification Index Found</h3>
                          <p className="text-xs text-slate-400 font-medium">
                            {searchTerm 
                              ? "No elements match your active search filter parameter. Try refining your keyword phrase."
                              : "This user ledger folder has no registered document caches. Complete a verification run first!"}
                          </p>
                        </div>

                        {!searchTerm && (
                          <div className="pt-2">
                            <Link
                              href="/verify"
                              className="inline-flex items-center gap-2 px-5 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-md active:scale-95"
                            >
                              <PlusCircle className="w-4 h-4" />
                              <span>Verify First Document</span>
                            </Link>
                          </div>
                        )}
                      </motion.div>
                    </td>
                  </tr>

                ) : (
                  
                  // LIVE CHRONOLOGICAL SECURE LOG ROWS
                  paginatedData.map((item) => (
                    <motion.tr 
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      key={item.id} 
                      className="hover:bg-slate-50/50 transition-all font-sans"
                    >
                      <td className="px-6 md:px-8 py-5">
                         <div className="flex items-center gap-4.5">
                            <div className={`w-11 h-11 rounded-1.5xl shrink-0 flex items-center justify-center ${
                              item.status === 'genuine' ? 'bg-emerald-50' : 'bg-rose-50'
                            }`}>
                               <FileText className={`w-5.5 h-5.5 ${
                                 item.status === 'genuine' ? 'text-emerald-600' : 'text-rose-600'
                               }`} />
                            </div>
                            <div className="overflow-hidden min-w-0">
                               <p className="font-bold text-slate-900 leading-tight truncate max-w-[280px]" title={item.name}>{item.name}</p>
                               <div className="flex items-center gap-1.5 mt-1 text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">
                                 <Hash className="w-3 h-3 text-slate-350" />
                                 <span>{item.id}</span>
                               </div>
                            </div>
                         </div>
                      </td>
                      <td className="px-6 md:px-8 py-5">
                         <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-mono font-black uppercase tracking-widest ${
                           item.status === 'genuine' 
                             ? 'bg-emerald-100/50 text-emerald-700 border border-emerald-200/40' 
                             : 'bg-rose-100/50 text-rose-700 border border-rose-200/40'
                         }`}>
                           {item.status === 'genuine' ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                           <span>{item.status === 'genuine' ? 'Authentic' : 'Suspicious'}</span>
                         </span>
                      </td>
                      <td className="px-6 md:px-8 py-5">
                         <div className="flex flex-col gap-1.5 min-w-[100px]">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-bold text-slate-400 font-mono">{item.confidence}% certitude</span>
                            </div>
                            <div className="h-1 w-24 bg-slate-100 rounded-full overflow-hidden">
                               <div 
                                 className={`h-full rounded-full transition-all duration-1000 ${
                                   item.status === 'genuine' ? 'bg-emerald-500' : 'bg-rose-500'
                                 }`}
                                 style={{ width: `${item.confidence}%` }}
                               />
                            </div>
                         </div>
                      </td>
                      <td className="px-6 md:px-8 py-5 text-xs text-slate-450 font-semibold font-mono">
                         <div className="flex items-center gap-2">
                            <Calendar className="w-3.5 h-3.5 text-slate-350" />
                            {item.date}
                         </div>
                      </td>
                      <td className="px-6 md:px-8 py-5 text-right">
                         <div className="inline-flex gap-1">
                            <button
                              onClick={() => toast.info(`Exported ledger parameters for ${item.id}!`)}
                              className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-purple-650 transition-colors"
                              title="Export Artifact Record"
                            >
                              <Download className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => toast.success(`Audit credentials verified for ${item.id}!`)}
                              className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-purple-650 transition-colors"
                              title="External Node Query"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </button>
                         </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* FOOTER / PAGINATION BAR */}
        {!skeletonLoading && filteredHistory.length > 0 && (
          <div className="p-4.5 md:p-6 bg-slate-50/30 border-t border-slate-50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
              Displaying {paginatedData.length} of {filteredHistory.length} audit index commits
            </p>
            <div className="flex gap-2">
              <button 
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => p - 1)}
                className="p-2 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-purple-600 hover:border-purple-200 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
              >
                <ChevronLeft className="w-4.5 h-4.5" />
              </button>
              <div className="flex items-center px-4.5 text-xs font-black text-slate-900 border border-slate-200 rounded-xl bg-white shadow-sm font-mono">
                 {currentPage} / {totalPages}
              </div>
              <button 
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(p => p + 1)}
                className="p-2 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-purple-600 hover:border-purple-200 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
              >
                <ChevronRight className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
