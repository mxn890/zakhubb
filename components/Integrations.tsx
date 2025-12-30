
import React, { useState } from 'react';
import { 
  Youtube, 
  Linkedin, 
  Cloud, 
  Share2, 
  Settings, 
  RefreshCw, 
  Upload, 
  CheckCircle2, 
  X, 
  Mail, 
  Plus, 
  Server, 
  ArrowLeft, 
  Loader2, 
  ShieldCheck, 
  Send, 
  MessageCircle, 
  Clock, 
  Video, 
  Camera, 
  Users, 
  Workflow, 
  Database, 
  Hash, 
  Sprout, 
  Target, 
  Zap, 
  Table, 
  CheckSquare, 
  Code2, 
  KeyRound, 
  LineChart, 
  Layout, 
  FileText, 
  FileSpreadsheet, 
  LifeBuoy, 
  Trello, 
  Briefcase, 
  Split, 
  Search, 
  ChevronDown, 
  Filter, 
  BarChart, 
  Activity, 
  Power, 
  Trash2, 
  AlertTriangle, 
  Globe,
  Lock
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Integration } from '../types';

const IconWrapper = ({ children, colorClass }: { children?: React.ReactNode; colorClass: string }) => (
  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${colorClass}`}>
    {children}
  </div>
);

const getIcon = (id: string) => {
  switch (id) {
    case 'telegram': return <IconWrapper colorClass="bg-sky-100 text-sky-500"><Send size={20} /></IconWrapper>;
    case 'whatsapp': return <IconWrapper colorClass="bg-emerald-100 text-emerald-500"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></IconWrapper>;
    case 'hubspot': return <IconWrapper colorClass="bg-orange-100 text-orange-500"><Share2 size={20} /></IconWrapper>;
    case 'salesforce': return <IconWrapper colorClass="bg-sky-100 text-sky-500"><Cloud size={20} /></IconWrapper>;
    case 'linkedin': return <IconWrapper colorClass="bg-blue-100 text-blue-600"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></IconWrapper>;
    case 'zoom': return <IconWrapper colorClass="bg-blue-100 text-blue-500"><Video size={20} /></IconWrapper>;
    case 'google-meet': return <IconWrapper colorClass="bg-emerald-100 text-emerald-600"><Camera size={20} /></IconWrapper>;
    case 'microsoft-teams': return <IconWrapper colorClass="bg-indigo-100 text-indigo-500"><Users size={20} /></IconWrapper>;
    case 'pipedrive': return <IconWrapper colorClass="bg-green-100 text-green-600"><Workflow size={20} /></IconWrapper>;
    case 'hubspot-enrich': return <IconWrapper colorClass="bg-orange-50 text-orange-400"><Database size={20} /></IconWrapper>;
    case 'slack': return <IconWrapper colorClass="bg-purple-100 text-purple-600"><Hash size={20} /></IconWrapper>;
    case 'greenhouse': return <IconWrapper colorClass="bg-lime-100 text-lime-600"><Sprout size={20} /></IconWrapper>;
    
    // Email / Marketing
    case 'sendgrid': return <IconWrapper colorClass="bg-blue-50 text-blue-500"><Mail size={20} /></IconWrapper>;
    case 'mailgun': return <IconWrapper colorClass="bg-rose-50 text-rose-500"><Mail size={20} /></IconWrapper>;
    case 'klaviyo': return <IconWrapper colorClass="bg-slate-50 text-slate-800"><Mail size={20} /></IconWrapper>;
    case 'mailchimp': return <IconWrapper colorClass="bg-yellow-100 text-yellow-600"><Mail size={20} /></IconWrapper>;
    
    // Sales Engagement
    case 'outreach': return <IconWrapper colorClass="bg-violet-100 text-violet-600"><Target size={20} /></IconWrapper>;
    case 'salesloft': return <IconWrapper colorClass="bg-sky-100 text-sky-600"><Workflow size={20} /></IconWrapper>;
    
    // Automation
    case 'zapier': return <IconWrapper colorClass="bg-orange-50 text-orange-500"><Zap size={20} /></IconWrapper>;
    
    // Workflow & Docs
    case 'airtable': return <IconWrapper colorClass="bg-yellow-100 text-yellow-600"><Table size={20} /></IconWrapper>;
    case 'asana': return <IconWrapper colorClass="bg-pink-50 text-pink-500"><CheckCircle2 size={20} /></IconWrapper>;
    case 'clickup': return <IconWrapper colorClass="bg-indigo-50 text-indigo-500"><CheckSquare size={20} /></IconWrapper>;
    case 'notion': return <IconWrapper colorClass="bg-white border border-slate-200 text-slate-800"><FileText size={20} /></IconWrapper>;
    case 'google-sheets': return <IconWrapper colorClass="bg-emerald-50 text-emerald-600"><FileSpreadsheet size={20} /></IconWrapper>;
    case 'coda': return <IconWrapper colorClass="bg-rose-50 text-rose-500"><Layout size={20} /></IconWrapper>;
    case 'google-docs': return <IconWrapper colorClass="bg-blue-100 text-blue-600"><FileText size={20} /></IconWrapper>;
    case 'trello': return <IconWrapper colorClass="bg-blue-50 text-blue-600"><Trello size={20} /></IconWrapper>;
    case 'servicenow': return <IconWrapper colorClass="bg-emerald-50 text-emerald-800"><CheckSquare size={20} /></IconWrapper>;
    
    // Support & CRM
    case 'intercom': return <IconWrapper colorClass="bg-indigo-50 text-indigo-600"><MessageCircle size={20} /></IconWrapper>;
    case 'zendesk': return <IconWrapper colorClass="bg-emerald-50 text-emerald-700"><LifeBuoy size={20} /></IconWrapper>;
    case 'zoho-crm': return <IconWrapper colorClass="bg-yellow-50 text-yellow-600"><Briefcase size={20} /></IconWrapper>;

    // Analytics
    case 'amplitude': return <IconWrapper colorClass="bg-blue-50 text-blue-600"><LineChart size={20} /></IconWrapper>;
    case 'mixpanel': return <IconWrapper colorClass="bg-purple-50 text-purple-600"><LineChart size={20} /></IconWrapper>;
    case 'segment': return <IconWrapper colorClass="bg-emerald-50 text-emerald-600"><Split size={20} /></IconWrapper>;

    // Misc
    case 'api-integration': return <IconWrapper colorClass="bg-slate-100 text-slate-600"><Code2 size={20} /></IconWrapper>;
    case 'sso': return <IconWrapper colorClass="bg-blue-50 text-blue-500"><KeyRound size={20} /></IconWrapper>;
    
    default: return <IconWrapper colorClass="bg-slate-100 text-slate-500"><X size={20} /></IconWrapper>;
  }
};

const Integrations: React.FC = () => {
  const { integrations, toggleIntegration, addActivity, userProfile, updateProfile, connectOAuthAccount, connectSmtpAccount } = useAppContext();
  
  // State for Search and Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  // Connect Modal State
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [connectStep, setConnectStep] = useState<'select' | 'smtp'>('select');
  const [smtpData, setSmtpData] = useState({ email: '', host: '', port: '', password: '' });
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectingId, setConnectingId] = useState<string | null>(null);

  // Manage Modal State
  const [showManageModal, setShowManageModal] = useState(false);

  // Upcoming Modal State
  const [showUpcomingModal, setShowUpcomingModal] = useState(false);
  const [upcomingPlatform, setUpcomingPlatform] = useState('');

  // Derive categories from badges
  const categories = ['All Categories', ...Array.from(new Set(integrations.flatMap(i => i.badges || []))).sort()];

  // Filter Integrations
  const filteredIntegrations = integrations.filter(i => {
    const matchesSearch = i.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          i.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All Categories' || (i.badges && i.badges.includes(selectedCategory));
    return matchesSearch && matchesCategory;
  });

  // Construct a pseudo-integration for Outreach Email to include in lists
  const outreachEmailIntegration: Integration = {
      id: 'outreach-email-service',
      name: 'Outreach Email',
      description: 'Connect G-Suite or Outlook accounts to send campaigns.',
      status: userProfile.initial_outreach_email_set ? 'connected' : 'disconnected',
      enabled: userProfile.initial_outreach_email_set,
      badges: ['Email', 'Communication'],
      minPlan: 'free'
  };

  // Determine if Outreach Email matches filters
  const showOutreachEmail = (
      (outreachEmailIntegration.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
       outreachEmailIntegration.description.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (selectedCategory === 'All Categories' || outreachEmailIntegration.badges?.includes(selectedCategory))
  );

  // Split into Connected and Available lists
  const connectedList = filteredIntegrations.filter(i => i.enabled);
  const availableList = filteredIntegrations.filter(i => !i.enabled);

  // Add Outreach Email to the correct list if it matches filters
  if (showOutreachEmail) {
      if (userProfile.initial_outreach_email_set) {
          connectedList.unshift(outreachEmailIntegration); // Add to top of connected
      } else {
          availableList.unshift(outreachEmailIntegration); // Add to top of available
      }
  }

  const getBadgeColor = (badge: string) => {
    switch(badge.toLowerCase()) {
      case 'crm': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'ats': return 'bg-lime-50 text-lime-600 border-lime-100';
      case 'new': return 'bg-emerald-100 text-emerald-700 border-emerald-100';
      case 'email': return 'bg-sky-50 text-sky-600 border-sky-100';
      case 'sales engagement': return 'bg-violet-50 text-violet-600 border-violet-100';
      case 'automation': return 'bg-orange-50 text-orange-600 border-orange-100';
      case 'workflow': return 'bg-pink-50 text-pink-600 border-pink-100';
      case 'developer': return 'bg-slate-100 text-slate-600 border-slate-100';
      case 'security': return 'bg-teal-50 text-teal-600 border-teal-100';
      default: return 'bg-slate-100 text-slate-600 border-slate-100';
    }
  };

  const handleRefresh = (name: string) => {
    addActivity(`Manually synced ${name}`, 'integration');
  };

  const handleToggle = async (integration: Integration) => {
      // Handle special Outreach case if triggered (though it has custom buttons below)
      if (integration.id === 'outreach-email-service') {
          if (integration.enabled) setShowManageModal(true);
          else {
              setShowConnectModal(true);
              setConnectStep('select');
          }
          return;
      }

      // If enabled, allow disconnecting (using original logic)
      if (integration.enabled) {
          setConnectingId(integration.id);
          try {
            await toggleIntegration(integration.id);
          } catch(e) {
            console.error("Connection failed", e);
          } finally {
            setConnectingId(null);
          }
          return;
      }

      // For all other cases (Locked or Unlocked Connect), show Upcoming Modal
      setUpcomingPlatform(integration.name);
      setShowUpcomingModal(true);
  };

  const handleOAuthConnect = async (provider: 'google' | 'outlook') => {
      setIsConnecting(true);
      try {
        const mockAuthCode = `code_${Math.random().toString(36).substring(7)}`;
        await connectOAuthAccount(provider, mockAuthCode);
        setIsConnecting(false);
        setShowConnectModal(false);
      } catch (error) {
        console.error("OAuth connection failed", error);
        setIsConnecting(false);
      }
  };

  const handleSmtpSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if(!smtpData.email || !smtpData.host || !smtpData.port) return;
      setIsConnecting(true);
      try {
        await connectSmtpAccount({
            email: smtpData.email,
            host: smtpData.host,
            port: smtpData.port
        });
        setIsConnecting(false);
        setShowConnectModal(false);
        setConnectStep('select');
        setSmtpData({ email: '', host: '', port: '', password: '' });
      } catch (error) {
        console.error("SMTP connection failed", error);
        setIsConnecting(false);
      }
  };

  const handleSmtpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setSmtpData({...smtpData, [e.target.name]: e.target.value});
  };

  // Render Helper for a list section
  const renderListSection = (title: string, list: Integration[], type: 'connected' | 'available') => (
      <div className="mb-8">
          <div className={`${type === 'connected' ? 'bg-emerald-50 border-emerald-100' : 'bg-slate-100 border-slate-200'} border rounded-t-xl px-6 py-3 flex items-center justify-between`}>
             <div className="flex items-center gap-2">
                <span className={`text-xs font-bold uppercase tracking-wider ${type === 'connected' ? 'text-emerald-700' : 'text-slate-500'}`}>{title}</span>
                <span className={`${type === 'connected' ? 'bg-emerald-200 text-emerald-800' : 'bg-slate-200 text-slate-600'} px-2 py-0.5 rounded-full text-xs font-bold`}>{list.length}</span>
             </div>
          </div>

          <div className="bg-white border border-t-0 border-slate-200 rounded-b-xl shadow-sm overflow-hidden divide-y divide-slate-100">
             {list.map((integration) => (
               <div key={integration.id} className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 hover:bg-slate-50 transition-colors group">
                  {/* Icon */}
                  <div className="flex items-center justify-between sm:justify-start w-full sm:w-auto">
                      {integration.id === 'outreach-email-service' ? (
                          <IconWrapper colorClass="bg-indigo-100 text-indigo-600"><Mail size={20} /></IconWrapper>
                      ) : (
                          getIcon(integration.id)
                      )}
                      
                      {/* Mobile Action Button */}
                      <div className="sm:hidden">
                          {integration.enabled ? (
                              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100">Connected</span>
                          ) : (
                              // Always show Connect for mobile if not enabled (replaces Locked/Connect distinction)
                              <button 
                                onClick={() => handleToggle(integration)}
                                disabled={connectingId === integration.id}
                                className="px-4 py-1.5 bg-yellow-400 text-slate-900 text-xs font-bold rounded-lg disabled:opacity-70"
                              >
                                  {connectingId === integration.id ? 'Connecting...' : 'Connect'}
                              </button>
                          )}
                      </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                     <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-base font-bold text-slate-900">{integration.name}</h3>
                        {integration.badges && integration.badges.map(badge => (
                            <span key={badge} className={`text-[10px] px-2 py-0.5 rounded-full font-bold border uppercase tracking-wide ${getBadgeColor(badge)}`}>
                                {badge}
                            </span>
                        ))}
                        {integration.isLocked && (
                            <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-bold bg-slate-100 text-slate-500 border border-slate-200">
                                <Lock size={10} /> {integration.minPlan.toUpperCase()}
                            </span>
                        )}
                     </div>
                     <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 sm:line-clamp-1 group-hover:line-clamp-none transition-all duration-300">
                        {integration.description}
                     </p>
                  </div>

                  {/* Desktop Action */}
                  <div className="hidden sm:flex items-center gap-3">
                      {integration.id === 'outreach-email-service' ? (
                          // Outreach Specific Actions
                          integration.enabled ? (
                              <button 
                                onClick={() => setShowManageModal(true)}
                                className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                              >
                                  Manage
                              </button>
                          ) : (
                              <button 
                                onClick={() => { setShowConnectModal(true); setConnectStep('select'); }}
                                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-lg shadow-sm transition-colors"
                              >
                                  Connect
                              </button>
                          )
                      ) : (
                          // Standard Integration Actions
                          integration.enabled ? (
                              <>
                                  {integration.lastSynced && (
                                      <div className="flex flex-col items-end mr-2">
                                          <span className="text-[10px] font-bold text-slate-400 uppercase">Last Synced</span>
                                          <span className="text-xs text-slate-600">{integration.lastSynced}</span>
                                      </div>
                                  )}
                                  <div className="flex items-center gap-2">
                                      <button 
                                        onClick={() => handleRefresh(integration.name)}
                                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                                        title="Sync Now"
                                      >
                                          <RefreshCw size={18} />
                                      </button>
                                      <button 
                                        className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                                        title="Settings"
                                      >
                                          <Settings size={18} />
                                      </button>
                                      <button 
                                        onClick={() => handleToggle(integration)}
                                        disabled={connectingId === integration.id}
                                        className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors disabled:opacity-50"
                                      >
                                          {connectingId === integration.id ? 'Disconnecting...' : 'Disconnect'}
                                      </button>
                                  </div>
                              </>
                          ) : (
                              // Unified Connect Button (Locked or Not) -> triggers Upcoming Modal
                              <button 
                                onClick={() => handleToggle(integration)}
                                disabled={connectingId === integration.id}
                                className="px-6 py-2 bg-yellow-400 hover:bg-yellow-500 text-slate-900 text-sm font-bold rounded-lg shadow-sm transition-colors min-w-[100px] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-wait"
                              >
                                  {connectingId === integration.id && <Loader2 size={14} className="animate-spin" />}
                                  {connectingId === integration.id ? 'Connecting...' : 'Connect'}
                              </button>
                          )
                      )}
                  </div>
               </div>
             ))}
          </div>
      </div>
  );

  return (
    <div className="flex flex-col w-full animate-in fade-in zoom-in-95 duration-300 pb-10">
      
      {/* Title Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Integrations</h1>
        <p className="text-slate-500 text-sm mt-1">Connect external services to enhance lead discovery</p>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-6 flex flex-col md:flex-row gap-4">
         <div className="relative min-w-[200px]">
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg px-4 py-2.5 pr-8 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium cursor-pointer hover:bg-slate-100 transition-colors"
            >
               {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <ChevronDown size={16} className="absolute right-3 top-3 text-slate-500 pointer-events-none" />
         </div>
         
         <div className="relative flex-1">
            <Search className="absolute left-3 top-3 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search integrations..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            />
         </div>
      </div>

      {/* Lists */}
      {(connectedList.length === 0 && availableList.length === 0) ? (
          <div className="p-12 text-center bg-white rounded-xl border border-slate-200">
             <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                 <Share2 size={32} />
             </div>
             <h3 className="text-slate-900 font-bold">No integrations found</h3>
             <p className="text-slate-500 text-sm mt-1">Try adjusting your search filters</p>
         </div>
      ) : (
          <>
            {connectedList.length > 0 && renderListSection('Connected Services', connectedList, 'connected')}
            {availableList.length > 0 && renderListSection('Available Connections', availableList, 'available')}
          </>
      )}

      {/* --- MODAL: UPCOMING FEATURE --- */}
      {showUpcomingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center border border-slate-100 dark:border-slate-800 relative">
               <button 
                 onClick={() => setShowUpcomingModal(false)}
                 className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
               >
                   <X size={20} />
               </button>
               
               <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-indigo-600 dark:text-indigo-400 shadow-sm">
                  <Clock size={32} />
               </div>
               
               <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">Coming Soon</h3>
               <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-8">
                   The <span className="font-bold text-slate-800 dark:text-slate-200">{upcomingPlatform}</span> integration is currently under development. We're working hard to bring this feature to you!
               </p>
               
               <button 
                 onClick={() => setShowUpcomingModal(false)}
                 className="w-full py-2.5 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-bold rounded-xl transition-colors shadow-md"
               >
                   Got it
               </button>
            </div>
        </div>
      )}

      {/* --- MODAL: CONNECT ACCOUNT --- */}
      {showConnectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
               <h3 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  {connectStep === 'smtp' && (
                    <button onClick={() => setConnectStep('select')} className="mr-1 text-slate-400 hover:text-slate-600">
                      <ArrowLeft size={20} />
                    </button>
                  )}
                  {connectStep === 'smtp' ? 'Manual SMTP Setup' : 'Connect Email Account'}
               </h3>
               <button 
                  onClick={() => setShowConnectModal(false)} 
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
               >
                 <X size={20} />
               </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
                
                {connectStep === 'select' && (
                  <div className="space-y-4">
                     <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Select your email provider to start sending outreach campaigns.</p>
                     
                     {/* Option 1: Google */}
                     <button 
                       onClick={() => handleOAuthConnect('google')}
                       disabled={isConnecting}
                       className="w-full flex items-center gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:shadow-sm transition-all text-left group"
                     >
                       <div className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center border border-slate-100 shrink-0">
                          {/* Simple Mock Google Icon */}
                          <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                       </div>
                       <div className="flex-1">
                          <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm group-hover:text-indigo-600">Connect Gmail / G-Suite</h4>
                          <p className="text-xs text-slate-500">Secure OAuth 2.0 connection</p>
                       </div>
                       {isConnecting && <Loader2 size={16} className="animate-spin text-slate-400" />}
                     </button>

                     {/* Option 2: Outlook */}
                     <button 
                       onClick={() => handleOAuthConnect('outlook')}
                       disabled={isConnecting}
                       className="w-full flex items-center gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:shadow-sm transition-all text-left group"
                     >
                       <div className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center border border-slate-100 shrink-0">
                          <svg className="w-5 h-5 text-blue-600" viewBox="0 0 24 24" fill="currentColor"><path d="M23 11.69l-7.3-6.11V4.28c0-.66-.54-1.2-1.2-1.2H2.2C1.54 3.08 1 3.62 1 4.28v15.44c0 .66.54 1.2 1.2 1.2h12.3c.66 0 1.2-.54 1.2-1.2v-1.3l7.3-6.11c.27-.22.42-.54.42-.87s-.16-.65-.42-.87zM14.5 18.52H2.2V4.28h12.3v14.24zm7.3-3.64l-6.1-5.11v4.86l6.1 5.11V14.88z"/></svg>
                       </div>
                       <div className="flex-1">
                          <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm group-hover:text-blue-600">Connect Outlook / M365</h4>
                          <p className="text-xs text-slate-500">Secure OAuth 2.0 connection</p>
                       </div>
                       {isConnecting && <Loader2 size={16} className="animate-spin text-slate-400" />}
                     </button>

                     {/* Option 3: SMTP */}
                     <button 
                       onClick={() => setConnectStep('smtp')}
                       disabled={isConnecting}
                       className="w-full flex items-center gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:shadow-sm transition-all text-left group"
                     >
                       <div className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center border border-slate-100 shrink-0 text-slate-500">
                          <Server size={20} />
                       </div>
                       <div className="flex-1">
                          <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm group-hover:text-slate-900">Manual SMTP Setup</h4>
                          <p className="text-xs text-slate-500">Connect any provider via SMTP/IMAP</p>
                       </div>
                     </button>
                  </div>
                )}

                {connectStep === 'smtp' && (
                   <form onSubmit={handleSmtpSubmit} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Email Address</label>
                        <input 
                          type="email" 
                          name="email"
                          required
                          value={smtpData.email}
                          onChange={handleSmtpChange}
                          placeholder="you@company.com"
                          className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4">
                         <div className="col-span-2">
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">SMTP Host</label>
                            <input 
                              type="text" 
                              name="host"
                              required
                              value={smtpData.host}
                              onChange={handleSmtpChange}
                              placeholder="smtp.example.com"
                              className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                         </div>
                         <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Port</label>
                            <input 
                              type="text" 
                              name="port"
                              required
                              value={smtpData.port}
                              onChange={handleSmtpChange}
                              placeholder="587"
                              className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                         </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Password / API Key</label>
                        <input 
                          type="password" 
                          name="password"
                          required
                          value={smtpData.password}
                          onChange={handleSmtpChange}
                          placeholder="••••••••••••"
                          className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                      </div>

                      <div className="pt-2">
                         <div className="bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 p-3 rounded-lg flex gap-2 items-start text-xs leading-relaxed">
                            <ShieldCheck size={14} className="shrink-0 mt-0.5" />
                            Use an App Password if you have 2FA enabled on your provider.
                         </div>
                      </div>

                      <div className="pt-4 flex justify-end gap-3">
                         <button 
                           type="button"
                           onClick={() => setConnectStep('select')}
                           className="px-4 py-2 text-sm font-bold text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
                         >
                           Back
                         </button>
                         <button 
                           type="submit"
                           disabled={isConnecting}
                           className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-lg shadow-sm flex items-center gap-2 disabled:opacity-50"
                         >
                            {isConnecting ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
                            Connect Account
                         </button>
                      </div>
                   </form>
                )}

            </div>
          </div>
        </div>
      )}

      {/* --- MODAL: MANAGE OUTREACH DASHBOARD --- */}
      {showManageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-900 w-full max-w-5xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col h-[85vh] overflow-hidden">
               
               {/* Modal Header */}
               <div className="flex justify-between items-center p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900">
                  <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                          <Mail size={20} />
                      </div>
                      <div>
                          <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100">Outreach Configuration</h3>
                          <p className="text-xs text-slate-500">Manage connected email accounts and global sending settings</p>
                      </div>
                  </div>
                  <button 
                    onClick={() => setShowManageModal(false)}
                    className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                  >
                    <X size={20} />
                  </button>
               </div>

               {/* Dashboard Body */}
               <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 p-6 md:p-8">
                   
                   <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                       
                       {/* LEFT COLUMN: Accounts List */}
                       <div className="space-y-4">
                           <div className="flex items-center justify-between mb-2">
                               <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Accounts</h4>
                               <span className="bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] px-2 py-0.5 rounded-full font-bold">1/3 Seats</span>
                           </div>

                           {/* Connected Account Card */}
                           <div className="bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-900 rounded-xl p-4 shadow-sm relative group overflow-hidden">
                               <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-indigo-50 to-transparent dark:from-indigo-900/20 -mr-4 -mt-4 rounded-bl-full"></div>
                               
                               <div className="flex justify-between items-start mb-3 relative z-10">
                                   <div className="flex items-center gap-3">
                                       <div className="w-10 h-10 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center p-2">
                                           {/* Google Icon Mock */}
                                           <svg viewBox="0 0 24 24" className="w-full h-full"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                                       </div>
                                       <div>
                                           <h5 className="font-bold text-slate-800 dark:text-slate-100 text-sm">{userProfile.email || 'demo@zakvibe.com'}</h5>
                                           <span className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100 w-fit mt-0.5">
                                               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div> Connected
                                           </span>
                                       </div>
                                   </div>
                                   <div className="flex gap-1">
                                       <button className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-lg hover:bg-slate-50 transition-colors" title="Reconnect">
                                           <RefreshCw size={14} />
                                       </button>
                                       <button className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-slate-50 transition-colors" title="Disconnect">
                                           <Trash2 size={14} />
                                       </button>
                                   </div>
                               </div>

                               <div className="grid grid-cols-2 gap-2 text-center mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                                   <div>
                                       <p className="text-[10px] text-slate-400 font-bold uppercase">Today</p>
                                       <p className="text-sm font-bold text-slate-800 dark:text-slate-200">45 <span className="text-slate-400 font-normal">/ 500</span></p>
                                   </div>
                                   <div>
                                       <p className="text-[10px] text-slate-400 font-bold uppercase">Health</p>
                                       <p className="text-sm font-bold text-emerald-500">98%</p>
                                   </div>
                               </div>
                           </div>

                           {/* Add New Account Button */}
                           <button 
                             onClick={() => { setShowManageModal(false); setShowConnectModal(true); setConnectStep('select'); }}
                             className="w-full py-4 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl flex items-center justify-center gap-2 text-sm font-bold text-slate-500 hover:text-indigo-600 hover:border-indigo-300 hover:bg-white dark:hover:bg-slate-800 transition-all group"
                           >
                               <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                                   <Plus size={14} />
                               </div>
                               Connect Another Account
                           </button>
                       </div>

                       {/* CENTER/RIGHT: Controls & Monitoring */}
                       <div className="lg:col-span-2 space-y-6">
                           
                           {/* Quick Stats Row */}
                           <div className="grid grid-cols-3 gap-4">
                               <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
                                   <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-lg">
                                       <Activity size={20} />
                                   </div>
                                   <div>
                                       <p className="text-xs text-slate-500 font-bold uppercase">System Status</p>
                                       <p className="text-sm font-bold text-slate-800 dark:text-slate-100">Optimal</p>
                                   </div>
                               </div>
                               <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
                                   <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-lg">
                                       <BarChart size={20} />
                                   </div>
                                   <div>
                                       <p className="text-xs text-slate-500 font-bold uppercase">Avg Reply Rate</p>
                                       <p className="text-sm font-bold text-slate-800 dark:text-slate-100">12.4%</p>
                                   </div>
                               </div>
                               <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
                                   <div className="p-2 bg-amber-100 dark:bg-amber-900/30 text-amber-600 rounded-lg">
                                       <ShieldCheck size={20} />
                                   </div>
                                   <div>
                                       <p className="text-xs text-slate-500 font-bold uppercase">Spam Score</p>
                                       <p className="text-sm font-bold text-slate-800 dark:text-slate-100">Low (0.5)</p>
                                   </div>
                               </div>
                           </div>

                           {/* Detailed Settings Panel */}
                           <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                               <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 flex justify-between items-center">
                                   <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Global Sending Configuration</h4>
                                   <button className="text-xs font-bold text-indigo-600 hover:underline">Reset to Default</button>
                               </div>
                               
                               <div className="p-6 space-y-6">
                                   
                                   {/* Tracking Toggles */}
                                   <div className="flex items-center justify-between">
                                       <div className="flex gap-3">
                                           <div className="mt-1"><Globe size={18} className="text-slate-400" /></div>
                                           <div>
                                               <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Open & Click Tracking</p>
                                               <p className="text-xs text-slate-500">Track when leads open emails or click links.</p>
                                           </div>
                                       </div>
                                       <label className="relative inline-flex items-center cursor-pointer">
                                          <input type="checkbox" className="sr-only peer" defaultChecked />
                                          <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                                       </label>
                                   </div>

                                   {/* Warmup Toggle */}
                                   <div className="flex items-center justify-between">
                                       <div className="flex gap-3">
                                           <div className="mt-1"><Zap size={18} className="text-amber-500" /></div>
                                           <div>
                                               <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Auto-Warmup</p>
                                               <p className="text-xs text-slate-500">Automatically send and reply to emails to improve deliverability.</p>
                                           </div>
                                       </div>
                                       <label className="relative inline-flex items-center cursor-pointer">
                                          <input type="checkbox" className="sr-only peer" defaultChecked />
                                          <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                                       </label>
                                   </div>

                                   {/* Safety Limits */}
                                   <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                                       <div className="flex justify-between mb-2">
                                           <span className="text-xs font-bold text-slate-500 uppercase">Daily Sending Limit</span>
                                           <span className="text-xs font-bold text-indigo-600">500 emails / day</span>
                                       </div>
                                       <div className="w-full bg-slate-100 rounded-full h-2">
                                           <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '70%' }}></div>
                                       </div>
                                       <p className="text-xs text-slate-400 mt-2 flex items-center gap-1">
                                           <ShieldCheck size={12} /> Recommended limit to avoid spam filters.
                                       </p>
                                   </div>

                               </div>
                           </div>

                           {/* Error Logs (Empty State for Demo) */}
                           <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 text-center">
                               <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-3">
                                   <AlertTriangle size={18} className="text-slate-400" />
                               </div>
                               <h5 className="text-sm font-bold text-slate-800 dark:text-slate-200">No Recent Errors</h5>
                               <p className="text-xs text-slate-500">Your email connection is stable and healthy.</p>
                           </div>

                       </div>
                   </div>

               </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default Integrations;
