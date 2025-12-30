import React, { useState, useRef } from 'react';
import { 
  Download, 
  Plus, 
  Search, 
  Filter, 
  LayoutGrid, 
  List, 
  ArrowUpDown,
  MapPin,
  Building2,
  ExternalLink,
  Youtube,
  Send,
  Mail,
  MailOpen,
  MessageSquare,
  Clock,
  Folder,
  Upload
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import OutreachModal from './OutreachModal';
import { Lead } from '../types';

const Leads: React.FC = () => {
  const { leads, addLead, lists, addActivity } = useAppContext();
  
  // Modal State
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  
  // File Input Ref
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAddLead = () => {
    const name = prompt("Enter Company Name:", "New Tech Corp");
    if (!name) return;
    
    addLead({
      name: name,
      description: "Manually added lead",
      location: "Remote",
      source: "google",
      score: Math.floor(Math.random() * 40) + 60, // Random score 60-100
      risk: "low",
      initials: name.substring(0, 2).toUpperCase(),
      avatarColor: "bg-indigo-100 text-indigo-700",
      status: 'new'
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
          // Simulate import process
          setTimeout(() => {
              addActivity(`Imported ${file.name} successfully (50 leads added)`, 'system');
              alert(`Successfully imported ${file.name}`);
          }, 1500);
      }
  };

  const triggerFileUpload = () => {
      fileInputRef.current?.click();
  };

  const getRiskColor = (risk: string) => {
    switch(risk) {
      case 'low': return 'bg-emerald-100 text-emerald-700';
      case 'medium': return 'bg-orange-100 text-orange-700';
      case 'high': return 'bg-rose-100 text-rose-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getSourceBadge = (source: string) => {
    if (source === 'google') {
      return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-600 uppercase tracking-wide">google</span>;
    }
    if (source === 'youtube') {
      return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-600 uppercase tracking-wide">youtube</span>;
    }
    return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-100 text-sky-600 uppercase tracking-wide">linkedin</span>;
  };

  // Helper to get list names for a lead
  const getListNames = (listIds?: string[]) => {
      if (!listIds || listIds.length === 0) return [];
      return listIds.map(id => lists.find(l => l.id === id)?.name).filter(Boolean);
  };

  return (
    <>
    <div className="flex flex-col h-full animate-in fade-in zoom-in-95 duration-300">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Leads</h1>
          <p className="text-slate-500 text-sm mt-1">Manage and analyze your discovered leads</p>
        </div>
        <div className="flex items-center gap-3">
          <input 
             type="file" 
             ref={fileInputRef} 
             className="hidden" 
             accept=".csv,.xlsx" 
             onChange={handleFileChange}
          />
          <button 
            onClick={triggerFileUpload}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm"
          >
            <Upload size={16} />
            Import CSV
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
            <Download size={16} />
            Export
          </button>
          <button 
            onClick={handleAddLead}
            className="flex items-center gap-2 px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg text-sm font-bold transition-colors shadow-sm shadow-cyan-200"
          >
            <Plus size={16} />
            Add Lead
          </button>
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
              placeholder="Search leads..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 transition-all placeholder:text-slate-400"
            />
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative">
              <select className="appearance-none bg-white border border-slate-200 text-slate-700 text-sm rounded-lg pl-3 pr-8 py-2 focus:outline-none focus:border-cyan-500 cursor-pointer hover:bg-slate-50">
                <option>All Sources</option>
                <option>Google</option>
                <option>YouTube</option>
                <option>LinkedIn</option>
              </select>
              <Filter size={14} className="absolute right-3 top-3 text-slate-400 pointer-events-none" />
            </div>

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
        <span className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-md text-xs font-bold border border-cyan-200">
          {leads.length} leads
        </span>
        <button className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors">
          <ArrowUpDown size={14} />
          Sort by Score
        </button>
      </div>

      {/* Leads Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-8">
        {leads.map((lead) => {
          const leadLists = getListNames(lead.listIds);
          return (
          <div 
            key={lead.id}
            className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow relative group flex flex-col"
          >
            {/* Top Row: Avatar & Score */}
            <div className="flex justify-between items-start mb-3">
              <div className={`w-12 h-12 rounded-full ${lead.avatarColor} flex items-center justify-center text-sm font-bold shadow-sm shrink-0 overflow-hidden`}>
                {lead.initials}
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block mb-0.5">Score</span>
                <span className="text-2xl font-bold text-emerald-500">{lead.score}</span>
              </div>
            </div>

            {/* Name & Source */}
            <div className="mb-2">
               <div className="flex items-center justify-between mb-1">
                 <h3 className="font-bold text-slate-800 text-sm truncate pr-2" title={lead.name}>{lead.name}</h3>
               </div>
               {getSourceBadge(lead.source)}
            </div>

            {/* Tags (Lists) */}
            {leadLists.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-3">
                    {leadLists.map(name => (
                        <span key={name} className="flex items-center gap-1 text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded border border-slate-200 truncate max-w-[100px]">
                            <Folder size={10} className="text-slate-400" /> {name}
                        </span>
                    ))}
                </div>
            )}

            {/* Details & Risk */}
            <div className="flex items-end justify-between mt-auto">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                   {lead.source === 'google' ? <Building2 size={12} /> : <Youtube size={12} />}
                   <span className="truncate max-w-[120px]">{lead.description || lead.name}</span>
                </div>
                {lead.location && (
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <MapPin size={12} />
                    <span className="truncate max-w-[120px]">{lead.location}</span>
                  </div>
                )}
              </div>
              
              <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide border border-transparent ${getRiskColor(lead.risk)}`}>
                {lead.risk} risk
              </span>
            </div>

            {/* Outreach Status Bar */}
            <div className="mt-4 pt-3 border-t border-slate-50">
               {lead.replyReceived ? (
                   <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 p-2 rounded-lg justify-center">
                       <MessageSquare size={14} />
                       <span className="text-xs font-bold uppercase">Reply Received!</span>
                   </div>
               ) : lead.campaignId ? (
                   <div className="grid grid-cols-3 gap-2 text-center divide-x divide-slate-100">
                       <div className="flex flex-col items-center">
                           <span className="text-[10px] text-slate-400 uppercase">Step</span>
                           <span className="text-xs font-bold text-slate-800">{lead.currentStep || 1}</span>
                       </div>
                       <div className="flex flex-col items-center">
                           <span className="text-[10px] text-slate-400 uppercase">Opens</span>
                           <span className="text-xs font-bold text-slate-800">{lead.openCount || 0}</span>
                       </div>
                       <div className="flex flex-col items-center">
                           <span className="text-[10px] text-slate-400 uppercase">Next</span>
                           <span className="text-[10px] font-bold text-slate-800">
                               {lead.nextSendDate ? new Date(lead.nextSendDate).toLocaleDateString(undefined, {month:'short', day:'numeric'}) : 'Done'}
                           </span>
                       </div>
                   </div>
               ) : (
                   <div className="flex items-center justify-center p-1 text-xs text-slate-400">
                       No active sequence
                   </div>
               )}
            </div>

            {/* Actions Footer */}
            <div className="mt-3 pt-2 border-t border-slate-50 flex justify-between items-center">
                 <button 
                   onClick={() => setSelectedLead(lead)}
                   className="text-xs font-bold text-indigo-600 flex items-center gap-1 hover:underline"
                 >
                     <Send size={12} /> {lead.campaignId ? 'Manage Outreach' : 'Start Outreach'}
                 </button>
                 
                 <button className="text-slate-400 hover:text-cyan-500 transition-colors">
                    <ExternalLink size={16} />
                 </button>
            </div>

          </div>
        )})}
      </div>
    </div>

    {selectedLead && (
      <OutreachModal 
        isOpen={!!selectedLead}
        onClose={() => setSelectedLead(null)}
        recipientName={selectedLead.name}
        industry={selectedLead.source} 
        contextData={selectedLead.description}
        type={selectedLead.source === 'youtube' ? 'youtube' : 'company'}
      />
    )}
    </>
  );
};

export default Leads;