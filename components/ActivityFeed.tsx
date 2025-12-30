import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Activity } from 'lucide-react';

const ActivityFeed: React.FC = () => {
  const { activityLog } = useAppContext();

  // Show only top 5 recent activities on dashboard
  const recentActivities = activityLog.slice(0, 5);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col h-full min-h-[200px]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Activity size={16} className="text-emerald-500" />
          <h3 className="text-sm font-bold text-slate-800">Activity Feed</h3>
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        {recentActivities.length === 0 ? (
          <div className="text-center my-auto">
             <p className="text-slate-500 text-sm">No recent activity</p>
          </div>
        ) : (
          <ul className="space-y-4">
            {recentActivities.map((item) => (
              <li key={item.id} className="flex gap-3 items-start">
                <div className="mt-1 min-w-[8px] h-2 w-2 rounded-full bg-cyan-400 ring-4 ring-cyan-50"></div>
                <div>
                  <p className="text-sm text-slate-700 leading-snug">{item.text}</p>
                  <span className="text-xs text-slate-400">{item.timestamp}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ActivityFeed;
