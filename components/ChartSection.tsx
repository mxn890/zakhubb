import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { ChartDataPoint } from '../types';
import { Zap } from 'lucide-react';

interface ChartSectionProps {
  data: ChartDataPoint[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800 text-white text-xs rounded-lg py-2 px-3 shadow-xl">
        <p className="font-semibold mb-1 opacity-70">{label}</p>
        <p className="font-bold text-emerald-400">leads : {payload[0].value}</p>
      </div>
    );
  }
  return null;
};

const ChartSection: React.FC<ChartSectionProps> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      {/* Main Chart */}
      <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-2 mb-6">
          <Zap size={16} className="text-cyan-500" />
          <h3 className="text-sm font-bold text-slate-800">Opportunity Score Distribution</h3>
        </div>
        
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="range" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#64748b', fontSize: 11}} 
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#64748b', fontSize: 11}} 
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4' }} />
              <Area 
                type="monotone" 
                dataKey="leads" 
                stroke="#14b8a6" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorLeads)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Empty State / Pie Chart Placeholder */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col">
         <div className="flex items-center gap-2 mb-6">
          <div className="w-4 h-4 rounded-full border-2 border-cyan-500 flex items-center justify-center">
             <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></div>
          </div>
          <h3 className="text-sm font-bold text-slate-800">Lead Sources</h3>
        </div>
        
        <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
                <p className="text-slate-500 text-sm">No data yet</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ChartSection;
