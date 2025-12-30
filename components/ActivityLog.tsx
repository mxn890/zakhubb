import React from 'react';
import { 
  Filter, 
  Activity
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const ActivityLog: React.FC = () => {
  const { activityLog } = useAppContext();

  return (
    <div className="flex flex-col h-full animate-in fade-in zoom-in-95 duration-300">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Activity Log</h1>
          <p className="text-slate-500 text-sm mt-1">Track all system events and changes</p>
        </div>
        <div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
            <Filter size={16} />
            Filter
          </button>
        </div>
      </div>

      {/* Activity Timeline */}
      <div>
        <h3 className="flex items-center gap-2 font-bold text-slate-800 mb-6 text-sm">
           <Activity size={16} className="text-cyan-500" /> Activity Timeline
        </h3>

        <div className="space-y-8">
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="divide-y divide-slate-50">
                    {activityLog.length === 0 ? (
                        <div className="p-8 text-center text-slate-500">No activity recorded yet.</div>
                    ) : (
                        activityLog.map((activity) => (
                           <div key={activity.id} className="p-4 flex items-start gap-4 hover:bg-slate-50 transition-colors">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border border-opacity-50 ${
                                activity.type === 'lead' ? 'bg-emerald-50 text-emerald-500 border-emerald-100' :
                                activity.type === 'export' ? 'bg-purple-50 text-purple-500 border-purple-100' :
                                'bg-slate-50 text-slate-500 border-slate-100'
                            }`}>
                                <Activity size={18} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start">
                                    <h4 className="text-sm font-bold text-slate-900">{activity.text}</h4>
                                    <span className="text-xs text-slate-400 font-medium">
                                        {new Date(activity.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                                <p className="text-xs text-slate-500 mt-0.5 capitalize">{activity.type} Event</p>
                            </div>
                        </div> 
                        ))
                    )}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityLog;
