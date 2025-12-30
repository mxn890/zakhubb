import React from 'react';
import { Users } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const RecentLeads: React.FC = () => {
  const { leads } = useAppContext();

  // Get last 3 leads
  const recent = leads.slice(0, 3);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col h-full min-h-[200px]">
      <div className="flex items-center gap-2 mb-6">
        <Users size={16} className="text-cyan-500" />
        <h3 className="text-sm font-bold text-slate-800">Recent Leads</h3>
      </div>
      
      {recent.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-center">
            <p className="text-slate-500 text-sm px-4">
              No leads yet. Start discovering leads in the Lead Discovery section.
            </p>
        </div>
      ) : (
        <div className="space-y-3">
          {recent.map(lead => (
            <div key={lead.id} className="flex items-center gap-3 p-3 rounded-lg border border-slate-50 hover:bg-slate-50 transition-colors">
               <div className={`w-8 h-8 rounded-full ${lead.avatarColor} flex items-center justify-center text-xs font-bold`}>
                 {lead.initials}
               </div>
               <div>
                 <p className="text-sm font-bold text-slate-800">{lead.name}</p>
                 <p className="text-xs text-slate-500 capitalize">{lead.source}</p>
               </div>
               <div className="ml-auto">
                 <span className="text-xs font-bold text-emerald-600">{lead.score}</span>
               </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentLeads;
