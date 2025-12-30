
import React, { useState, useEffect, useRef } from 'react';
import { 
  Zap, 
  ChevronDown, 
  ChevronRight, 
  Sun, 
  Moon, 
  Bell, 
  User,
  LogOut,
  Check,
  Plus,
  Settings
} from 'lucide-react';
import { NAV_SECTIONS } from '../constants';
import { NavItem } from '../types';
import { useAppContext } from '../context/AppContext';

interface SidebarProps {
  activeId: string;
  onNavigate: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeId, onNavigate }) => {
  const { userProfile, updateProfile, alerts } = useAppContext();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  // Auto-expand parent if child is active
  useEffect(() => {
    NAV_SECTIONS.forEach(section => {
      section.items.forEach(item => {
        if (item.subItems) {
           const hasActiveChild = item.subItems.some(sub => sub.id === activeId);
           if (hasActiveChild && !expandedItems.includes(item.id)) {
             setExpandedItems(prev => [...prev, item.id]);
           }
        }
      });
    });
  }, [activeId]);

  // Click outside to close profile menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedItems(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleTheme = () => updateProfile({ darkMode: !userProfile.darkMode });

  const unreadAlerts = alerts.filter(a => !a.read).length;

  const renderNavItem = (item: NavItem, depth = 0) => {
    const isActive = activeId === item.id;
    const hasSubItems = item.subItems && item.subItems.length > 0;
    const isExpanded = expandedItems.includes(item.id);
    const isChildActive = hasSubItems && item.subItems?.some(sub => sub.id === activeId);

    return (
      <li key={item.id} className="mb-0.5">
        <button
          onClick={() => {
            if (hasSubItems) {
              toggleExpand(item.id);
            } else {
              onNavigate(item.id);
            }
          }}
          className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium transition-all duration-200 group relative rounded-lg mx-1 ${
            isActive && !hasSubItems
              ? 'bg-indigo-600/10 text-indigo-400' 
              : isChildActive 
                ? 'text-white'
                : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
          } ${depth > 0 ? 'pl-9' : ''}`}
        >
          {/* Active Indicator Border */}
          {(isActive && !hasSubItems) && (
            <div className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-indigo-500 rounded-full"></div>
          )}

          <div className="flex items-center gap-3 flex-1">
            <item.icon size={18} className={isActive || isChildActive ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-300'} />
            <span className="flex-1 text-left flex items-center justify-between truncate">
                {item.label}
                {item.badge && (
                    <span className="bg-indigo-600 text-white text-[10px] leading-none font-bold px-1.5 py-0.5 rounded ml-2 shadow-sm">
                        {item.badge}
                    </span>
                )}
            </span>
          </div>
          {hasSubItems && (
            <div className={`transition-transform duration-200 ${isExpanded || isChildActive ? 'text-slate-200' : 'text-slate-600'}`}>
              {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </div>
          )}
        </button>
        
        {hasSubItems && (
          <div 
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <ul className="mt-1 space-y-0.5">
              {item.subItems!.map(subItem => renderNavItem(subItem, depth + 1))}
            </ul>
          </div>
        )}
      </li>
    );
  };

  return (
    <aside className="w-64 bg-[#0B1120] border-r border-slate-800 h-screen flex flex-col fixed left-0 top-0 overflow-hidden z-30 shadow-2xl font-sans">
      {/* Brand - Classic Professional */}
      <div className="flex items-center gap-3 h-16 px-6 border-b border-slate-800 bg-[#0B1120] shrink-0">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-md">
          <Zap size={18} fill="currentColor" className="text-white" />
        </div>
        <div>
          <h1 className="font-semibold text-white text-base tracking-wide leading-none">ZakVibe</h1>
          <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest mt-1">Intelligence</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-6 custom-scrollbar space-y-8">
        {NAV_SECTIONS.map((section, idx) => (
          <div key={idx} className="last:mb-0">
            {section.title && (
              <h3 className="px-3 mb-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest opacity-80">
                {section.title}
              </h3>
            )}
            <ul className="space-y-1">
              {section.items.map(item => renderNavItem(item))}
            </ul>
          </div>
        ))}
      </div>

      {/* Footer / Utilities */}
      <div className="p-5 border-t border-slate-800 bg-[#0B1120] shrink-0" ref={profileRef}>
        <div className="relative">
            {/* User Menu Popup */}
            {isProfileMenuOpen && (
                <div className="absolute bottom-full left-0 w-full mb-3 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-2 z-50">
                    <div className="p-3 border-b border-slate-700">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Switch Account</p>
                    </div>
                    <div className="max-h-48 overflow-y-auto">
                        <button className="w-full flex items-center gap-3 p-3 bg-slate-700/50 transition-colors text-left border-l-2 border-indigo-500">
                            <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-xs">
                                {userProfile.name ? userProfile.name.charAt(0).toUpperCase() : <User size={14} />}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-bold text-white truncate">{userProfile.name || 'Admin'}</p>
                                <p className="text-[10px] text-slate-400 truncate">{userProfile.email || 'admin@zakvibe.com'}</p>
                            </div>
                            <Check size={14} className="text-emerald-500" />
                        </button>
                        <button 
                            className="w-full flex items-center gap-3 p-3 hover:bg-slate-700/30 transition-colors text-left group"
                            onClick={() => { setIsProfileMenuOpen(false); alert('Switching to Demo User...'); }}
                        >
                            <div className="w-8 h-8 rounded-full bg-rose-500 flex items-center justify-center text-white font-bold text-xs group-hover:opacity-80">D</div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-bold text-slate-300 group-hover:text-white truncate">Demo User</p>
                                <p className="text-[10px] text-slate-500 group-hover:text-slate-400 truncate">demo@zakvibe.com</p>
                            </div>
                        </button>
                    </div>

                    {/* Theme Toggle inside Switcher */}
                    <div className="p-2 border-t border-slate-700 bg-slate-800/50">
                        <div className="bg-slate-900/60 p-1 rounded-lg flex items-center justify-between border border-slate-700/50">
                            <button 
                                onClick={() => updateProfile({ darkMode: false })}
                                className={`flex-1 flex items-center justify-center py-1.5 rounded-md transition-all duration-200 ${
                                    !userProfile.darkMode 
                                    ? 'bg-white text-slate-900 shadow-sm' 
                                    : 'text-slate-500 hover:text-slate-300'
                                }`}
                                title="Light Mode"
                            >
                                <Sun size={14} className={!userProfile.darkMode ? "fill-current" : ""} />
                                <span className="ml-2 text-[10px] font-bold">Light</span>
                            </button>
                            <button 
                                onClick={() => updateProfile({ darkMode: true })}
                                className={`flex-1 flex items-center justify-center py-1.5 rounded-md transition-all duration-200 ${
                                    userProfile.darkMode 
                                    ? 'bg-slate-600 text-white shadow-sm' 
                                    : 'text-slate-500 hover:text-slate-300'
                                }`}
                                title="Dark Mode"
                            >
                                <Moon size={14} className={userProfile.darkMode ? "fill-current" : ""} />
                                <span className="ml-2 text-[10px] font-bold">Dark</span>
                            </button>
                        </div>
                    </div>

                    <div className="p-1 bg-slate-900/50 border-t border-slate-700 grid grid-cols-2 gap-px">
                        <button 
                            className="py-2 text-xs text-slate-400 hover:text-white hover:bg-slate-700/50 transition-colors flex items-center justify-center gap-2"
                            onClick={() => { setIsProfileMenuOpen(false); onNavigate('settings'); }}
                        >
                            <Settings size={12} /> Settings
                        </button>
                        <button 
                            className="py-2 text-xs text-slate-400 hover:text-rose-400 hover:bg-slate-700/50 transition-colors flex items-center justify-center gap-2"
                            onClick={() => { setIsProfileMenuOpen(false); alert('Logging out...'); }}
                        >
                            <LogOut size={12} /> Log out
                        </button>
                    </div>
                </div>
            )}

            {/* Profile Bar - Professional Look */}
            <div 
                className="flex items-center gap-3 group cursor-pointer"
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            >
                <div className="relative shrink-0">
                    <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold text-sm shadow-md border-2 border-slate-800 group-hover:border-indigo-500/50 transition-colors">
                        {userProfile.name ? userProfile.name.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-[#0B1120] rounded-full"></div>
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1">
                        <p className="text-sm font-semibold text-slate-200 truncate group-hover:text-white transition-colors">
                            {userProfile.name || 'Demo User'}
                        </p>
                        <ChevronDown size={12} className={`text-slate-500 transition-transform duration-200 ${isProfileMenuOpen ? 'rotate-180' : ''}`} />
                    </div>
                    <p className="text-xs text-slate-500 truncate font-medium">
                        {userProfile.email || 'demo@zakvibe.com'}
                    </p>
                </div>
                <button 
                    onClick={(e) => { e.stopPropagation(); onNavigate('alerts'); }}
                    className="text-slate-400 hover:text-white transition-colors relative p-1.5 hover:bg-slate-800 rounded-lg"
                >
                    <Bell size={18} />
                    {unreadAlerts > 0 && (
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border border-[#0B1120]"></span>
                    )}
                </button>
            </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
