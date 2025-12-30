
import React, { useEffect, useState } from 'react';
import StatsCard from './StatsCard';
import ChartSection from './ChartSection';
import ActivityFeed from './ActivityFeed';
import RecentLeads from './RecentLeads';
import { Users, TrendingUp, Target, Share2, Loader2, Sparkles, RefreshCw, MessageCircle, Trophy, AlertTriangle, ArrowRight } from 'lucide-react';
import { api } from '../services/api';
import { generateDashboardSummary } from '../services/geminiService';
import { useAppContext } from '../context/AppContext';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const { isLoading: globalLoading, refreshData, userProfile } = useAppContext();
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState<any>(null);
  const [aiSummary, setAiSummary] = useState<string>("");
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    const fetchMetrics = async () => {
      setLoading(true);
      try {
        const data = await api.analytics.getDashboardMetrics();
        setMetrics(data);
        
        // Generate AI Summary once metrics are loaded
        if (data && data.stats) {
          generateSummary(data);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    
    refreshData();
    fetchMetrics();
  }, []);

  const generateSummary = async (data: any) => {
    setAiLoading(true);
    // Transform metrics for the service
    const statsForAi = [
      { title: 'Total Leads', value: data.stats.totalLeads },
      { title: 'Reply Rate', value: `${data.stats.replyRate}%` },
      { title: 'Deals Won', value: data.stats.dealsWon },
    ];
    
    const summary = await generateDashboardSummary(statsForAi as any, data.distribution);
    setAiSummary(summary);
    setAiLoading(false);
  };

  if (loading || globalLoading || !metrics) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="animate-spin text-cyan-500" size={32} />
      </div>
    );
  }

  const stats = [
    {
      title: 'Total Leads',
      value: metrics.stats.totalLeads.toString(),
      icon: Users,
      colorClass: 'bg-sky-100 text-sky-600'
    },
    {
      title: 'Reply Rate',
      value: `${metrics.stats.replyRate}%`,
      icon: MessageCircle,
      colorClass: 'bg-emerald-100 text-emerald-600'
    },
    {
      title: 'Deals Won',
      value: metrics.stats.dealsWon.toString(),
      icon: Trophy,
      colorClass: 'bg-amber-100 text-amber-600'
    },
    {
      title: 'Avg Opportunity Score',
      value: metrics.stats.avgScore.toString(),
      icon: Target,
      colorClass: 'bg-cyan-100 text-cyan-600'
    }
  ];

  return (
    <div className="animate-in fade-in duration-500">
      
      {/* Alert Banner for Missing Email Setup */}
      {!userProfile.initial_outreach_email_set && (
        <div className="mb-6 bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm animate-pulse-slow">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-100 text-amber-600 rounded-lg shrink-0">
              <AlertTriangle size={20} />
            </div>
            <div>
              <h4 className="font-bold text-amber-900 text-sm">Action Required</h4>
              <p className="text-amber-700 text-xs md:text-sm">Connect your Outreach Email to enable sending campaigns and replies.</p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('integrations')}
            className="whitespace-nowrap px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold rounded-lg transition-colors flex items-center gap-2 shadow-sm"
          >
            Connect Email <ArrowRight size={16} />
          </button>
        </div>
      )}

      {/* AI Briefing Card */}
      <div className="mb-8 bg-gradient-to-r from-indigo-600 to-cyan-600 rounded-xl p-1 shadow-lg">
        <div className="bg-white dark:bg-slate-900 rounded-lg p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Sparkles size={100} />
          </div>
          
          <div className="flex items-start gap-4 relative z-10">
            <div className="p-3 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl text-indigo-600 dark:text-indigo-400">
              <Sparkles size={24} />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">Executive AI Briefing</h3>
                <button 
                  onClick={() => generateSummary(metrics)} 
                  disabled={aiLoading}
                  className="text-slate-400 hover:text-cyan-600 transition-colors"
                >
                  <RefreshCw size={16} className={aiLoading ? "animate-spin" : ""} />
                </button>
              </div>
              
              {aiLoading ? (
                 <div className="h-10 flex items-center gap-2 text-slate-500 text-sm">
                    <Loader2 size={16} className="animate-spin" /> Analyzing real-time business metrics...
                 </div>
              ) : (
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                  {aiSummary}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} stat={stat} />
        ))}
      </div>

      {/* Charts Row */}
      <ChartSection data={metrics.distribution} />

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentLeads />
        <ActivityFeed />
      </div>
    </div>
  );
};

export default Dashboard;