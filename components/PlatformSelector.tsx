import React from 'react';
import { Youtube, Linkedin, Globe } from 'lucide-react';

interface PlatformSelectorProps {
  onSelect: (platform: 'youtube' | 'linkedin' | 'google') => void;
}

const PlatformSelector: React.FC<PlatformSelectorProps> = ({ onSelect }) => {
  return (
    <div className="flex flex-col items-center justify-center h-[calc(100vh-140px)] animate-in fade-in duration-500">
      <h2 className="text-3xl font-bold text-slate-800 mb-2">Select Discovery Source</h2>
      <p className="text-slate-500 mb-10">Choose a platform to start finding new leads</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl px-4">
        {/* LinkedIn */}
        <button 
          onClick={() => onSelect('linkedin')}
          className="group relative bg-white border border-slate-200 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col items-center gap-4"
        >
          <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Linkedin size={40} />
          </div>
          <span className="text-xl font-bold text-slate-700 group-hover:text-blue-600">LinkedIn</span>
          <span className="text-sm text-slate-400 text-center">Find professionals and companies based on role and industry.</span>
        </button>

        {/* YouTube */}
        <button 
          onClick={() => onSelect('youtube')}
          className="group relative bg-white border border-slate-200 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-red-200 transition-all duration-300 flex flex-col items-center gap-4"
        >
           <div className="absolute -top-3 -right-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-md animate-bounce">
            HOT
          </div>
          <div className="w-20 h-20 bg-red-50 text-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Youtube size={40} />
          </div>
          <span className="text-xl font-bold text-slate-700 group-hover:text-red-600">YouTube</span>
          <span className="text-sm text-slate-400 text-center">Discover creators and channels relevant to your niche.</span>
        </button>

        {/* Google */}
        <button 
          onClick={() => onSelect('google')}
          className="group relative bg-white border border-slate-200 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-emerald-200 transition-all duration-300 flex flex-col items-center gap-4"
        >
          <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Globe size={40} />
          </div>
          <span className="text-xl font-bold text-slate-700 group-hover:text-emerald-600">Google</span>
          <span className="text-sm text-slate-400 text-center">Search the web for businesses and contact information.</span>
        </button>
      </div>
    </div>
  );
};

export default PlatformSelector;
