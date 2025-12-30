
import React from 'react';
import { Bell, Plus, Settings, Cog, Check, Info, AlertTriangle, AlertCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Alerts: React.FC = () => {
  const { alerts, markAlertRead } = useAppContext();

  // Mock Rules State (Visual only for now)
  const [rules, setRules] = React.useState([
    { id: 'high-score', label: 'High Score Lead', sub: 'Score Threshold > 75', enabled: true },
    { id: 'reply-received', label: 'Reply Received', sub: 'When lead replies', enabled: true },
    { id: 'new-lead', label: 'New Lead Alert', sub: 'Any source', enabled: false },
  ]);

  const toggleRule = (id: string) => {
    setRules(rules.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));
  };

  const getIcon = (type: string) => {
      switch(type) {
          case 'success': return <Check size={20} className="text-emerald-500" />;
          case 'warning': return <AlertTriangle size={20} className="text-amber-500" />;
          case 'error': return <AlertCircle size={20} className="text-rose-500" />;
          default: return <Info size={20} className="text-blue-500" />;
      }
  };

  const getColor = (type: string) => {
      switch(type) {
          case 'success': return 'bg-emerald-50 border-emerald-100';
          case 'warning': return 'bg-amber-50 border-amber-100';
          case 'error': return 'bg-rose-50 border-rose-100';
          default: return 'bg-blue-50 border-blue-100';
      }
  };

  return (
    <div className="flex flex-col h-full animate-in fade-in zoom-in-95 duration-300">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Alerts & Notifications</h1>
        <p className="text-slate-500 text-sm mt-1">Configure alerts and view notifications</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Recent Notifications */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col min-h-[500px]">
          <div className="p-6 border-b border-slate-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <Bell className="text-emerald-500" size={20} />
                <h3 className="font-bold text-slate-800">Recent Notifications</h3>
                {alerts.filter(a => !a.read).length > 0 && (
                    <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                        {alerts.filter(a => !a.read).length} new
                    </span>
                )}
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6">
            {alerts.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center p-12">
                    <div className="w-16 h-16 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center mb-4 text-slate-400 shadow-sm">
                        <Bell size={32} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">No notifications</h3>
                    <p className="text-slate-500 text-sm">You're all caught up!</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {alerts.map(alert => (
                        <div 
                          key={alert.id} 
                          className={`p-4 rounded-xl border flex gap-4 transition-all ${getColor(alert.type)} ${alert.read ? 'opacity-60' : 'opacity-100 shadow-sm'}`}
                          onClick={() => markAlertRead(alert.id)}
                        >
                            <div className="p-2 bg-white rounded-full h-fit shadow-sm">
                                {getIcon(alert.type)}
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h4 className="font-bold text-slate-900 text-sm">{alert.title}</h4>
                                    <span className="text-[10px] text-slate-500">{new Date(alert.timestamp).toLocaleTimeString()}</span>
                                </div>
                                <p className="text-sm text-slate-600 mt-1">{alert.message}</p>
                            </div>
                            {!alert.read && (
                                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                            )}
                        </div>
                    ))}
                </div>
            )}
          </div>
        </div>

        {/* Right Column: Settings */}
        <div className="space-y-6">
          {/* Alert Rules */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Cog className="text-cyan-500" size={18} />
                <h3 className="font-bold text-slate-800">Alert Rules</h3>
              </div>
              <button className="text-slate-400 hover:text-slate-600 transition-colors">
                <Plus size={18} />
              </button>
            </div>
            <p className="text-xs text-slate-500 mb-6">Configure when to receive alerts</p>

            <div className="space-y-6">
              {rules.map(rule => (
                <div key={rule.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-900">{rule.label}</p>
                    <p className="text-xs text-slate-500">{rule.sub}</p>
                  </div>
                  <button 
                    onClick={() => toggleRule(rule.id)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 ${
                        rule.enabled ? 'bg-teal-600' : 'bg-slate-200'
                    }`}
                  >
                    <span className={`${rule.enabled ? 'translate-x-6' : 'translate-x-1'} inline-block h-4 w-4 transform rounded-full bg-white transition-transform`} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Pro Tip */}
          <div className="bg-cyan-50 p-6 rounded-xl border border-cyan-100">
            <h4 className="font-bold text-slate-800 mb-2">Pro Tip</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              High-Value Reply Alerts are automatically enabled for leads with an Opportunity Score over 75.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alerts;
