
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Search, 
  RotateCcw, 
  Youtube, 
  Filter, 
  Sparkles, 
  Send,
  MapPin,
  ExternalLink,
  X,
  Globe,
  Twitter,
  ChevronDown,
  Users,
  Eye,
  BarChart3,
  ThumbsUp,
  MoreVertical,
  CheckCircle2,
  Coins,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { Channel } from '../types';
import { useAppContext } from '../context/AppContext';
import { api } from '../services/api';
import { generateOutreachMessage } from '../services/geminiService';
import { COUNTRIES, INDUSTRIES } from '../constants';
import OutreachModal from './OutreachModal';

// --- PROFESSIONAL DROPDOWN ---
interface CustomDropdownProps {
  label: string;
  options: string[];
  value: string;
  onChange: (val: string) => void;
  placeholder: string;
  searchable?: boolean;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({ label, options, value, onChange, placeholder, searchable = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filterText, setFilterText] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredOptions = options.filter(opt => 
    opt.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div className="space-y-1.5" ref={dropdownRef}>
      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{label}</label>
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full text-left px-3 py-2 rounded-md border text-sm font-medium flex justify-between items-center transition-all shadow-sm ${
            isOpen 
              ? 'border-indigo-500 ring-1 ring-indigo-500 bg-white' 
              : 'border-slate-300 bg-white hover:border-slate-400'
          }`}
        >
          <span className={`truncate ${value ? 'text-slate-900' : 'text-slate-400'}`}>
            {value || placeholder}
          </span>
          <ChevronDown size={14} className="text-slate-400" />
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 w-full mt-1 bg-white border border-slate-200 rounded-md shadow-lg z-50 max-h-60 overflow-hidden flex flex-col">
            {searchable && (
              <div className="p-2 border-b border-slate-100 sticky top-0 bg-white">
                <input
                  type="text"
                  value={filterText}
                  onChange={(e) => setFilterText(e.target.value)}
                  placeholder="Filter..."
                  className="w-full px-2 py-1 text-xs bg-slate-50 border border-slate-200 rounded focus:outline-none focus:border-indigo-500"
                  autoFocus
                />
              </div>
            )}
            <div className="overflow-y-auto flex-1 p-1">
              {filteredOptions.length > 0 ? (
                filteredOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => { onChange(opt); setIsOpen(false); setFilterText(''); }}
                    className={`w-full text-left px-3 py-1.5 rounded text-sm transition-colors ${
                      value === opt 
                        ? 'bg-indigo-50 text-indigo-700 font-semibold' 
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {opt}
                  </button>
                ))
              ) : (
                <div className="p-3 text-center text-xs text-slate-400">No matches</div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// --- OUT OF CREDITS MODAL ---
const OutOfCreditsModal = ({ isOpen, onClose, onUpgrade, platform }: any) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-[400px] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 relative">
         <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"><X size={20} /></button>
         <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-4">
                <AlertCircle size={32} className="text-red-500" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">Credits Exhausted!</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                You have run out of <span className="font-bold">{platform}</span> credits. To continue discovering high-quality leads, please upgrade your plan.
            </p>
            <button
                onClick={onUpgrade}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-colors shadow-lg shadow-indigo-200 dark:shadow-none"
            >
                Upgrade Plan Now
            </button>
         </div>
      </div>
    </div>
  )
};

interface YouTubeDiscoveryProps {
  onNavigate?: (page: string, params?: any) => void;
}

