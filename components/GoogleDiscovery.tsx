
import React, { useState, useCallback } from 'react';
import { 
  Search, 
  RotateCcw, 
  MapPin, 
  ChevronDown,
  Briefcase,
  Settings,
  Star, 
  Globe, 
  Phone, 
  CheckCircle2, 
  MoreHorizontal, 
  Download,
  Filter,
  Loader2,
  Users,
  ExternalLink,
  Coins,
  AlertCircle,
  X
} from 'lucide-react';
import { CompanyResult } from '../types';
import { useAppContext } from '../context/AppContext';
import { api } from '../services/api';
import { COUNTRIES, INDUSTRIES } from '../constants';
import OutreachModal from './OutreachModal';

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

interface GoogleDiscoveryProps {
  onNavigate?: (page: string, params?: any) => void;
}

const GoogleDiscovery: React.FC<GoogleDiscoveryProps> = ({ onNavigate }) => {
  const { addLead, userProfile, refreshData } = useAppContext();
  
  // Data State
  const [companies, setCompanies] = useState<CompanyResult[]>([]);
  const [selectedCompany, setSelectedCompany] = useState<CompanyResult | null>(null);
  
  // UI State
  const [loading, setLoading] = useState(false);
  const [showOutreachModal, setShowOutreachModal] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [showCreditModal, setShowCreditModal] = useState(false);
  
  // Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  // Advanced Config
  const [maxLeads, setMaxLeads] = useState<number>(50);
  const [pageLimit, setPageLimit] = useState<number>(1);
  const [renderJs, setRenderJs] = useState<boolean>(false);

  // Progress Simulation State
  const [progress, setProgress] = useState(0);
  const [progressText, setProgressText] = useState('');

  // --- ACTIONS ---

  const performSearch = useCallback(async () => {
    // Basic validation
    if (!searchQuery && !selectedCountry && !selectedIndustry) return;

    setLoading(true);
    setHasSearched(true);
    setCompanies([]);
    
    // Start Progress Simulation
    setProgress(0);
    setProgressText('Initializing scraper...');
    
    const progressInterval = setInterval(() => {
        setProgress(prev => {
            const increment = Math.max(1, (95 - prev) / 10); 
            const next = prev + increment;
            return next > 95 ? 95 : next;
        });
        
        const msgs = [
            `Scraping Google Page ${Math.floor(Math.random() * pageLimit) + 1} of ${pageLimit}...`,
            'Extracting business contact details...',
            'Verifying email addresses and phone numbers...',
            `Found ${Math.floor(Math.random() * 50) + 10} potential leads...`
        ];
        setProgressText(msgs[Math.floor(Math.random() * msgs.length)]);
    }, 600);

    try {
      const results = await api.discovery.searchCompanies({
        query: searchQuery,
        industry: selectedIndustry,
        country: selectedCountry,
        config: { maxResults: maxLeads, pageLimit, renderJs }
      });
      
      clearInterval(progressInterval);
      setProgress(100);
      setProgressText(`Complete. Found ${results.length} leads.`);
      
      setTimeout(() => {
          setCompanies(results);
          setLoading(false);
          setToast("-5 Credits Deducted");
          refreshData();
          setTimeout(() => setToast(null), 3000);
      }, 500);

    } catch (err: any) {
      clearInterval(progressInterval);
      setLoading(false);
      setProgress(0);
      
      if (err.message === "INSUFFICIENT_CREDITS") {
          setShowCreditModal(true);
      } else {
          console.error(err);
          setProgressText('Error occurred during scraping.');
      }
    }
  }, [searchQuery, selectedCountry, selectedIndustry, maxLeads, pageLimit, renderJs]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCountry('');
    setSelectedIndustry('');
    setCompanies([]);
    setHasSearched(false);
    setProgress(0);
    setProgressText('');
  };

  const handleExport = () => {
    if (companies.length === 0) return;
    
    const headers = ["Name", "Industry", "Location", "Website", "Email", "Phone", "Employees", "Revenue"];
    const csvContent = [
        headers.join(","),
        ...companies.map(c => [
            `"${c.name}"`,
            `"${c.industry}"`,
            `"${c.location}"`,
            `"${c.website}"`,
            `"${c.email}"`,
            `"${c.phone || ''}"`,
            `"${c.employees}"`,
            `"${c.revenue}"`
        ].join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `google_leads_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const saveAsLead = (company: CompanyResult) => {
    addLead({
      name: company.name,
      description: company.description,
      location: company.location,
      source: 'google',
      score: company.opportunityScore,
      risk: company.riskScore > 50 ? 'high' : 'low',
      email: company.email,
      initials: company.initials,
      avatarColor: company.avatarColor
    });
    // Optional: Visual feedback could be added here
  };

  const handleUpgrade = () => {
      setShowCreditModal(false);
      if (onNavigate) onNavigate('settings', 'billing');
  };

  // --- RENDER HELPERS ---

  const renderStars = (rating: number) => (
      <div className="flex items-center gap-1">
          <span className="font-semibold text-slate-700 dark:text-slate-300 text-sm">{rating.toFixed(1)}</span>
          <Star size={12} className="text-amber-400 fill-amber-400" />
      </div>
  );

  return (
    <div className="flex h-full bg-white dark:bg-slate-950 animate-in fade-in duration-300 relative">
      
      {/* Toast */}
      {toast && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-50 animate-in slide-in-from-top-5 duration-300">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl border bg-emerald-600 text-white border-emerald-500">
            <CheckCircle2 size={20} />
            <span className="font-bold text-sm">{toast}</span>
          </div>
        </div>
      )}

      {/* LEFT SIDEBAR: SEARCH CRITERIA */}
      <div className="w-80 flex-shrink-0 flex flex-col border-r border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
        <div className="p-5 border-b border-slate-200 dark:border-slate-800">
          <h2 className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <Filter size={18} className="text-indigo-600" /> Search Criteria
          </h2>
          <p className="text-xs text-slate-500 mt-1">Define your target audience</p>
          
          {/* Credit Badge */}
          <div className="mt-4 flex items-center gap-2 bg-emerald-600 text-white px-3 py-2 rounded-lg font-bold text-xs shadow-sm border border-emerald-500">
              <Coins size={14} />
              <span>Google Credits: {userProfile.credits?.google ?? 0}/50</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {/* Keywords Section */}
            <div className="space-y-3">
               <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                 Keywords
               </label>
               <div className="relative">
                 <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
                 <input 
                    type="text" 
                    placeholder="e.g. Software Company"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && performSearch()}
                    className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md text-sm shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                 />
               </div>
            </div>

            {/* Targeting Section */}
            <div className="space-y-3">
               <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                 Targeting
               </label>
               
               <div className="space-y-1">
                  <label className="text-xs text-slate-500">Location</label>
                  <div className="relative">
                      <select 
                        value={selectedCountry}
                        onChange={(e) => setSelectedCountry(e.target.value)}
                        className="w-full pl-3 pr-8 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md text-sm shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none appearance-none cursor-pointer"
                      >
                          <option value="">Select Country</option>
                          {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                      <MapPin className="absolute right-2.5 top-2.5 text-slate-400 pointer-events-none" size={14} />
                  </div>
               </div>

               <div className="space-y-1">
                  <label className="text-xs text-slate-500">Industry</label>
                  <div className="relative">
                      <select 
                        value={selectedIndustry}
                        onChange={(e) => setSelectedIndustry(e.target.value)}
                        className="w-full pl-3 pr-8 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md text-sm shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none appearance-none cursor-pointer"
                      >
                          <option value="">Select Industry</option>
                          {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                      </select>
                      <Briefcase className="absolute right-2.5 top-2.5 text-slate-400 pointer-events-none" size={14} />
                  </div>
               </div>
            </div>

            {/* Advanced Toggle */}
            <div className="pt-2">
                <button 
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-indigo-600 transition-colors"
                >
                  <Settings size={14} /> 
                  {showAdvanced ? 'Hide Advanced Settings' : 'Show Advanced Settings'}
                </button>

                {showAdvanced && (
                  <div className="mt-4 p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md space-y-4 animate-in slide-in-from-top-2">
                      <div>
                          <label className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                             <span>Max Results</span>
                             <span className="font-bold">{maxLeads}</span>
                          </label>
                          <input 
                            type="range" 
                            min="10" max="200" step="10"
                            value={maxLeads}
                            onChange={(e) => setMaxLeads(Number(e.target.value))}
                            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                          />
                      </div>
                      <div className="flex items-center justify-between">
                          <label className="text-xs font-medium text-slate-600 dark:text-slate-300">JS Rendering</label>
                          <button 
                              onClick={() => setRenderJs(!renderJs)}
                              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none ${renderJs ? 'bg-indigo-600' : 'bg-slate-300'}`}
                          >
                              <span className={`inline-block w-3 h-3 transform bg-white rounded-full transition-transform ${renderJs ? 'translate-x-5' : 'translate-x-1'}`} />
                          </button>
                      </div>
                  </div>
                )}
            </div>
        </div>

        {/* Footer Actions */}
        <div className="p-5 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
           <button 
              onClick={performSearch}
              disabled={loading || (!searchQuery && !selectedCountry && !selectedIndustry)}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-md shadow-sm transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
           >
              {loading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
              {loading ? 'Searching...' : 'Run Search'}
           </button>
           <button 
              onClick={resetFilters}
              disabled={loading}
              className="w-full mt-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 text-sm font-medium rounded-md hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-2"
           >
              <RotateCcw size={14} /> Reset
           </button>
        </div>
      </div>

      {/* RIGHT PANE: RESULTS AREA */}
      <div className="flex-1 flex flex-col min-w-0 bg-white dark:bg-slate-950">
         
         {/* Toolbar */}
         <div className="h-16 border-b border-slate-200 dark:border-slate-800 px-6 flex items-center justify-between bg-white dark:bg-slate-900 sticky top-0 z-10">
            <div className="flex items-center gap-4">
               <h1 className="text-lg font-bold text-slate-800 dark:text-slate-100">Search Results</h1>
               {hasSearched && (
                 <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2.5 py-0.5 rounded-full text-xs font-bold border border-slate-200 dark:border-slate-700">
                    {companies.length} Records
                 </span>
               )}
            </div>
            
            <div className="flex items-center gap-2">
               <button 
                onClick={handleExport}
                disabled={companies.length === 0}
                className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
               >
                  <Download size={14} /> Export
               </button>
               <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div>
               <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium">Sort by:</span>
                  <select className="bg-transparent font-bold text-slate-700 dark:text-slate-300 outline-none cursor-pointer">
                     <option>Relevance</option>
                     <option>Date Added</option>
                     <option>Name</option>
                  </select>
               </div>
            </div>
         </div>

         {/* Main Content */}
         <div className="flex-1 overflow-auto bg-slate-50 dark:bg-slate-950 relative">
            
            {/* Loading / Progress Indicator */}
            {(loading || progress > 0) && progress < 100 && (
                <div className="absolute top-0 left-0 w-full z-20">
                    <div className="h-1 bg-indigo-100 dark:bg-indigo-900/30 w-full overflow-hidden">
                        <div 
                          className="h-full bg-indigo-600 transition-all duration-300 ease-out"
                          style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                    <div className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 text-center shadow-sm">
                        {progressText}
                    </div>
                </div>
            )}

            {!hasSearched && !loading ? (
                <div className="flex flex-col items-center justify-center h-full text-center p-8">
                   <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4 border border-slate-200 dark:border-slate-700">
                      <Search size={32} className="text-slate-400" />
                   </div>
                   <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">No Search Results Yet</h3>
                   <p className="text-sm text-slate-500 max-w-sm mx-auto">
                      Use the filters panel on the left to define your search criteria and find companies.
                   </p>
                </div>
            ) : companies.length === 0 && !loading ? (
                <div className="flex flex-col items-center justify-center h-full text-center p-8">
                   <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
                      <Filter size={24} className="text-slate-400" />
                   </div>
                   <h3 className="font-bold text-slate-900 dark:text-slate-100">No companies found</h3>
                   <p className="text-sm text-slate-500 mt-1">Try adjusting your keywords or location.</p>
                </div>
            ) : (
                <div className="min-w-full inline-block align-middle">
                    <div className="border-b border-slate-200 dark:border-slate-800">
                        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
                            <thead className="bg-slate-50 dark:bg-slate-900 sticky top-0 z-10 shadow-sm">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Company</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Contact</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Metrics</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Details</th>
                                    <th scope="col" className="px-6 py-3 text-right text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Action</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-800">
                                {companies.map((company) => (
                                    <tr key={company.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className={`h-9 w-9 rounded-md flex-shrink-0 flex items-center justify-center text-white text-xs font-bold ${company.avatarColor}`}>
                                                    {company.initials}
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 transition-colors cursor-pointer" onClick={() => setSelectedCompany(company)}>
                                                        {company.name}
                                                    </div>
                                                    <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                                                        <Globe size={10} /> 
                                                        <a href={company.website} target="_blank" rel="noreferrer" className="hover:underline">{company.domain}</a>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex flex-col gap-1">
                                                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                                                    <MapPin size={12} className="text-slate-400" /> {company.location}
                                                </div>
                                                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                                                    <Phone size={12} className="text-slate-400" /> {company.phone || 'N/A'}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex flex-col gap-1">
                                                {company.rating ? renderStars(company.rating) : <span className="text-xs text-slate-400">-</span>}
                                                <span className="text-xs text-slate-500">{company.reviewCount || 0} reviews</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex flex-col gap-1">
                                                 <div className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400">
                                                     <Users size={12} /> {company.employees}
                                                 </div>
                                                 <span className="text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 w-fit">
                                                     {company.industry}
                                                 </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex items-center justify-end gap-2">
                                                <button 
                                                  onClick={() => setSelectedCompany(company)}
                                                  className="text-slate-400 hover:text-indigo-600 p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                                                  title="View Details"
                                                >
                                                    <MoreHorizontal size={16} />
                                                </button>
                                                <button 
                                                  onClick={() => saveAsLead(company)}
                                                  className="flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-indigo-500 hover:text-indigo-600 transition-all shadow-sm"
                                                >
                                                    <CheckCircle2 size={14} /> Save
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
         </div>
      </div>

      {selectedCompany && (
          <OutreachModal 
             isOpen={showOutreachModal || !!selectedCompany}
             onClose={() => { setShowOutreachModal(false); setSelectedCompany(null); }}
             recipientName={selectedCompany.name}
             industry={selectedCompany.industry}
             contextData={`Revenue: ${selectedCompany.revenue}.`}
             type="company"
          />
      )}

      <OutOfCreditsModal 
        isOpen={showCreditModal}
        onClose={() => setShowCreditModal(false)}
        onUpgrade={handleUpgrade}
        platform="Google"
      />
    </div>
  );
};

export default GoogleDiscovery;
