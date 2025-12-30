
import React from 'react';
import { Landmark, ArrowRight, ShieldCheck, Search } from 'lucide-react';

const UKCompanyLead: React.FC = () => {
  return (
    <div className="flex flex-col h-full animate-in fade-in zoom-in-95 duration-500">
      <div className="flex flex-col items-center justify-center h-[calc(100vh-140px)] text-center max-w-2xl mx-auto px-6">
        
        <div className="relative mb-8">
            <div className="absolute inset-0 bg-blue-600 blur-3xl opacity-20 rounded-full animate-pulse"></div>
            <div className="relative w-24 h-24 bg-gradient-to-br from-blue-600 to-indigo-800 rounded-3xl flex items-center justify-center shadow-2xl transform rotate-3 transition-transform hover:rotate-0">
                <Landmark size={40} className="text-white" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center shadow-lg animate-bounce">
                 <span className="text-2xl">🇬🇧</span>
            </div>
        </div>

        <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4 tracking-tight">
          UK Company Intelligence <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Coming Soon</span>
        </h1>
        
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed max-w-lg">
          We are integrating directly with <strong>Companies House</strong> to give you instant access to 5M+ registered UK businesses. Verify details, find directors, and export leads effortlessly.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-10 text-left">
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm opacity-80 hover:opacity-100 hover:border-blue-200 transition-all cursor-default group">
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg group-hover:scale-110 transition-transform"><Search size={18} /></div>
                    <h3 className="font-bold text-slate-800 dark:text-slate-200">Official Registry Search</h3>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Real-time data from the official UK government register.</p>
            </div>
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm opacity-80 hover:opacity-100 hover:border-indigo-200 transition-all cursor-default group">
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-lg group-hover:scale-110 transition-transform"><ShieldCheck size={18} /></div>
                    <h3 className="font-bold text-slate-800 dark:text-slate-200">Director Verification</h3>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Identify decision makers and check active directorships.</p>
            </div>
        </div>

        <button className="px-8 py-3 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold rounded-full hover:bg-slate-800 dark:hover:bg-slate-200 transition-all flex items-center gap-2 shadow-xl hover:shadow-2xl hover:-translate-y-1">
           Join the UK Beta List <ArrowRight size={16} />
        </button>

      </div>
    </div>
  );
};

export default UKCompanyLead;
