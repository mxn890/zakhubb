import React from 'react';
import { StatMetric } from '../types';
import { TrendingUp } from 'lucide-react';

interface StatsCardProps {
  stat: StatMetric;
}

const StatsCard: React.FC<StatsCardProps> = ({ stat }) => {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{stat.title}</p>
        <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
        {stat.change !== undefined && (
          <div className="flex items-center gap-1 mt-2 text-xs font-semibold text-emerald-500">
            <TrendingUp size={14} />
            <span>{stat.change}% vs last week</span>
          </div>
        )}
      </div>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.colorClass}`}>
        <stat.icon size={20} />
      </div>
    </div>
  );
};

export default StatsCard;
