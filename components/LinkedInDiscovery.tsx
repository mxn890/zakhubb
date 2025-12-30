
import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  MapPin, 
  Building2, 
  Users, 
  Briefcase,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Plus,
  Save,
  MoreHorizontal,
  Linkedin,
  Mail,
  Phone,
  CheckCircle2,
  Lock,
  List,
  Sparkles,
  Zap,
  LayoutGrid,
  Download,
  Settings,
  History,
  ArrowUpDown,
  X,
  ExternalLink,
  GraduationCap,
  User,
  Hash,
  TrendingUp,
  Target,
  Cloud,
  DollarSign,
  Banknote,
  Radio,
  MailOpen,
  Trash2,
  FolderPlus,
  Folder,
  AlertCircle,
  Check,
  Send,
  HelpCircle,
  XCircle,
  Bell,
  Award,
  BookOpen,
  Calendar,
  LocateFixed,
  Coins
} from 'lucide-react';
import { LinkedInProfile } from '../types';
import { useAppContext } from '../context/AppContext';
import { api } from '../services/api';
import { AdvancedListFilterPanel } from './AdvancedListFilterPanel';
import OutreachModal from './OutreachModal';

// --- SUB-COMPONENTS ---

const FilterItem = ({ 
  label, 
  icon: Icon, 
  isLocked = false, 
  isBeta = false, 
  isActive = false, 
  onClick 
}: { 
  label: string, 
  icon?: React.ElementType, 
  isLocked?: boolean, 
  isBeta?: boolean, 
  isActive?: boolean,
  onClick?: () => void 
}) => (
  <div 
    onClick={onClick}
    className={`flex items-center justify-between py-2.5 px-3 text-sm cursor-pointer group rounded-lg transition-colors ${
      isActive 
      ? 'bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-semibold' 
      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
    }`}
  >
    <div className="flex items-center gap-3">
      {Icon && <Icon size={16} className={`${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200'}`} />}
      <span className={isActive ? 'font-bold' : 'font-medium'}>{label}</span>
      {isBeta && <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-1.5 py-0.5 rounded">Beta</span>}
    </div>
    {isLocked ? (
      <Lock size={14} className="text-slate-300" />
    ) : (
      isActive ? <ChevronUp size={14} className="text-slate-400" /> : <ChevronDown size={14} className="text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
    )}
  </div>
);

// --- EMPLOYEES FILTER WIDGET ---
const EmployeesFilterWidget = ({
  employeeMode, setEmployeeMode,
  selectedRanges, setSelectedRanges,
  customRange, setCustomRange
}: {
  employeeMode: 'predefined' | 'custom' | 'unknown';
  setEmployeeMode: (val: 'predefined' | 'custom' | 'unknown') => void;
  selectedRanges: string[];
  setSelectedRanges: (val: string[]) => void;
  customRange: { min: string, max: string };
  setCustomRange: (val: { min: string, max: string }) => void;
}) => {
  const [isOpen, setIsOpen] = useState(true);

  const PREDEFINED_RANGES = [
    { label: '1-10', count: '29.0M' },
    { label: '11-20', count: '12.7M' },
    { label: '21-50', count: '19.9M' },
    { label: '51-100', count: '17.0M' },
    { label: '101-200', count: '16.1M' },
    { label: '201-500', count: '22.4M' },
    { label: '501-1000', count: '17.6M' },
    { label: '1001-2000', count: '16.6M' },
    { label: '2001-5000', count: '20.8M' },
    { label: '5001-10000', count: '13.9M' },
    { label: '10001+', count: '50.0M' },
  ];

  const toggleRange = (label: string) => {
    if (selectedRanges.includes(label)) {
      setSelectedRanges(selectedRanges.filter(r => r !== label));
    } else {
      setSelectedRanges([...selectedRanges, label]);
    }
  };

  return (
    <div className="border-b border-slate-100 dark:border-slate-800 pb-2 mb-2">
       {/* Header */}
       <div 
         className="flex items-center justify-between py-2.5 px-3 text-sm cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg transition-colors group"
         onClick={() => setIsOpen(!isOpen)}
       >
          <div className="flex items-center gap-3">
             <Users size={16} className={`text-slate-400 ${isOpen ? 'text-indigo-600 dark:text-indigo-400' : 'group-hover:text-slate-600'}`} />
             <span className={`font-bold ${isOpen ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300'}`}># Employees</span>
          </div>
          <ChevronUp size={14} className={`text-slate-400 transition-transform duration-200 ${isOpen ? '' : 'rotate-180'}`} />
       </div>

       {isOpen && (
         <div className="px-3 pt-2 pb-2 animate-in slide-in-from-top-1 duration-200">
            
            {/* Box Container */}
            <div className="border border-slate-300 dark:border-slate-600 rounded-lg p-0 overflow-hidden bg-white dark:bg-slate-900 mb-3 shadow-sm">
                
                {/* 1. Predefined Range */}
                <div className="p-3">
                    <div 
                        className="flex items-center gap-2 cursor-pointer mb-3 group"
                        onClick={() => setEmployeeMode('predefined')}
                    >
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${employeeMode === 'predefined' ? 'border-indigo-600' : 'border-slate-300 dark:border-slate-500 group-hover:border-slate-400'}`}>
                            {employeeMode === 'predefined' && <div className="w-2 h-2 rounded-full bg-indigo-600" />}
                        </div>
                        <span className="text-sm font-medium text-slate-800 dark:text-slate-200">Predefined Range</span>
                    </div>

                    <div className={`pl-6 transition-all space-y-2 ${employeeMode === 'predefined' ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}>
                        {PREDEFINED_RANGES.map((range) => (
                            <div 
                                key={range.label} 
                                className="flex items-center justify-between cursor-pointer group"
                                onClick={() => toggleRange(range.label)}
                            >
                                <div className="flex items-center gap-2">
                                    <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition-colors ${selectedRanges.includes(range.label) ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 dark:border-slate-500 bg-white dark:bg-slate-800 group-hover:border-slate-400'}`}>
                                        {selectedRanges.includes(range.label) && <Check size={8} className="text-white" />}
                                    </div>
                                    <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">{range.label}</span>
                                </div>
                                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">{range.count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="h-px bg-slate-200 dark:bg-slate-700"></div>

                {/* 2. Custom Range */}
                <div className="p-3">
                    <div 
                        className="flex items-center gap-2 cursor-pointer mb-2 group"
                        onClick={() => setEmployeeMode('custom')}
                    >
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${employeeMode === 'custom' ? 'border-indigo-600' : 'border-slate-300 dark:border-slate-500 group-hover:border-slate-400'}`}>
                            {employeeMode === 'custom' && <div className="w-2 h-2 rounded-full bg-indigo-600" />}
                        </div>
                        <span className="text-sm font-medium text-slate-800 dark:text-slate-200">Custom Range</span>
                    </div>

                    <div className={`pl-6 grid grid-cols-2 gap-2 transition-all ${employeeMode === 'custom' ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}>
                        <div>
                            <input 
                                type="number"
                                placeholder="Min"
                                value={customRange.min}
                                onChange={(e) => setCustomRange({ ...customRange, min: e.target.value })}
                                className="w-full px-2 py-1.5 text-xs border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white dark:bg-slate-800"
                            />
                        </div>
                        <div>
                            <input 
                                type="number"
                                placeholder="Max"
                                value={customRange.max}
                                onChange={(e) => setCustomRange({ ...customRange, max: e.target.value })}
                                className="w-full px-2 py-1.5 text-xs border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white dark:bg-slate-800"
                            />
                        </div>
                    </div>
                </div>

                <div className="h-px bg-slate-200 dark:bg-slate-700"></div>

                {/* 3. Unknown */}
                <div className="p-3">
                    <div 
                        className="flex items-center gap-2 cursor-pointer group"
                        onClick={() => setEmployeeMode('unknown')}
                    >
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${employeeMode === 'unknown' ? 'border-indigo-600' : 'border-slate-300 dark:border-slate-500 group-hover:border-slate-400'}`}>
                            {employeeMode === 'unknown' && <div className="w-2 h-2 rounded-full bg-indigo-600" />}
                        </div>
                        <span className="text-sm font-medium text-slate-800 dark:text-slate-200"># of employees is unknown</span>
                    </div>
                </div>

            </div>
         </div>
       )}
    </div>
  );
};

// --- LOCATION FILTER WIDGET ---
const LocationFilterWidget = ({
  locations, setLocations,
  excludedLocations, setExcludedLocations,
  locationMode, setLocationMode,
  zipRadius, setZipRadius
}: {
  locations: string[];
  setLocations: (val: string[]) => void;
  excludedLocations: string[];
  setExcludedLocations: (val: string[]) => void;
  locationMode: 'region' | 'radius';
  setLocationMode: (val: 'region' | 'radius') => void;
  zipRadius: { zip: string, miles: number };
  setZipRadius: (val: { zip: string, miles: number }) => void;
}) => {
  const [isOpen, setIsOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<'contact' | 'hq'>('contact'); // Sub-tab state
  const [isExcludeOpen, setIsExcludeOpen] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [excludeInputVal, setExcludeInputVal] = useState('');

  const handleAddLocation = (e: React.KeyboardEvent, isExclude: boolean) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (isExclude) {
        if (excludeInputVal.trim() && !excludedLocations.includes(excludeInputVal.trim())) {
          setExcludedLocations([...excludedLocations, excludeInputVal.trim()]);
          setExcludeInputVal('');
        }
      } else {
        if (inputVal.trim() && !locations.includes(inputVal.trim())) {
          setLocations([...locations, inputVal.trim()]);
          setInputVal('');
        }
      }
    }
  };

  const removeLocation = (loc: string, isExclude: boolean) => {
    if (isExclude) {
      setExcludedLocations(excludedLocations.filter(l => l !== loc));
    } else {
      setLocations(locations.filter(l => l !== loc));
    }
  };

  return (
    <div className="border-b border-slate-100 dark:border-slate-800 pb-2 mb-2">
       {/* Header */}
       <div 
         className="flex items-center justify-between py-2.5 px-3 text-sm cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg transition-colors group"
         onClick={() => setIsOpen(!isOpen)}
       >
          <div className="flex items-center gap-3">
             <MapPin size={16} className={`text-slate-400 ${isOpen ? 'text-indigo-600 dark:text-indigo-400' : 'group-hover:text-slate-600'}`} />
             <span className={`font-bold ${isOpen ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300'}`}>Location</span>
          </div>
          <ChevronUp size={14} className={`text-slate-400 transition-transform duration-200 ${isOpen ? '' : 'rotate-180'}`} />
       </div>

       {isOpen && (
         <div className="px-3 pt-2 pb-2 animate-in slide-in-from-top-1 duration-200">
            
            {/* Tabs */}
            <div className="flex border-b border-slate-200 dark:border-slate-700 mb-4">
               <button 
                 onClick={() => setActiveTab('contact')}
                 className={`flex-1 pb-2 text-xs font-bold transition-colors relative ${activeTab === 'contact' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500 hover:text-slate-700'}`}
               >
                 Contact
                 {activeTab === 'contact' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 dark:bg-indigo-400"></div>}
               </button>
               <button 
                 onClick={() => setActiveTab('hq')}
                 className={`flex-1 pb-2 text-xs font-bold transition-colors relative ${activeTab === 'hq' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500 hover:text-slate-700'}`}
               >
                 Account HQ
                 {activeTab === 'hq' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 dark:bg-indigo-400"></div>}
               </button>
            </div>

            {/* Option 1: Select Region */}
            <div className="mb-4">
                <div 
                    className="flex items-center gap-2 cursor-pointer mb-2 group"
                    onClick={() => setLocationMode('region')}
                >
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${locationMode === 'region' ? 'border-indigo-600' : 'border-slate-300 dark:border-slate-500 group-hover:border-slate-400'}`}>
                        {locationMode === 'region' && <div className="w-2 h-2 rounded-full bg-indigo-600" />}
                    </div>
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Select region</span>
                </div>

                {/* Region Input Area */}
                <div className={`pl-6 transition-all ${locationMode === 'region' ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}>
                    <label className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1.5">City / State / Country / ZIP</label>
                    <input 
                        type="text"
                        value={inputVal}
                        onChange={(e) => setInputVal(e.target.value)}
                        onKeyDown={(e) => handleAddLocation(e, false)}
                        placeholder="Enter locations..."
                        className="w-full px-3 py-1.5 text-xs border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400"
                    />
                    {locations.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                            {locations.map(loc => (
                                <span key={loc} className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-[10px] border border-indigo-100 dark:border-indigo-800 font-medium">
                                    {loc} <X size={10} className="cursor-pointer hover:text-indigo-900 dark:hover:text-indigo-100" onClick={() => removeLocation(loc, false)} />
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Exclude Toggle */}
                    <div className="mt-2">
                        <button 
                            onClick={() => setIsExcludeOpen(!isExcludeOpen)}
                            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 flex items-center gap-1"
                        >
                            Exclude locations <ChevronDown size={10} className={`transition-transform ${isExcludeOpen ? 'rotate-180' : ''}`} />
                        </button>
                        
                        {isExcludeOpen && (
                            <div className="mt-2 animate-in slide-in-from-top-1">
                                <input 
                                    type="text"
                                    value={excludeInputVal}
                                    onChange={(e) => setExcludeInputVal(e.target.value)}
                                    onKeyDown={(e) => handleAddLocation(e, true)}
                                    placeholder="Enter locations to exclude..."
                                    className="w-full px-3 py-1.5 text-xs border border-red-200 dark:border-red-900/50 rounded-md focus:outline-none focus:ring-1 focus:ring-red-500 bg-red-50/10 dark:bg-red-900/10 text-slate-900 dark:text-slate-100 placeholder-slate-400"
                                />
                                {excludedLocations.length > 0 && (
                                    <div className="flex flex-wrap gap-1 mt-2">
                                        {excludedLocations.map(loc => (
                                            <span key={loc} className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-[10px] border border-red-100 dark:border-red-800 font-medium">
                                                {loc} <X size={10} className="cursor-pointer hover:text-red-900 dark:hover:text-red-100" onClick={() => removeLocation(loc, true)} />
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Option 2: Radius */}
            <div className="mb-2">
                <div 
                    className="flex items-center gap-2 cursor-pointer mb-2 group"
                    onClick={() => setLocationMode('radius')}
                >
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${locationMode === 'radius' ? 'border-indigo-600' : 'border-slate-300 dark:border-slate-500 group-hover:border-slate-400'}`}>
                        {locationMode === 'radius' && <div className="w-2 h-2 rounded-full bg-indigo-600" />}
                    </div>
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Select ZIP code radius</span>
                </div>

                <div className={`pl-6 transition-all ${locationMode === 'radius' ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}>
                    <div className="grid grid-cols-2 gap-2">
                        <div>
                            <label className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">ZIP Code</label>
                            <input 
                                type="text"
                                placeholder="10001"
                                value={zipRadius.zip}
                                onChange={(e) => setZipRadius({ ...zipRadius, zip: e.target.value })}
                                className="w-full px-3 py-1.5 text-xs border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white dark:bg-slate-800"
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">Miles</label>
                            <input 
                                type="number"
                                placeholder="25"
                                value={zipRadius.miles || ''}
                                onChange={(e) => setZipRadius({ ...zipRadius, miles: parseInt(e.target.value) || 0 })}
                                className="w-full px-3 py-1.5 text-xs border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white dark:bg-slate-800"
                            />
                        </div>
                    </div>
                </div>
            </div>

         </div>
       )}
    </div>
  );
};

// --- COMPANY FILTER WIDGET ---
const CompanyFilterWidget = ({
  mode, setMode,
  input, setInput,
  companies, setCompanies,
  settings, setSettings
}: {
  mode: 'any' | 'known' | 'unknown';
  setMode: (m: 'any' | 'known' | 'unknown') => void;
  input: string;
  setInput: (s: string) => void;
  companies: string[];
  setCompanies: (c: string[]) => void;
  settings: { isNotAnyOf: boolean; includePast: boolean; excludePast: boolean; domainExists: boolean; };
  setSettings: (s: any) => void;
}) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isListOpen, setIsListOpen] = useState(false);
  
  // State for the bulk lists
  const [includeListText, setIncludeListText] = useState('');
  const [excludeListText, setExcludeListText] = useState('');

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && input.trim()) {
      e.preventDefault();
      if (!companies.includes(input.trim())) {
        setCompanies([...companies, input.trim()]);
      }
      setInput('');
    }
  };

  const removeCompany = (c: string) => {
    setCompanies(companies.filter((i: string) => i !== c));
  };

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  const handleBulkSearch = (type: 'include' | 'exclude') => {
      // Functional mockup: In a real app this would parse and trigger search
      console.log(`Triggering ${type} search with:`, type === 'include' ? includeListText : excludeListText);
      alert(`Saved ${type} list and updated search filters.`);
  };

  return (
    <div className="border-b border-slate-100 dark:border-slate-800 pb-2 mb-2">
       {/* Header */}
       <div 
         className="flex items-center justify-between py-2.5 px-3 text-sm cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg transition-colors group"
         onClick={() => setIsOpen(!isOpen)}
       >
          <div className="flex items-center gap-3">
             <Building2 size={16} className={`text-slate-400 ${isOpen ? 'text-indigo-600 dark:text-indigo-400' : 'group-hover:text-slate-600'}`} />
             <span className={`font-bold ${isOpen ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300'}`}>Company</span>
          </div>
          <ChevronUp size={14} className={`text-slate-400 transition-transform duration-200 ${isOpen ? '' : 'rotate-180'}`} />
       </div>

       {isOpen && (
         <div className="px-3 pt-2 pb-2 animate-in slide-in-from-top-1 duration-200">
            
            {/* Box Container */}
            <div className="border border-slate-300 dark:border-slate-600 rounded-lg p-0 overflow-hidden bg-white dark:bg-slate-900 mb-3 shadow-sm">
                
                {/* 1. Is any of */}
                <div className="p-3">
                    <div 
                        className="flex items-center gap-2 cursor-pointer mb-2"
                        onClick={() => setMode('any')}
                    >
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${mode === 'any' ? 'border-indigo-600' : 'border-slate-300 dark:border-slate-500'}`}>
                            {mode === 'any' && <div className="w-2 h-2 rounded-full bg-indigo-600" />}
                        </div>
                        <span className="text-sm font-medium text-slate-800 dark:text-slate-200">Is any of</span>
                    </div>

                    {/* Input Area */}
                    <div className={`pl-6 transition-all ${mode === 'any' ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}>
                        <div className="relative mb-3">
                            <input 
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Enter companies..."
                                className="w-full px-3 py-1.5 text-xs border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400"
                            />
                            {companies.length > 0 && (
                                <div className="flex flex-wrap gap-1 mt-2">
                                    {companies.map((c: string) => (
                                        <span key={c} className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-[10px] border border-indigo-100 dark:border-indigo-800 font-medium">
                                            {c} <X size={10} className="cursor-pointer hover:text-indigo-900 dark:hover:text-indigo-100" onClick={() => removeCompany(c)} />
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Checkboxes */}
                        <div className="space-y-2">
                            {[
                                { key: 'isNotAnyOf', label: 'Is not any of' },
                                { key: 'includePast', label: 'Include past company' },
                                { key: 'excludePast', label: 'Exclude past company' },
                                { key: 'domainExists', label: 'Domain exists' },
                            ].map((opt) => (
                                <div 
                                    key={opt.key}
                                    className="flex items-center gap-2 cursor-pointer group select-none"
                                    onClick={() => toggleSetting(opt.key as any)}
                                >
                                    <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition-colors ${settings[opt.key as keyof typeof settings] ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 dark:border-slate-500 bg-white dark:bg-slate-800'}`}>
                                        {settings[opt.key as keyof typeof settings] && <Check size={8} className="text-white" />}
                                    </div>
                                    <span className="text-xs text-slate-600 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-slate-200">{opt.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="h-px bg-slate-200 dark:bg-slate-700"></div>

                {/* 2. Is known */}
                <div 
                    className="p-3 flex items-center gap-2 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    onClick={() => setMode('known')}
                >
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${mode === 'known' ? 'border-indigo-600' : 'border-slate-300 dark:border-slate-500'}`}>
                        {mode === 'known' && <div className="w-2 h-2 rounded-full bg-indigo-600" />}
                    </div>
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-200">Is known</span>
                </div>

                <div className="h-px bg-slate-200 dark:bg-slate-700"></div>

                {/* 3. Is unknown */}
                <div 
                    className="p-3 flex items-center gap-2 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    onClick={() => setMode('unknown')}
                >
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${mode === 'unknown' ? 'border-indigo-600' : 'border-slate-300 dark:border-slate-500'}`}>
                        {mode === 'unknown' && <div className="w-2 h-2 rounded-full bg-indigo-600" />}
                    </div>
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-200">Is unknown</span>
                </div>

            </div>

            {/* Bottom Accordion - Include/Exclude Lists */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-2">
                <div 
                    className="flex items-center justify-between cursor-pointer text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 group py-1"
                    onClick={() => setIsListOpen(!isListOpen)}
                >
                    <span className="text-xs font-bold group-hover:underline">Include / exclude list of companies</span>
                    <ChevronDown size={12} className={`transition-transform duration-200 ${isListOpen ? 'rotate-180' : ''}`} />
                </div>
                {isListOpen && (
                    <div className="mt-3 px-1 animate-in slide-in-from-top-1 space-y-5 pb-2">
                        {/* Include */}
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Include list of companies</label>
                            <textarea 
                                value={includeListText}
                                onChange={(e) => setIncludeListText(e.target.value)}
                                placeholder={`e.g.\nhttp://cisco.com\nname@example.com\nwww.dell.com\nsalesforce.com`}
                                className="w-full h-24 p-3 text-xs border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none placeholder-slate-400 leading-relaxed"
                            />
                            <button 
                                onClick={() => handleBulkSearch('include')}
                                className="w-full mt-3 py-2.5 bg-[#E8F032] hover:bg-[#dce42f] text-slate-900 text-sm font-bold rounded-lg shadow-sm transition-colors"
                            >
                                Save and Search
                            </button>
                            <div className="mt-2 flex items-center gap-1 cursor-pointer group w-fit">
                                <span className="text-[10px] text-slate-500 dark:text-slate-400 underline group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">I only have company names</span>
                                <HelpCircle size={10} className="text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
                            </div>
                        </div>

                        {/* Exclude */}
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Exclude list of companies</label>
                            <textarea 
                                value={excludeListText}
                                onChange={(e) => setExcludeListText(e.target.value)}
                                placeholder={`e.g.\nhttp://cisco.com\nname@example.com\nwww.dell.com\nsalesforce.com`}
                                className="w-full h-24 p-3 text-xs border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none placeholder-slate-400 leading-relaxed"
                            />
                            <button 
                                onClick={() => handleBulkSearch('exclude')}
                                className="w-full mt-3 py-2.5 bg-[#E8F032] hover:bg-[#dce42f] text-slate-900 text-sm font-bold rounded-lg shadow-sm transition-colors"
                            >
                                Save and Search
                            </button>
                            <div className="mt-2 flex items-center gap-1 cursor-pointer group w-fit">
                                <span className="text-[10px] text-slate-500 dark:text-slate-400 underline group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">I only have company names</span>
                                <HelpCircle size={10} className="text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
                            </div>
                        </div>
                    </div>
                )}
            </div>

         </div>
       )}
    </div>
  );
};

// --- PERSONA FILTER ---
const PersonaFilterWidget = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="border-b border-slate-100 dark:border-slate-800 pb-2 mb-2">
       {/* Header */}
       <div 
         className="flex items-center justify-between py-2.5 px-3 text-sm cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg transition-colors group"
         onClick={() => setIsOpen(!isOpen)}
       >
          <div className="flex items-center gap-3">
             <User size={16} className={`text-slate-400 ${isOpen ? 'text-indigo-600 dark:text-indigo-400' : 'group-hover:text-slate-600'}`} />
             <span className={`font-bold ${isOpen ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300'}`}>Persona</span>
          </div>
          <ChevronUp size={14} className={`text-slate-400 transition-transform duration-200 ${isOpen ? '' : 'rotate-180'}`} />
       </div>

       {isOpen && (
         <div className="px-3 pt-2 pb-2 animate-in slide-in-from-top-1 duration-200">
            {/* Card Container */}
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 p-3 shadow-sm">
                
                {/* Company Header */}
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-emerald-400 rounded-lg flex items-center justify-center text-white shrink-0 shadow-sm">
                        <div className="w-6 h-6 border-2 border-white rounded-full flex items-center justify-center">
                            <span className="text-[10px] font-bold">C</span>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 leading-tight">CoolCompany</h4>
                        <p className="text-[10px] text-slate-500 font-medium">2 Persona matches</p>
                    </div>
                </div>

                {/* Matches List */}
                <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-800 mb-4 overflow-hidden shadow-sm">
                    <div className="flex items-center justify-between p-2 border-b border-slate-50 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-2">
                            <div className="relative">
                                <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center">
                                    <User size={12} fill="currentColor" />
                                </div>
                                <div className="absolute -top-1 -right-1 text-amber-400">
                                    <svg width="8" height="8" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>
                                </div>
                            </div>
                            <span className="text-xs font-medium text-slate-600 dark:text-slate-300 group-hover:text-blue-600 transition-colors">3 Marketing Leaders</span>
                        </div>
                        <div className="text-slate-300 group-hover:text-blue-500">
                            <Send size={12} />
                        </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-2">
                             <div className="relative">
                                <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center">
                                    <User size={12} fill="currentColor" />
                                </div>
                                <div className="absolute -top-1 -right-1 text-amber-400">
                                    <svg width="8" height="8" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>
                                </div>
                            </div>
                            <span className="text-xs font-medium text-slate-600 dark:text-slate-300 group-hover:text-blue-600 transition-colors">5 Sales Leaders</span>
                        </div>
                        <div className="text-slate-300 group-hover:text-blue-500">
                            <Send size={12} />
                        </div>
                    </div>
                </div>

                {/* Promo Text */}
                <div className="mb-4">
                    <h5 className="text-xs font-bold text-slate-900 dark:text-slate-100 mb-1">Prospect Faster with Personas</h5>
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                        Group different roles & seniority levels into different personas to prospect faster and receive personalized recommendations.
                    </p>
                </div>

                {/* Buttons */}
                <div className="space-y-2">
                    <button className="w-full py-2 bg-gradient-to-r from-indigo-500 to-fuchsia-500 hover:from-indigo-600 hover:to-fuchsia-600 text-white text-xs font-bold rounded-lg shadow-md flex items-center justify-center gap-1.5 transition-all">
                        <Sparkles size={12} fill="currentColor" /> Create a Persona with AI
                    </button>
                    <button className="w-full py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-lg transition-all shadow-sm">
                        Create a Persona manually
                    </button>
                </div>

            </div>
         </div>
       )}
    </div>
  );
};

// --- EMAIL STATUS FILTER ---
const EmailStatusWidget = ({ 
  selected, 
  setSelected, 
  includeCatchAll, 
  setIncludeCatchAll 
}: {
  selected: string[],
  setSelected: (val: string[]) => void,
  includeCatchAll: boolean,
  setIncludeCatchAll: (val: boolean) => void
}) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(true);

  const toggleSelection = (id: string) => {
    if (selected.includes(id)) {
      setSelected(selected.filter(x => x !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  return (
    <div className="border-b border-slate-100 dark:border-slate-800 pb-2 mb-2">
       {/* Header */}
       <div 
         className="flex items-center justify-between py-2.5 px-3 text-sm cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg transition-colors group"
         onClick={() => setIsOpen(!isOpen)}
       >
          <div className="flex items-center gap-3">
             <Mail size={16} className={`text-slate-400 ${isOpen ? 'text-indigo-600 dark:text-indigo-400' : 'group-hover:text-slate-600'}`} />
             <span className={`font-bold ${isOpen ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300'}`}>Email Status</span>
          </div>
          <ChevronUp size={14} className={`text-slate-400 transition-transform duration-200 ${isOpen ? '' : 'rotate-180'}`} />
       </div>

       {isOpen && (
         <div className="px-3 pt-2 pb-2 animate-in slide-in-from-top-1 duration-200">
             
             {/* Section 1: Safe to send */}
             <div className="mb-4">
                 <h6 className="text-xs font-bold text-slate-900 dark:text-slate-100 mb-2">Safe to send</h6>
                 <div 
                    className="flex items-center gap-3 cursor-pointer group"
                    onClick={() => toggleSelection('verified')}
                 >
                     <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${selected.includes('verified') ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'}`}>
                         {selected.includes('verified') && <Check size={10} className="text-white" />}
                     </div>
                     <div className="flex items-center gap-2">
                         <Mail size={14} className="text-slate-400" />
                         <span className="px-2 py-0.5 rounded text-xs font-bold bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                             <CheckCircle2 size={10} /> Verified
                         </span>
                     </div>
                 </div>
             </div>

             {/* Section 2: Send with caution */}
             <div className="mb-4">
                 <h6 className="text-xs font-bold text-slate-900 dark:text-slate-100 mb-2">Send with caution</h6>
                 <div className="space-y-2">
                    <div 
                        className="flex items-center gap-3 cursor-pointer group"
                        onClick={() => toggleSelection('unverified')}
                    >
                        <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${selected.includes('unverified') ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'}`}>
                            {selected.includes('unverified') && <Check size={10} className="text-white" />}
                        </div>
                        <div className="flex items-center gap-2">
                            <Mail size={14} className="text-slate-400" />
                            <span className="px-2 py-0.5 rounded text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200 flex items-center gap-1">
                                <HelpCircle size={10} /> Unverified
                            </span>
                        </div>
                    </div>
                    
                    <div 
                        className="flex items-center gap-3 cursor-pointer group"
                        onClick={() => toggleSelection('user_managed')}
                    >
                        <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${selected.includes('user_managed') ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'}`}>
                            {selected.includes('user_managed') && <Check size={10} className="text-white" />}
                        </div>
                        <div className="flex items-center gap-2">
                            <Mail size={14} className="text-slate-400" />
                            <span className="px-2 py-0.5 rounded text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200 flex items-center gap-1">
                                <User size={10} /> User managed
                            </span>
                        </div>
                    </div>
                 </div>
             </div>

             {/* Section 3: Do not send */}
             <div className="mb-4">
                 <h6 className="text-xs font-bold text-slate-900 dark:text-slate-100 mb-2">Do not send</h6>
                 <div className="space-y-2">
                    <div 
                        className="flex items-center gap-3 cursor-pointer group"
                        onClick={() => toggleSelection('update_required')}
                    >
                        <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${selected.includes('update_required') ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'}`}>
                            {selected.includes('update_required') && <Check size={10} className="text-white" />}
                        </div>
                        <div className="flex items-center gap-2">
                            <Mail size={14} className="text-slate-400" />
                            <span className="px-2 py-0.5 rounded text-xs font-bold bg-orange-100 text-orange-700 border border-orange-200 flex items-center gap-1">
                                <Bell size={10} /> Update required
                            </span>
                        </div>
                    </div>

                    <div 
                        className="flex items-center gap-3 cursor-pointer group"
                        onClick={() => toggleSelection('unavailable')}
                    >
                        <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${selected.includes('unavailable') ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'}`}>
                            {selected.includes('unavailable') && <Check size={10} className="text-white" />}
                        </div>
                        <div className="flex items-center gap-2">
                            <Mail size={14} className="text-slate-400" />
                            <span className="px-2 py-0.5 rounded text-xs font-bold bg-red-100 text-red-700 border border-red-200 flex items-center gap-1">
                                <XCircle size={10} /> Unavailable
                            </span>
                        </div>
                    </div>
                 </div>
             </div>
             
             {/* Section 4: Advanced */}
             <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <div 
                    onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
                    className="flex items-center justify-between cursor-pointer mb-2"
                >
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">Advanced</span>
                    <ChevronUp size={12} className={`text-slate-400 transition-transform ${isAdvancedOpen ? '' : 'rotate-180'}`} />
                </div>
                
                {isAdvancedOpen && (
                    <div className="pl-1">
                        <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setIncludeCatchAll(!includeCatchAll)}>
                                <RefreshCwIcon spin={false} />
                                <div>
                                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Include catch-all emails</p>
                                    <p className="text-[10px] text-slate-500 leading-tight mt-0.5">Use ZakVibe intelligence to identify verified emails from catch-all domains.</p>
                                </div>
                            </div>
                            <button 
                                onClick={() => setIncludeCatchAll(!includeCatchAll)}
                                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${includeCatchAll ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}`}
                            >
                                <span className={`${includeCatchAll ? 'translate-x-4' : 'translate-x-1'} inline-block h-3 w-3 transform rounded-full bg-white transition-transform`} />
                            </button>
                        </div>
                    </div>
                )}
             </div>

         </div>
       )}
    </div>
  );
};

// --- JOB TITLES WIDGET ---
const JobTitlesWidget = ({
  jobTitles,
  setJobTitles,
  excludeJobTitles,
  setExcludeJobTitles,
  includeSimilar,
  setIncludeSimilar,
  managementLevel,
  setManagementLevel,
  department,
  setDepartment,
  jobTitleKnown,
  setJobTitleKnown
}: {
  jobTitles: string;
  setJobTitles: (val: string) => void;
  excludeJobTitles: string;
  setExcludeJobTitles: (val: string) => void;
  includeSimilar: boolean;
  setIncludeSimilar: (val: boolean) => void;
  managementLevel: string[];
  setManagementLevel: (val: string[]) => void;
  department: string[];
  setDepartment: (val: string[]) => void;
  jobTitleKnown: 'known' | 'unknown' | null;
  setJobTitleKnown: (val: 'known' | 'unknown' | null) => void;
}) => {
  const [isOpen, setIsOpen] = useState(true);
  const [activeMode, setActiveMode] = useState<'simple' | 'advanced'>('simple');
  const [isPastTitlesOpen, setIsPastTitlesOpen] = useState(false);

  const toggleLevel = (val: string) => {
    setManagementLevel(managementLevel.includes(val) ? managementLevel.filter(v => v !== val) : [...managementLevel, val]);
  };

  const toggleDept = (val: string) => {
    setDepartment(department.includes(val) ? department.filter(v => v !== val) : [...department, val]);
  };

  return (
    <div className="border-b border-slate-100 dark:border-slate-800 pb-2 mb-2">
        <div 
         className="flex items-center justify-between py-2.5 px-3 text-sm cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg transition-colors group"
         onClick={() => setIsOpen(!isOpen)}
       >
          <div className="flex items-center gap-3">
             <Award size={16} className={`text-slate-400 ${isOpen ? 'text-indigo-600 dark:text-indigo-400' : 'group-hover:text-slate-600'}`} />
             <span className={`font-bold ${isOpen ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300'}`}>Job Titles</span>
          </div>
          <ChevronUp size={14} className={`text-slate-400 transition-transform duration-200 ${isOpen ? '' : 'rotate-180'}`} />
       </div>

       {isOpen && (
         <div className="px-3 pt-2 pb-2 animate-in slide-in-from-top-1 duration-200">
            {/* Tabs */}
            <div className="flex rounded-md overflow-hidden border border-slate-200 dark:border-slate-700 mb-4">
               <button 
                 onClick={() => setActiveMode('simple')}
                 className={`flex-1 py-1.5 text-xs font-bold transition-colors ${activeMode === 'simple' ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50'}`}
               >
                 Simple
               </button>
               <button 
                 onClick={() => setActiveMode('advanced')}
                 className={`flex-1 py-1.5 text-xs font-bold transition-colors ${activeMode === 'advanced' ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50'}`}
               >
                 Advanced
               </button>
            </div>

            {activeMode === 'simple' ? (
                <>
                    {/* Include */}
                    <div className="mb-3">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 block">Include</label>
                    <input 
                        type="text"
                        placeholder="Search for a job title"
                        value={jobTitles}
                        onChange={(e) => setJobTitles(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <p className="text-[10px] text-slate-400 mt-1">Use "quotation marks" to return exact matches</p>
                    </div>

                    {/* Similar Titles Checkbox */}
                    <div className="flex items-center gap-2 mb-4">
                    <div 
                        className={`w-4 h-4 rounded border flex items-center justify-center cursor-pointer transition-colors ${includeSimilar ? 'bg-indigo-600 border-indigo-600' : 'bg-white border-slate-300 dark:border-slate-600'}`}
                        onClick={() => setIncludeSimilar(!includeSimilar)}
                    >
                        {includeSimilar && <Check size={10} className="text-white" />}
                    </div>
                    <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">Include people with similar titles</span>
                    <HelpCircle size={10} className="text-slate-400" />
                    </div>

                    {/* Exclude */}
                    <div className="mb-4">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 block">Exclude</label>
                    <input 
                        type="text"
                        placeholder="Enter titles to exclude"
                        value={excludeJobTitles}
                        onChange={(e) => setExcludeJobTitles(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    </div>

                    {/* Past Job Titles Accordion */}
                    <div className="mb-4">
                        <div 
                        className="flex items-center gap-2 text-xs font-bold text-indigo-600 cursor-pointer hover:text-indigo-700"
                        onClick={() => setIsPastTitlesOpen(!isPastTitlesOpen)}
                        >
                        <span>Past job titles</span>
                        <ChevronDown size={12} className={`transition-transform ${isPastTitlesOpen ? 'rotate-180' : ''}`} />
                        </div>
                        {isPastTitlesOpen && (
                            <div className="mt-2 pl-2 border-l-2 border-slate-100 dark:border-slate-800">
                                <input 
                                    type="text"
                                    placeholder="Search past titles..."
                                    className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded bg-white focus:outline-none focus:border-indigo-500"
                                />
                            </div>
                        )}
                    </div>
                </>
            ) : (
                <div className="space-y-3 mb-4">
                    <div 
                        className="flex items-center gap-3 p-3 border border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                        onClick={() => setJobTitleKnown(jobTitleKnown === 'known' ? null : 'known')}
                    >
                        <div className={`w-4 h-4 rounded-full border border-slate-300 flex items-center justify-center ${jobTitleKnown === 'known' ? 'border-indigo-600' : ''}`}>
                            {jobTitleKnown === 'known' && <div className="w-2 h-2 rounded-full bg-indigo-600" />}
                        </div>
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Is known</span>
                    </div>
                    <div 
                        className="flex items-center gap-3 p-3 border border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                        onClick={() => setJobTitleKnown(jobTitleKnown === 'unknown' ? null : 'unknown')}
                    >
                        <div className={`w-4 h-4 rounded-full border border-slate-300 flex items-center justify-center ${jobTitleKnown === 'unknown' ? 'border-indigo-600' : ''}`}>
                            {jobTitleKnown === 'unknown' && <div className="w-2 h-2 rounded-full bg-indigo-600" />}
                        </div>
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Is unknown</span>
                    </div>
                </div>
            )}

            <hr className="border-slate-100 dark:border-slate-800 mb-4" />

            {/* Management Level Dropdown */}
            <div className="mb-3">
               <div className="relative group">
                  <select 
                    className="w-full appearance-none bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm rounded-lg px-3 py-2 pr-8 focus:outline-none focus:border-indigo-500 cursor-pointer"
                    onChange={(e) => e.target.value && toggleLevel(e.target.value)}
                    value=""
                  >
                     <option value="" disabled>Management Level</option>
                     {['C-Level', 'VP', 'Director', 'Manager', 'Senior', 'Entry'].map(l => (
                         !managementLevel.includes(l) && <option key={l} value={l}>{l}</option>
                     ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-3 text-slate-400 pointer-events-none" />
               </div>
               
               {/* Selected Chips */}
               {managementLevel.length > 0 && (
                   <div className="flex flex-wrap gap-1 mt-2">
                       {managementLevel.map(l => (
                           <span key={l} className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[10px] font-bold border border-indigo-100">
                               {l} <X size={8} className="cursor-pointer hover:text-indigo-900" onClick={() => toggleLevel(l)} />
                           </span>
                       ))}
                   </div>
               )}
            </div>

            {/* Departments Dropdown */}
            <div className="mb-4">
               <div className="relative group">
                  <select 
                    className="w-full appearance-none bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm rounded-lg px-3 py-2 pr-8 focus:outline-none focus:border-indigo-500 cursor-pointer"
                    onChange={(e) => e.target.value && toggleDept(e.target.value)}
                    value=""
                  >
                     <option value="" disabled>Departments & Job Function</option>
                     {['Engineering', 'Sales', 'Marketing', 'Operations', 'Product', 'Design', 'Finance'].map(d => (
                         !department.includes(d) && <option key={d} value={d}>{d}</option>
                     ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-3 text-slate-400 pointer-events-none" />
               </div>

               {/* Selected Chips */}
               {department.length > 0 && (
                   <div className="flex flex-wrap gap-1 mt-2">
                       {department.map(d => (
                           <span key={d} className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[10px] font-bold border border-indigo-100">
                               {d} <X size={8} className="cursor-pointer hover:text-indigo-900" onClick={() => toggleDept(d)} />
                           </span>
                       ))}
                   </div>
               )}
            </div>

            <hr className="border-slate-100 dark:border-slate-800 mb-4" />

            <button className="w-full py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-lg transition-all shadow-sm flex items-center justify-center gap-1.5">
                <UserPlusIcon /> Create New Persona
            </button>
            
            <div className="mt-3 text-center">
                <a href="#" className="text-xs text-indigo-600 hover:underline font-medium">What's a Persona?</a>
            </div>

         </div>
       )}
    </div>
  );
};

// Helper Icon
const UserPlusIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
        <circle cx="8.5" cy="7" r="4"></circle>
        <line x1="20" y1="8" x2="20" y2="14"></line>
        <line x1="23" y1="11" x2="17" y2="11"></line>
    </svg>
);

// Helper icon component for the widget
const RefreshCwIcon = ({ spin }: { spin: boolean }) => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="14" 
      height="14" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={`text-slate-400 ${spin ? 'animate-spin' : ''}`}
    >
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </svg>
);


const RecentSearchItem = ({ filters, timeAgo, details }: { filters: number, timeAgo: string, details: string }) => (
  <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg hover:shadow-md transition-shadow cursor-pointer group">
    <div className="flex items-center gap-4 overflow-hidden">
      <div className="min-w-[80px]">
        <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">{filters} {filters === 1 ? 'Filter' : 'Filters'}</span>
      </div>
      <div className="w-px h-4 bg-slate-300 dark:bg-slate-700"></div>
      <span className="text-xs text-slate-500 whitespace-nowrap">{timeAgo}</span>
      <div className="w-px h-4 bg-slate-300 dark:bg-slate-700"></div>
      <div className="flex items-center gap-2 overflow-hidden">
         <span className="text-sm text-slate-600 dark:text-slate-400 truncate">{details}</span>
      </div>
    </div>
    <div className="text-slate-400 group-hover:text-blue-600">
      <ArrowUpDown className="rotate-90" size={16} />
    </div>
  </div>
);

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

// --- UPGRADE MODAL ---
const UpgradeModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-[400px] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 relative">
         <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"><X size={20} /></button>
         <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-yellow-50 dark:bg-yellow-900/20 rounded-full flex items-center justify-center mb-4">
                <Lock size={32} className="text-yellow-500" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">Unlock Premium Filters</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                This feature is available on the <strong>Pro</strong> and <strong>Enterprise</strong> plans. Upgrade now to access advanced targeting.
            </p>
            <button
                onClick={onClose}
                className="w-full py-3 bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-bold rounded-xl transition-colors shadow-sm"
            >
                View Plans
            </button>
         </div>
      </div>
    </div>
  )
};

interface LinkedInDiscoveryProps {
  onNavigate?: (page: string, params?: any) => void;
}

// --- MAIN COMPONENT ---

const LinkedInDiscovery: React.FC<LinkedInDiscoveryProps> = ({ onNavigate }) => {
  const { addLead, lists, createList, refreshData, userProfile } = useAppContext();
  
  // Search State
  const [hasSearched, setHasSearched] = useState(false);
  const [profiles, setProfiles] = useState<LinkedInProfile[]>([]);
  const [selectedProfile, setSelectedProfile] = useState<LinkedInProfile | null>(null);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showCreditModal, setShowCreditModal] = useState(false);
  
  // Tabs
  const [sidebarTab, setSidebarTab] = useState<'total' | 'new' | 'saved'>('total');
  const [contentTab, setContentTab] = useState<'searched' | 'saved'>('searched');

  // List Save State (Right Panel)
  const [selectedListIds, setSelectedListIds] = useState<string[]>([]);
  const [showListSelector, setShowListSelector] = useState(false);
  const [newListName, setNewListName] = useState('');
  const [isCreatingList, setIsCreatingList] = useState(false);

  // Notification State
  const [toast, setToast] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  // --- ADVANCED LIST FILTER STATE ---
  const [isListPanelOpen, setIsListPanelOpen] = useState(false);
  const [listTab, setListTab] = useState<'people' | 'companies'>('people');
  const [selectedIncludeLists, setSelectedIncludeLists] = useState<string[]>([]);
  const [selectedIncludeAll, setSelectedIncludeAll] = useState<string[]>([]);
  const [selectedExcludeLists, setSelectedExcludeLists] = useState<string[]>([]);

  // --- EMAIL STATUS FILTER STATE ---
  const [emailStatusFilters, setEmailStatusFilters] = useState<string[]>([]);
  const [includeCatchAll, setIncludeCatchAll] = useState(true);

  // --- JOB TITLE FILTER STATE ---
  const [jobTitlesInput, setJobTitlesInput] = useState('');
  const [excludeJobTitlesInput, setExcludeJobTitlesInput] = useState('');
  const [includeSimilarTitles, setIncludeSimilarTitles] = useState(true);
  const [selectedManagementLevels, setSelectedManagementLevels] = useState<string[]>([]);
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>([]);
  const [jobTitleKnownStatus, setJobTitleKnownStatus] = useState<'known' | 'unknown' | null>(null);

  // --- COMPANY FILTER STATE ---
  const [companyMode, setCompanyMode] = useState<'any' | 'known' | 'unknown'>('any');
  const [companyInput, setCompanyInput] = useState('');
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([]);
  const [companySettings, setCompanySettings] = useState({
    isNotAnyOf: false,
    includePast: false,
    excludePast: false,
    domainExists: false
  });

  // --- LOCATION FILTER STATE ---
  const [locationMode, setLocationMode] = useState<'region' | 'radius'>('region');
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [excludedLocations, setExcludedLocations] = useState<string[]>([]);
  const [zipRadius, setZipRadius] = useState({ zip: '', miles: 25 });

  // --- EMPLOYEES FILTER STATE ---
  const [employeeMode, setEmployeeMode] = useState<'predefined' | 'custom' | 'unknown'>('predefined');
  const [selectedEmployeeRanges, setSelectedEmployeeRanges] = useState<string[]>([]);
  const [customEmployeeRange, setCustomEmployeeRange] = useState({ min: '', max: '' });

  // 1. DATA FETCHING ON MOUNT
  useEffect(() => {
    // Ensure we have the latest lists from the backend when this component mounts
    refreshData();
  }, []);

  // Toast Helper
  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  const performSearch = async () => {
    setLoading(true);
    try {
      const results = await api.discovery.searchPeople({
        // Basic keywords (name/general)
        // For job titles, pass the specific input if provided, otherwise fallback to general query if valid
        // Ideally, we'd have a separate 'name' param, but for mock purposes we'll use query logic
        jobTitles: jobTitlesInput ? [jobTitlesInput] : (searchQuery ? [searchQuery] : undefined), 
        excludeJobTitles: excludeJobTitlesInput ? [excludeJobTitlesInput] : undefined,
        includeSimilarTitles: includeSimilarTitles,
        managementLevel: selectedManagementLevels,
        department: selectedDepartments,
        
        // Location Logic
        location: locationMode === 'region' ? (selectedLocations.length > 0 ? selectedLocations[0] : undefined) : undefined,
        
        // Pass list filters
        listFilters: {
          includeLists: selectedIncludeLists,
          excludeLists: selectedExcludeLists,
          includeAllSetting: selectedIncludeAll,
          targetType: listTab
        },
        // Pass email status filters
        emailStatus: emailStatusFilters,
        includeCatchAll: includeCatchAll,
        
        // Pass known status
        jobTitleKnown: jobTitleKnownStatus === 'known' ? true : (jobTitleKnownStatus === 'unknown' ? false : undefined)
      });
      setProfiles(results);
      setHasSearched(true);
      showToast('success', '-5 Credits Deducted');
      refreshData();
    } catch (err: any) {
      if (err.message === "INSUFFICIENT_CREDITS") {
          setShowCreditModal(true);
      } else {
          console.error(err);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') performSearch();
  };

  const handleSaveClick = () => {
      setShowListSelector(true);
  };

  const toggleListSelection = (id: string) => {
      setSelectedListIds(prev => 
          prev.includes(id) ? prev.filter(lid => lid !== id) : [...prev, id]
      );
  };

  const handleCreateList = async () => {
      if(!newListName.trim()) return;
      setIsCreatingList(true);
      await createList(newListName);
      setIsCreatingList(false);
      setNewListName('');
  };

  // 2. UPDATED SAVE LOGIC WITH FEEDBACK
  const saveLeadToLists = async () => {
    if (!selectedProfile) return;

    if (selectedListIds.length === 0) {
        showToast('error', "Please select at least one list.");
        return;
    }
    
    try {
        // Construct Payload & Call API via Context
        await addLead({
          name: selectedProfile.name,
          description: `${selectedProfile.title} at ${selectedProfile.company}`,
          location: selectedProfile.location,
          source: 'linkedin',
          score: selectedProfile.score,
          risk: selectedProfile.risk,
          initials: selectedProfile.initials,
          avatarColor: selectedProfile.avatarColor,
          emailStatus: selectedProfile.emailStatus, // Pass extra fields if model supports
          listIds: selectedListIds
        });
        
        // Success Feedback
        showToast('success', `${selectedProfile.name} saved successfully!`);
        
        // Reset States
        setShowListSelector(false);
        setSelectedListIds([]);
        setSelectedProfile(null);

    } catch (error) {
        console.error("Save failed", error);
        showToast('error', "Failed to save lead. Please try again.");
    }
  };

  const handleUpgrade = () => {
      setShowCreditModal(false);
      if (onNavigate) onNavigate('settings', 'billing');
  };

  // --- RENDER ---
  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-950 animate-in fade-in duration-300 relative">
      
      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-50 animate-in slide-in-from-top-5 duration-300">
          <div className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl border ${
            toast.type === 'success' 
              ? 'bg-emerald-600 text-white border-emerald-500' 
              : 'bg-rose-600 text-white border-rose-500'
          }`}>
            {toast.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
            <span className="font-bold text-sm">{toast.message}</span>
          </div>
        </div>
      )}

      {/* 1. TOP HEADER (Global for this page) */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-3 flex flex-col gap-4 shadow-sm z-20">
        
        {/* Row 1: Title & Main Actions */}
        <div className="flex justify-between items-center">
           <div className="flex items-center gap-4">
              <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">Find people</h1>
           </div>
           <div className="flex items-center gap-3">
              {/* Credit Badge */}
              <div className="flex items-center gap-2 bg-blue-600 text-white px-3 py-1.5 rounded-lg font-bold text-xs shadow-sm border border-blue-500">
                  <Coins size={14} />
                  <span>LinkedIn Credits: {userProfile.credits?.linkedin ?? 0}/50</span>
              </div>

              <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                 Import <ChevronDown size={14} />
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-lg transition-colors shadow-sm">
                 <Sparkles size={16} /> Research with AI
              </button>
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs border-2 border-white shadow-sm cursor-pointer">
                 IS
              </div>
           </div>
        </div>

        {/* Row 2: Search Toolbar */}
        <div className="flex items-center gap-3">
           <button className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50">
              <LayoutGrid size={16} /> Default view <ChevronDown size={14} className="text-slate-400" />
           </button>
           
           <button className="flex items-center gap-2 px-3 py-2 text-slate-500 hover:text-slate-700 text-sm font-medium">
              <Filter size={16} /> Hide Filters
           </button>

           <div className="flex-1 relative max-w-xl">
              <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search people by name or keywords" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm"
              />
           </div>

           <div className="flex items-center gap-2 ml-auto">
              <button className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50">
                 <Zap size={14} /> Create workflow <ChevronDown size={14} className="text-slate-400" />
              </button>
              <button className="px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50">
                 Save as new search
              </button>
              <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-1"></div>
              <button className="flex items-center gap-2 px-3 py-2 text-slate-600 dark:text-slate-400 text-sm font-medium hover:text-slate-900">
                 <ArrowUpDown size={14} /> Relevance <ChevronDown size={14} />
              </button>
              <button className="flex items-center gap-2 px-3 py-2 text-slate-600 dark:text-slate-400 text-sm font-medium hover:text-slate-900">
                 <Settings size={14} /> Search settings
              </button>
           </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        
        {/* 2. SIDEBAR FILTER PANEL */}
        <div className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col shrink-0 z-10">
           
           {/* Stats Header */}
           <div className="p-3 border-b border-slate-100 dark:border-slate-800 grid grid-cols-3 gap-2">
              <button 
                onClick={() => setSidebarTab('total')}
                className={`flex flex-col items-center justify-center p-2 rounded-lg transition-colors ${sidebarTab === 'total' ? 'bg-indigo-50 dark:bg-indigo-900/20' : 'hover:bg-slate-50 dark:hover:bg-slate-800'}`}
              >
                 <span className="text-[10px] text-slate-500 font-bold uppercase">Total</span>
                 <span className={`text-xs font-bold ${sidebarTab === 'total' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300'}`}>236.0M</span>
              </button>
              <button 
                onClick={() => setSidebarTab('new')}
                className={`flex flex-col items-center justify-center p-2 rounded-lg transition-colors ${sidebarTab === 'new' ? 'bg-indigo-50 dark:bg-indigo-900/20' : 'hover:bg-slate-50 dark:hover:bg-slate-800'}`}
              >
                 <span className="text-[10px] text-slate-500 font-bold uppercase">Net New</span>
                 <span className={`text-xs font-bold ${sidebarTab === 'new' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300'}`}>235.9M</span>
              </button>
              <button 
                onClick={() => setSidebarTab('saved')}
                className={`flex flex-col items-center justify-center p-2 rounded-lg transition-colors ${sidebarTab === 'saved' ? 'bg-indigo-50 dark:bg-indigo-900/20' : 'hover:bg-slate-50 dark:hover:bg-slate-800'}`}
              >
                 <span className="text-[10px] text-slate-500 font-bold uppercase">Saved</span>
                 <span className={`text-xs font-bold ${sidebarTab === 'saved' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300'}`}>2</span>
              </button>
           </div>

           {/* Filters List */}
           <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-0.5">
              
              {/* ADVANCED LISTS FILTER INTEGRATION */}
              <div>
                <div 
                  onClick={() => setIsListPanelOpen(!isListPanelOpen)}
                  className="flex items-center justify-between py-2.5 px-3 text-sm cursor-pointer group hover:text-slate-900 dark:hover:text-slate-100 text-slate-700 dark:text-slate-300 transition-colors"
                >
                   <div className="flex items-center gap-3">
                      <List size={16} className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200" />
                      <span className="font-medium">Lists</span>
                   </div>
                   <ChevronDown 
                      size={14} 
                      className={`text-slate-400 transition-transform duration-200 ${isListPanelOpen ? 'rotate-180' : ''}`} 
                   />
                </div>
                
                {isListPanelOpen && (
                  <AdvancedListFilterPanel 
                    lists={lists}
                    listTab={listTab}
                    setListTab={setListTab}
                    includeIds={selectedIncludeLists}
                    setIncludeIds={setSelectedIncludeLists}
                    includeAllIds={selectedIncludeAll}
                    setIncludeAllIds={setSelectedIncludeAll}
                    excludeIds={selectedExcludeLists}
                    setExcludeIds={setSelectedExcludeLists}
                  />
                )}
              </div>

              {/* REPLACED Standard Persona Filter with New Widget */}
              <PersonaFilterWidget />
              
              {/* REPLACED Standard Job Titles Filter with New Widget */}
              <JobTitlesWidget 
                  jobTitles={jobTitlesInput}
                  setJobTitles={setJobTitlesInput}
                  excludeJobTitles={excludeJobTitlesInput}
                  setExcludeJobTitles={setExcludeJobTitlesInput}
                  includeSimilar={includeSimilarTitles}
                  setIncludeSimilar={setIncludeSimilarTitles}
                  managementLevel={selectedManagementLevels}
                  setManagementLevel={setSelectedManagementLevels}
                  department={selectedDepartments}
                  setDepartment={setSelectedDepartments}
                  jobTitleKnown={jobTitleKnownStatus}
                  setJobTitleKnown={setJobTitleKnownStatus}
              />

              {/* REPLACED Standard Email Status Filter with New Widget */}
              <EmailStatusWidget 
                  selected={emailStatusFilters}
                  setSelected={setEmailStatusFilters}
                  includeCatchAll={includeCatchAll}
                  setIncludeCatchAll={setIncludeCatchAll}
              />

              <FilterItem label="People Lookalikes" icon={Users} isLocked />

              {/* NEW COMPANY WIDGET HERE */}
              <CompanyFilterWidget 
                  mode={companyMode} setMode={setCompanyMode}
                  input={companyInput} setInput={setCompanyInput}
                  companies={selectedCompanies} setCompanies={setSelectedCompanies}
                  settings={companySettings} setSettings={setCompanySettings}
              />

              {/* NEW LOCATION FILTER WIDGET */}
              <LocationFilterWidget 
                  locations={selectedLocations}
                  setLocations={setSelectedLocations}
                  excludedLocations={excludedLocations}
                  setExcludedLocations={setExcludedLocations}
                  locationMode={locationMode}
                  setLocationMode={setLocationMode}
                  zipRadius={zipRadius}
                  setZipRadius={setZipRadius}
              />

              {/* NEW EMPLOYEES FILTER WIDGET */}
              <EmployeesFilterWidget 
                  employeeMode={employeeMode}
                  setEmployeeMode={setEmployeeMode}
                  selectedRanges={selectedEmployeeRanges}
                  setSelectedRanges={setSelectedEmployeeRanges}
                  customRange={customEmployeeRange}
                  setCustomRange={setCustomEmployeeRange}
              />

              <FilterItem 
                label="Company Lookalikes" 
                icon={Building2} 
                isLocked 
                onClick={() => setShowUpgradeModal(true)} 
              />
              <FilterItem label="Education" icon={GraduationCap} isBeta />
              <FilterItem label="Industry & Keywords" icon={Search} />
              <FilterItem label="Market Segments" icon={LayoutGrid} />

              {/* Added Filter Items */}
              <FilterItem label="SIC and NAICS" icon={Hash} />
              <FilterItem label="AI Filters" icon={Sparkles} />
              <FilterItem label="Buying Intent" icon={TrendingUp} />
              <FilterItem label="Scores" icon={Target} isLocked />
              <FilterItem label="Owner" icon={User} />
              <FilterItem label="Technologies" icon={Cloud} isLocked />
              <FilterItem label="Revenue" icon={DollarSign} isLocked />
              <FilterItem label="Funding" icon={Banknote} isLocked />
              <FilterItem label="Job Postings" icon={Briefcase} isLocked />
              <FilterItem label="Signals" icon={Radio} />
              <FilterItem label="Email Opened" icon={MailOpen} />
              <FilterItem label="Person Deleted" icon={Trash2} />
           </div>

           {/* Footer */}
           <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex gap-2">
              <button className="text-xs font-bold text-slate-500 hover:text-slate-800">Clear all</button>
              <button className="ml-auto px-3 py-1.5 border border-slate-200 rounded text-xs font-bold text-slate-700 hover:bg-slate-50">More Filters</button>
           </div>
        </div>

        {/* 3. MAIN CONTENT */}
        <div className="flex-1 flex flex-col min-w-0 bg-slate-50 dark:bg-slate-950 relative">
           
           {!hasSearched ? (
              // INITIAL DASHBOARD VIEW (Match Screenshot)
              <div className="flex-1 p-8 overflow-y-auto">
                 <div className="max-w-4xl mx-auto">
                    
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 text-center mb-8">
                       Use ZakVibe AI to find the right prospects
                    </h2>

                    {/* AI Prompt Input */}
                    <div className="bg-white dark:bg-slate-900 p-2 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm mb-10 flex items-center gap-3">
                       <Sparkles className="text-indigo-500 ml-2" size={20} />
                       <input 
                         type="text"
                         placeholder="Example: Search for professionals in the computer software sector in San Francisco"
                         className="flex-1 py-2 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 bg-transparent border-none focus:ring-0"
                       />
                    </div>

                    {/* Tabs */}
                    <div className="flex gap-4 mb-6 border-b border-slate-200 dark:border-slate-800">
                       <button 
                         onClick={() => setContentTab('searched')}
                         className={`pb-3 text-sm font-bold border-b-2 transition-colors ${contentTab === 'searched' ? 'border-slate-900 text-slate-900 dark:border-slate-100 dark:text-slate-100' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                       >
                         Recently searched
                       </button>
                       <button 
                         onClick={() => setContentTab('saved')}
                         className={`pb-3 text-sm font-bold border-b-2 transition-colors ${contentTab === 'saved' ? 'border-slate-900 text-slate-900 dark:border-slate-100 dark:text-slate-100' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                       >
                         Recently saved
                       </button>
                    </div>

                    {/* History List */}
                    <div className="space-y-4">
                       <RecentSearchItem filters={1} timeAgo="22 hours ago" details="# Employees: 51-200" />
                       <RecentSearchItem filters={2} timeAgo="22 hours ago" details="# Employees: 11-50, Email Status: Verified" />
                       <RecentSearchItem filters={3} timeAgo="22 hours ago" details="# Employees: 1000+, Job Titles: Manager, Email Status: Verified" />
                       <RecentSearchItem filters={1} timeAgo="2 days ago" details="People Lookalikes: Is lookalike of..." />
                    </div>

                 </div>
              </div>
           ) : (
              // RESULTS VIEW (Existing functionality)
              <div className="flex-1 overflow-y-auto custom-scrollbar">
                 {/* Results Header */}
                 <div className="sticky top-0 bg-slate-50 dark:bg-slate-900/95 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center px-6 py-2 text-xs font-bold text-slate-500 uppercase tracking-wider z-10 backdrop-blur-sm">
                    <div className="flex items-center gap-2 w-1/4">
                       <input type="checkbox" className="rounded border-slate-300" />
                       <span className="ml-2">Name</span>
                    </div>
                    <div className="w-1/4">Title</div>
                    <div className="w-1/4">Company</div>
                    <div className="w-1/6">Location</div>
                    <div className="w-32">Contact</div>
                    <div className="w-10"></div>
                 </div>

                 {loading ? (
                    <div className="flex flex-col items-center justify-center h-64 space-y-4">
                       <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                       <p className="text-slate-500 text-xs">Searching database...</p>
                    </div>
                 ) : (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                       {profiles.map(profile => (
                          <div 
                             key={profile.id} 
                             onClick={() => setSelectedProfile(profile)}
                             className={`flex items-center px-6 py-3 hover:bg-blue-50/50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors group bg-white dark:bg-slate-900 ${selectedProfile?.id === profile.id ? 'bg-blue-50 dark:bg-slate-800' : ''}`}
                          >
                             <div className="flex items-center gap-4 w-1/4 pr-4">
                                <input type="checkbox" className="rounded border-slate-300 group-hover:border-blue-400" onClick={(e) => e.stopPropagation()} />
                                <div className="flex items-center gap-3 overflow-hidden">
                                   <div className={`w-8 h-8 rounded-full ${profile.avatarColor} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                                      {profile.initials}
                                   </div>
                                   <div className="truncate">
                                      <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 truncate">{profile.name}</h4>
                                      <div className="flex items-center gap-1">
                                         <Linkedin size={10} className="text-slate-400" />
                                         {profile.score > 80 && (
                                            <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1 rounded">Top Match</span>
                                         )}
                                      </div>
                                   </div>
                                </div>
                             </div>

                             <div className="w-1/4 text-sm text-slate-600 dark:text-slate-300 truncate pr-4">
                                {profile.title}
                             </div>

                             <div className="w-1/4 flex items-center gap-2 pr-4">
                                <div className="w-5 h-5 bg-slate-100 rounded flex items-center justify-center text-[10px] font-bold text-slate-500 shrink-0">
                                   {profile.company[0]}
                                </div>
                                <span className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate">{profile.company}</span>
                             </div>

                             <div className="w-1/6 text-xs text-slate-500 dark:text-slate-400 truncate pr-4">
                                {profile.location}
                             </div>

                             <div className="w-32 flex items-center gap-2">
                                <button className="p-1.5 bg-white border border-slate-200 rounded-md text-slate-600 hover:text-blue-600 hover:border-blue-200 transition-colors shadow-sm">
                                   <Mail size={14} />
                                </button>
                                <button className="p-1.5 bg-white border border-slate-200 rounded-md text-slate-600 hover:text-emerald-600 hover:border-emerald-200 transition-colors shadow-sm">
                                   <Phone size={14} />
                                </button>
                                {profile.emailStatus === 'verified' && (
                                   <div title="Verified Email" className="flex items-center">
                                      <CheckCircle2 size={14} className="text-emerald-500" />
                                   </div>
                                )}
                             </div>

                             <div className="w-10 flex justify-end">
                                <button className="text-slate-400 hover:text-blue-600 bg-white p-1.5 rounded-md border border-transparent hover:border-slate-200 transition-all opacity-0 group-hover:opacity-100">
                                   <Plus size={14} />
                                </button>
                             </div>
                          </div>
                       ))}
                    </div>
                 )}
              </div>
           )}

           {/* 4. BOTTOM LOCKED SECTION (Sticky Footer) */}
           <div className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                 <div className="p-1.5 bg-slate-200 dark:bg-slate-800 rounded">
                   <Lock size={16} />
                 </div>
                 <span className="text-sm font-medium">Unlock advanced filters: <span className="font-bold text-slate-800 dark:text-slate-200">$ Revenue</span> | <span className="font-bold text-slate-800 dark:text-slate-200">Funding</span> | <span className="font-bold text-slate-800 dark:text-slate-200">Company Lookalikes</span></span>
              </div>
              <button className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 px-4 py-2 rounded-lg text-sm font-bold shadow-sm transition-colors">
                 View plans
              </button>
           </div>
        </div>
        
        {/* 5. DETAILS PANEL (Right Slide-in) */}
        <div className={`w-96 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col shrink-0 transition-transform duration-300 ease-in-out absolute right-0 inset-y-0 shadow-2xl z-30 ${selectedProfile ? 'translate-x-0' : 'translate-x-full'}`}>
            {selectedProfile ? (
              <>
                  <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50">
                      <h3 className="font-bold text-slate-800 dark:text-slate-100">Contact Details</h3>
                      <button onClick={() => setSelectedProfile(null)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto p-6">
                      <div className="flex items-start gap-4 mb-6">
                            <div className={`w-16 h-16 rounded-full ${selectedProfile.avatarColor} flex items-center justify-center text-white text-xl font-bold shadow-md`}>
                                {selectedProfile.initials}
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 leading-tight">{selectedProfile.name}</h2>
                                <p className="text-sm text-slate-500 mt-1">{selectedProfile.title}</p>
                                <div className="flex items-center gap-2 mt-3">
                                    <a href={selectedProfile.linkedinUrl} target="_blank" rel="noreferrer" className="text-blue-600 bg-blue-50 p-1.5 rounded-md hover:bg-blue-100 transition-colors">
                                        <Linkedin size={16} />
                                    </a>
                                    <span className="text-xs bg-slate-100 px-2 py-1 rounded-md text-slate-600 border border-slate-200">{selectedProfile.location}</span>
                                </div>
                            </div>
                      </div>

                      <div className="space-y-6">
                          {/* Access Contact Card */}
                          <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
                              <div className="flex justify-between items-center mb-4">
                                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                                    <Mail size={14} className="text-slate-400" /> Contact Info
                                  </span>
                                  {selectedProfile.emailStatus === 'verified' && <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold border border-emerald-200">VERIFIED</span>}
                              </div>
                              <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm">
                                    Access Email & Phone
                              </button>
                          </div>

                          {/* Company Card */}
                          <div>
                              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 ml-1">Current Company</h4>
                              <div className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-xl hover:shadow-md transition-shadow cursor-pointer">
                                    <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500 font-bold border border-slate-200">
                                        {selectedProfile.company[0]}
                                    </div>
                                    <div>
                                        <h5 className="text-sm font-bold text-slate-800">{selectedProfile.company}</h5>
                                        <div className="flex items-center gap-1 text-xs text-blue-600 hover:underline mt-0.5">
                                            Visit Website <ExternalLink size={10} />
                                        </div>
                                    </div>
                              </div>
                          </div>
                      </div>
                  </div>

                  <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-white z-10 space-y-3">
                      
                      {/* List Selection Area (Shows when Save clicked) */}
                      {showListSelector && (
                          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 shadow-lg animate-in fade-in zoom-in-95 duration-200 relative mb-4">
                              <h5 className="text-xs font-bold text-slate-500 uppercase mb-3 flex items-center gap-2">
                                  <FolderPlus size={14} /> Select Lists
                              </h5>
                              <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar mb-3">
                                  {lists.length === 0 && <p className="text-xs text-slate-400 italic">No lists yet.</p>}
                                  {lists.map(list => (
                                      <div 
                                        key={list.id}
                                        onClick={() => toggleListSelection(list.id)}
                                        className={`flex items-center gap-3 p-2.5 rounded-lg cursor-pointer text-sm transition-all border ${
                                            selectedListIds.includes(list.id) 
                                            ? 'bg-indigo-50 border-indigo-200 text-indigo-700' 
                                            : 'bg-white border-transparent hover:bg-slate-100 text-slate-700 hover:border-slate-200'
                                        }`}
                                      >
                                          <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${selectedListIds.includes(list.id) ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 bg-white'}`}>
                                              {selectedListIds.includes(list.id) && <CheckCircle2 size={12} className="text-white" />}
                                          </div>
                                          <div className="flex-1 min-w-0">
                                              <span className="truncate font-medium block">{list.name}</span>
                                          </div>
                                          <span className="text-[10px] bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded-full">{list.count}</span>
                                      </div>
                                  ))}
                              </div>

                              {/* Create New List Inline */}
                              <div className="flex items-center gap-2 pt-3 border-t border-slate-200">
                                  <input 
                                    type="text" 
                                    placeholder="Create new list..."
                                    value={newListName}
                                    onChange={(e) => setNewListName(e.target.value)}
                                    className="flex-1 px-3 py-1.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                  />
                                  <button 
                                    onClick={handleCreateList}
                                    disabled={!newListName.trim() || isCreatingList}
                                    className="p-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg disabled:opacity-50"
                                  >
                                      <Plus size={16} />
                                  </button>
                              </div>

                              <div className="flex gap-3 mt-4">
                                  <button onClick={() => setShowListSelector(false)} className="flex-1 py-2 text-xs font-bold text-slate-500 hover:bg-slate-200 rounded-lg transition-colors">Cancel</button>
                                  <button onClick={saveLeadToLists} className="flex-1 py-2 text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg transition-colors shadow-sm">
                                      Confirm Save
                                  </button>
                              </div>
                          </div>
                      )}

                      {!showListSelector && (
                        <button 
                            onClick={handleSaveClick}
                            className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg active:scale-[0.98]"
                        >
                            <Plus size={18} /> Save Contact
                        </button>
                      )}
                  </div>
              </>
            ) : null}
        </div>
      </div>

      <UpgradeModal isOpen={showUpgradeModal} onClose={() => setShowUpgradeModal(false)} />
      
      <OutOfCreditsModal 
        isOpen={showCreditModal}
        onClose={() => setShowCreditModal(false)}
        onUpgrade={handleUpgrade}
        platform="LinkedIn"
      />
    </div>
  );
};

export default LinkedInDiscovery;