const YouTubeDiscovery: React.FC<YouTubeDiscoveryProps> = ({ onNavigate }) => {
  const { addLead, userProfile, refreshData } = useAppContext();
  
  // State
  const [channels, setChannels] = useState<Channel[]>([]);
  const [selectedChannel, setSelectedChannel] = useState<Channel | null>(null);
  const [loading, setLoading] = useState(false);
  const [showOutreachModal, setShowOutreachModal] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  
  // Credit Modal State
  const [showCreditModal, setShowCreditModal] = useState(false);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  
  // AI State
  const [generatedMessage, setGeneratedMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const performSearch = useCallback(async () => {
    if (!searchQuery && !selectedCountry && !selectedIndustry) return;

    setLoading(true);
    setHasSearched(true);
    try {
      const results = await api.discovery.searchChannels({
        query: searchQuery,
        industry: selectedIndustry,
        country: selectedCountry
      });
      setChannels(results);
      setToast("-5 Credits Deducted");
      refreshData();
      setTimeout(() => setToast(null), 3000);
    } catch (err: any) {
      if (err.message === "INSUFFICIENT_CREDITS") {
          setShowCreditModal(true);
      } else {
          console.error(err);
      }
    } finally {
      setLoading(false);
    }
  }, [searchQuery, selectedCountry, selectedIndustry]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCountry('');
    setSelectedIndustry('');
    setChannels([]);
    setHasSearched(false);
    setSelectedChannel(null);
    setGeneratedMessage('');
  };

  const saveAsLead = () => {
    if (!selectedChannel) return;
    addLead({
      name: selectedChannel.name,
      description: selectedChannel.description || `YouTube Channel - ${selectedChannel.category}`,
      location: selectedChannel.location || selectedCountry || 'Global',
      source: 'youtube',
      score: selectedChannel.opportunityScore,
      risk: selectedChannel.riskScore > 50 ? 'high' : 'low',
      initials: selectedChannel.initials,
      avatarColor: selectedChannel.avatarColor
    });
    setShowOutreachModal(true);
  };

  const generateOutreach = async () => {
    if (!selectedChannel) return;
    setIsGenerating(true);
    try {
      const context = `Latest Video: "${selectedChannel.latestVideo}". Engagement Rate: ${selectedChannel.engagementRate}`;
      const message = await generateOutreachMessage(
        selectedChannel.name,
        selectedChannel.category,
        context,
        'youtube'
      );
      setGeneratedMessage(message);
    } catch (e) {
      console.error("AI Generation Error:", e);
      setGeneratedMessage("Error generating message.");
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    setGeneratedMessage('');
  }, [selectedChannel]);

  const handleUpgrade = () => {
      setShowCreditModal(false);
      if (onNavigate) onNavigate('settings', 'billing');
  };

  return (
    <>
      <div className="flex h-full w-full overflow-hidden bg-white dark:bg-slate-950 relative">
        
        {/* Toast */}
        {toast && (
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-50 animate-in slide-in-from-top-5 duration-300">
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl border bg-emerald-600 text-white border-emerald-500">
                    <CheckCircle2 size={20} />
                    <span className="font-bold text-sm">{toast}</span>
                </div>
            </div>
        )}

        {/* 1. SIDEBAR FILTER PANEL */}
        <div className="w-80 flex-shrink-0 flex flex-col border-r border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 z-20">
            <div className="p-5 border-b border-slate-200 dark:border-slate-800">
                <div className="flex justify-between items-center mb-3">
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                        <Filter size={14} /> Search Criteria
                    </h3>
                    {hasSearched && (
                        <button onClick={resetFilters} className="text-xs text-indigo-600 hover:text-indigo-800 font-medium">
                            Reset
                        </button>
                    )}
                </div>
                
                {/* Credit Badge */}
                <div className="flex items-center gap-2 bg-red-600 text-white px-3 py-2 rounded-lg font-bold text-xs shadow-sm border border-red-500">
                    <Coins size={14} />
                    <span>YouTube Credits: {userProfile.credits?.youtube ?? 0}/50</span>
                </div>
            </div>

            <div className="flex-1 p-5 overflow-y-auto space-y-6">
                <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Keywords</label>
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 text-slate-400" size={14} />
                        <input 
                            type="text" 
                            placeholder="e.g. Gaming, Tech Review"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                        />
                    </div>
                </div>

                <CustomDropdown 
                    label="Target Country"
                    options={COUNTRIES}
                    value={selectedCountry}
                    onChange={setSelectedCountry}
                    placeholder="Select Country"
                    searchable={true}
                />

                <CustomDropdown 
                    label="Industry Niche"
                    options={INDUSTRIES}
                    value={selectedIndustry}
                    onChange={setSelectedIndustry}
                    placeholder="Select Industry"
                />

                <div className="pt-2">
                    <button 
                        onClick={performSearch}
                        disabled={loading || (!searchQuery && !selectedCountry && !selectedIndustry)}
                        className="w-full py-3 bg-red-500 hover:bg-red-600 text-white text-sm font-bold rounded-xl shadow-lg shadow-red-100 dark:shadow-none transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {loading ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />}
                        RUN SEARCH
                    </button>
                    <p className="text-xs text-slate-400 text-center mt-3">
                        Refine filters to narrow down results
                    </p>
                </div>
            </div>
        </div>

        {/* 2. RESULTS TABLE AREA */}
        <div className="flex-1 bg-white dark:bg-slate-950 flex flex-col min-w-0 relative">
            {/* Minimal Header */}
            <div className="h-12 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 bg-white dark:bg-slate-900 sticky top-0 z-10">
                <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Results</span>
                    {channels.length > 0 && <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-xs font-bold border border-slate-200">{channels.length}</span>}
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-400">Sort by:</span>
                    <select className="text-xs font-bold text-slate-700 bg-transparent outline-none cursor-pointer">
                        <option>Relevance</option>
                        <option>Subscribers</option>
                        <option>Views</option>
                    </select>
                </div>
            </div>

            <div className="flex-1 overflow-auto bg-slate-50/50 dark:bg-slate-950">
                {loading ? (
                    <div className="flex flex-col items-center justify-center h-full">
                        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-3"></div>
                        <p className="text-xs text-slate-500 uppercase tracking-wide font-bold">Scanning...</p>
                    </div>
                ) : !hasSearched ? (
                    <div className="flex flex-col items-center justify-center h-full text-center p-10">
                        <div className="w-24 h-24 bg-red-50 dark:bg-red-900/10 rounded-full flex items-center justify-center mb-6">
                            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center text-red-500 shadow-sm">
                                <Search size={32} />
                            </div>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">No search active</h3>
                        <p className="text-sm text-slate-500 max-w-xs mx-auto leading-relaxed">
                            Enter keywords or select filters to begin discovery.
                        </p>
                    </div>
                ) : channels.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center p-10">
                        <p className="text-sm font-medium text-slate-900">No channels found</p>
                        <p className="text-xs text-slate-500 mt-1">Try broadening your search criteria.</p>
                    </div>
                ) : (
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-50 dark:bg-slate-900 sticky top-0 shadow-sm z-10">
                            <tr>
                                <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">Channel</th>
                                <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">Category</th>
                                <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200 text-right">Subscribers</th>
                                <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200 text-right">Avg. Views</th>
                                <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200 text-right">Engagement</th>
                                <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200 w-10"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 bg-white dark:bg-slate-900">
                            {channels.map((channel) => (
                                <tr 
                                    key={channel.id}
                                    onClick={() => setSelectedChannel(channel)}
                                    className={`hover:bg-slate-50 cursor-pointer transition-colors group ${selectedChannel?.id === channel.id ? 'bg-indigo-50/50' : ''}`}
                                >
                                    <td className="px-6 py-3">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-8 h-8 rounded-full ${channel.avatarColor} flex items-center justify-center text-white text-xs font-bold`}>
                                                {channel.initials}
                                            </div>
                                            <div className="min-w-0">
                                                <div className="text-sm font-bold text-slate-900 truncate">{channel.name}</div>
                                                <div className="text-[10px] text-slate-500 truncate">{channel.location || 'Global'}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-3">
                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
                                            {channel.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-3 text-right text-sm font-medium text-slate-700 tabular-nums">
                                        {channel.subscribers}
                                    </td>
                                    <td className="px-6 py-3 text-right text-sm font-medium text-slate-700 tabular-nums">
                                        {channel.avgViews}
                                    </td>
                                    <td className="px-6 py-3 text-right">
                                        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                                            {channel.engagementRate}
                                        </span>
                                    </td>
                                    <td className="px-6 py-3 text-center text-slate-400 group-hover:text-slate-600">
                                        <MoreVertical size={16} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>

        {/* 3. DETAILS INSPECTOR */}
        <div className={`w-96 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col shrink-0 transition-transform duration-300 ease-in-out absolute right-0 inset-y-0 shadow-2xl z-30 ${selectedChannel ? 'translate-x-0' : 'translate-x-full'}`}>
            {selectedChannel ? (
                <>
                    <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-slate-50/50">
                        <h3 className="font-bold text-slate-800 text-sm">Channel Profile</h3>
                        <button onClick={() => setSelectedChannel(null)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        {/* Profile Header */}
                        <div className="flex flex-col items-center text-center pb-6 border-b border-slate-100">
                            <div className={`w-20 h-20 rounded-full ${selectedChannel.avatarColor} flex items-center justify-center text-white text-2xl font-bold shadow-md mb-4`}>
                                {selectedChannel.initials}
                            </div>
                            <h2 className="text-xl font-bold text-slate-900 mb-1">{selectedChannel.name}</h2>
                            <p className="text-sm text-slate-500 mb-4">{selectedChannel.location} • {channelLink(selectedChannel.website)}</p>
                            
                            <div className="flex gap-2">
                                <SocialButton icon={Youtube} />
                                <SocialButton icon={Twitter} />
                                <SocialButton icon={Globe} />
                            </div>
                        </div>

                        {/* Key Metrics Grid */}
                        <div className="grid grid-cols-2 gap-3">
                            <MetricBox label="Subscribers" value={selectedChannel.subscribers} icon={Users} />
                            <MetricBox label="Avg Views" value={selectedChannel.avgViews} icon={Eye} />
                            <MetricBox label="Uploads/Wk" value={selectedChannel.uploadsPerWeek.toString()} icon={BarChart3} />
                            <MetricBox label="Engagement" value={selectedChannel.engagementRate} icon={ThumbsUp} highlight />
                        </div>

                        {/* Opportunity Score */}
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                            <div className="flex justify-between items-end mb-2">
                                <span className="text-xs font-bold text-slate-500 uppercase">Opportunity Score</span>
                                <span className="text-xl font-bold text-emerald-600">{selectedChannel.opportunityScore}/100</span>
                            </div>
                            <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                                <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${selectedChannel.opportunityScore}%` }}></div>
                            </div>
                        </div>

                        {/* AI Insight */}
                        <div className="border border-indigo-100 bg-indigo-50/50 rounded-xl p-4">
                            <div className="flex items-center gap-2 mb-3">
                                <Sparkles size={14} className="text-indigo-600" />
                                <h4 className="text-xs font-bold text-indigo-900 uppercase">ZakVibe AI Outreach Draft</h4>
                            </div>
                            
                            {generatedMessage ? (
                                <div className="bg-white p-3 rounded-lg border border-indigo-100 text-sm text-slate-700 italic shadow-sm">
                                    "{generatedMessage}"
                                </div>
                            ) : (
                                <p className="text-xs text-slate-500 mb-3">Generate a personalized pitch based on channel content.</p>
                            )}
                            
                            <button 
                                onClick={generateOutreach}
                                disabled={isGenerating}
                                className="w-full mt-3 py-2 bg-white border border-indigo-200 text-indigo-700 text-xs font-bold rounded-lg hover:bg-indigo-50 transition-colors"
                            >
                                {isGenerating ? 'Generating...' : 'Generate Draft'}
                            </button>
                        </div>
                    </div>

                    <div className="p-4 border-t border-slate-100 bg-white">
                        <button 
                            onClick={saveAsLead}
                            className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold rounded-xl shadow-md flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                        >
                            <Send size={16} /> Save & Outreach
                        </button>
                    </div>
                </>
            ) : null}
        </div>
      </div>
      
      {selectedChannel && (
          <OutreachModal 
             isOpen={showOutreachModal}
             onClose={() => setShowOutreachModal(false)}
             recipientName={selectedChannel.name}
             industry={selectedChannel.category}
             contextData={`Engagement: ${selectedChannel.engagementRate}. Latest Video: ${selectedChannel.latestVideo}`}
             type="youtube"
          />
      )}

      <OutOfCreditsModal 
        isOpen={showCreditModal}
        onClose={() => setShowCreditModal(false)}
        onUpgrade={handleUpgrade}
        platform="YouTube"
      />
    </>
  );
};

// Sub-components for cleaner code
const MetricBox = ({ label, value, icon: Icon, highlight = false }: { label: string, value: string, icon: any, highlight?: boolean }) => (
    <div className={`p-3 rounded-lg border flex flex-col justify-center ${highlight ? 'bg-emerald-50 border-emerald-100' : 'bg-white border-slate-100'}`}>
        <div className="flex items-center gap-1.5 mb-1 text-slate-400">
            <Icon size={12} />
            <span className="text-[10px] font-bold uppercase">{label}</span>
        </div>
        <span className={`text-lg font-bold ${highlight ? 'text-emerald-700' : 'text-slate-800'}`}>{value}</span>
    </div>
);

const SocialButton = ({ icon: Icon }: { icon: any }) => (
    <button className="p-2 bg-slate-50 border border-slate-200 rounded-full text-slate-500 hover:text-indigo-600 hover:border-indigo-200 transition-all">
        <Icon size={16} />
    </button>
);

const channelLink = (url?: string) => {
    if(!url) return null;
    try { return new URL(url).hostname.replace('www.', ''); } catch { return 'Website'; }
};

export default YouTubeDiscovery;
