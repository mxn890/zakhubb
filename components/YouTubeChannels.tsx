import React from 'react';
import { 
  Youtube, 
  Download, 
  Search, 
  Filter, 
  LayoutGrid, 
  List, 
  ArrowUpDown,
  TrendingUp,
  Target
} from 'lucide-react';

const YouTubeChannels: React.FC = () => {
  return (
    <div className="flex flex-col h-full animate-in fade-in zoom-in-95 duration-300">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">YouTube Channels</h1>
          <p className="text-slate-500 text-sm mt-1">Analyze and track YouTube channel opportunities</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
          <Download size={16} />
          Export
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Total Channels */}
        <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-red-50 text-red-500 flex items-center justify-center shrink-0">
            <Youtube size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Channels</p>
            <h3 className="text-2xl font-bold text-slate-900">0</h3>
          </div>
        </div>

        {/* Total Subscribers */}
        <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Subscribers</p>
            <h3 className="text-2xl font-bold text-slate-900">0</h3>
          </div>
        </div>

        {/* Avg Opportunity Score */}
        <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-500 flex items-center justify-center shrink-0">
            <Filter size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Avg Opportunity Score</p>
            <h3 className="text-2xl font-bold text-slate-900">0</h3>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-2 md:p-4 rounded-xl border border-slate-200 shadow-sm mb-6">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
          {/* Search */}
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search channels..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 transition-all placeholder:text-slate-400"
            />
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors">
              <Filter size={16} />
              Filters
            </button>
            <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
              <button className="p-1.5 bg-white rounded shadow-sm text-slate-700">
                <LayoutGrid size={16} />
              </button>
              <button className="p-1.5 text-slate-400 hover:text-slate-600 transition-colors">
                <List size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Meta Bar */}
      <div className="flex items-center justify-between mb-6 px-1">
        <span className="bg-red-100 text-red-600 px-3 py-1 rounded-md text-xs font-bold border border-red-200">
          0 channels
        </span>
        <button className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors">
          <ArrowUpDown size={14} />
          Sort by Subscribers
        </button>
      </div>

      {/* Empty State */}
      <div className="flex-1 bg-white rounded-xl border border-slate-200 border-dashed flex flex-col items-center justify-center p-12 text-center min-h-[400px]">
        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 border border-slate-100">
          <Youtube size={32} className="text-slate-600" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-2">No YouTube channels found</h3>
        <p className="text-slate-500 text-sm max-w-sm mx-auto">
          Discover YouTube channels in the Lead Discovery section
        </p>
      </div>

    </div>
  );
};

export default YouTubeChannels;