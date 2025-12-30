import React, { useState, useRef, useEffect } from 'react';
import { Check, X, Search, SlidersHorizontal, ChevronDown, ChevronUp } from 'lucide-react';
import { LeadList } from '../types';

interface MultiSelectDropdownProps {
  label?: string;
  placeholder: string;
  lists: LeadList[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
}

const MultiSelectDropdown: React.FC<MultiSelectDropdownProps> = ({ label, placeholder, lists, selectedIds, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleSelection = (id: string) => {
    if (selectedIds.includes(id)) {
      onChange(selectedIds.filter(sid => sid !== id));
    } else {
      onChange([...selectedIds, id]);
    }
  };

  const filteredLists = lists.filter(l => l.name.toLowerCase().includes(search.toLowerCase()));
  const selectedLists = lists.filter(l => selectedIds.includes(l.id));

  return (
    <div className="space-y-1.5" ref={wrapperRef}>
      {label && (
        <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{label}</label>
      )}
      <div className="relative">
        <div 
          className="min-h-[38px] w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1.5 cursor-pointer flex flex-wrap gap-1.5 items-center hover:border-indigo-300 transition-colors"
          onClick={() => setIsOpen(true)}
        >
          {selectedLists.length === 0 && (
            <span className="text-sm text-slate-400 pl-1">{placeholder}</span>
          )}
          {selectedLists.map(list => (
            <span key={list.id} className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-xs font-medium border border-indigo-100 dark:border-indigo-800">
              {list.name}
              <button 
                onClick={(e) => { e.stopPropagation(); toggleSelection(list.id); }}
                className="hover:text-indigo-900 dark:hover:text-white"
              >
                <X size={10} />
              </button>
            </span>
          ))}
        </div>

        {isOpen && (
          <div className="absolute top-full left-0 w-full mt-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="p-2 border-b border-slate-100 dark:border-slate-700 sticky top-0 bg-white dark:bg-slate-800">
              <input 
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded px-2 py-1.5 focus:outline-none focus:border-indigo-500"
                placeholder="Search lists..."
                autoFocus
              />
            </div>
            <div className="max-h-40 overflow-y-auto custom-scrollbar">
              {filteredLists.length === 0 ? (
                <div className="p-2 text-xs text-slate-400 text-center">No lists found</div>
              ) : (
                filteredLists.map(list => (
                  <div 
                    key={list.id}
                    onClick={() => toggleSelection(list.id)}
                    className="flex items-center gap-2 px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer text-sm text-slate-700 dark:text-slate-200"
                  >
                    <div className={`w-3 h-3 rounded border flex items-center justify-center ${selectedIds.includes(list.id) ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 dark:border-slate-500'}`}>
                      {selectedIds.includes(list.id) && <Check size={8} className="text-white" />}
                    </div>
                    <span className="truncate">{list.name}</span>
                    <span className="ml-auto text-[10px] text-slate-400">{list.count}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

interface AdvancedListFilterPanelProps {
  lists: LeadList[];
  listTab: 'people' | 'companies';
  setListTab: (tab: 'people' | 'companies') => void;
  includeIds: string[];
  setIncludeIds: (ids: string[]) => void;
  includeAllIds: string[];
  setIncludeAllIds: (ids: string[]) => void;
  excludeIds: string[];
  setExcludeIds: (ids: string[]) => void;
}

export const AdvancedListFilterPanel: React.FC<AdvancedListFilterPanelProps> = ({
  lists,
  listTab,
  setListTab,
  includeIds,
  setIncludeIds,
  includeAllIds,
  setIncludeAllIds,
  excludeIds,
  setExcludeIds
}) => {
  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <div className="pl-3 pr-3 pt-2 pb-4 mb-2 border-b border-slate-100 dark:border-slate-800 animate-in slide-in-from-top-2 duration-200">
        
        {/* Tabs - People / Companies */}
        <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-lg mb-4 border border-slate-200 dark:border-slate-700">
          <button 
            onClick={() => setListTab('people')}
            className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all duration-200 ${
                listTab === 'people' 
                ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400' 
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            People
          </button>
          <button 
            onClick={() => setListTab('companies')}
            className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all duration-200 ${
                listTab === 'companies' 
                ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400' 
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            Companies
          </button>
        </div>

        {/* Filter Inputs */}
        <div className="space-y-4">
          
          {/* Custom Include Lists Section */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={14} className="text-slate-500" />
                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Include lists</span>
              </div>
              <button className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 flex items-center gap-1">
                Most Recent <ChevronDown size={10} />
              </button>
            </div>
            <MultiSelectDropdown 
              placeholder="Select lists..."
              lists={lists}
              selectedIds={includeIds}
              onChange={setIncludeIds}
            />
          </div>
          
          {/* Advanced Settings */}
          <div className="pt-2">
            <button 
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors w-full"
            >
                {showAdvanced ? (
                    <>
                        <ChevronUp size={14} /> Hide advanced settings
                    </>
                ) : (
                    <>
                        <ChevronDown size={14} /> Advanced settings
                    </>
                )}
            </button>
            
            {showAdvanced && (
                <div className="mt-3 space-y-4 animate-in fade-in slide-in-from-top-1 duration-200">
                    <MultiSelectDropdown 
                        label="Include ALL"
                        placeholder="Select lists..."
                        lists={lists}
                        selectedIds={includeAllIds}
                        onChange={setIncludeAllIds}
                    />

                    <MultiSelectDropdown 
                        label="Exclude"
                        placeholder="Select lists..."
                        lists={lists}
                        selectedIds={excludeIds}
                        onChange={setExcludeIds}
                    />
                </div>
            )}
          </div>
        </div>

    </div>
  );
};
