import React, { useState } from 'react';
import { FileText, FileJson, FileCode, Download, Calendar } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const ExportData: React.FC = () => {
  const { leads, addActivity } = useAppContext();
  const [selectedData, setSelectedData] = useState({
    leads: true,
    channels: false,
  });
  const [format, setFormat] = useState<'csv' | 'json' | 'txt'>('csv');

  const toggleData = (key: 'leads' | 'channels') => {
    setSelectedData(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleExport = () => {
    if (!selectedData.leads && !selectedData.channels) return;
    
    // Create export object
    const exportData = {
        leads: selectedData.leads ? leads : [],
        timestamp: new Date().toISOString()
    };

    // Create file content
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportData, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `zakvibe_export_${Date.now()}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();

    addActivity(`Exported ${leads.length} leads in ${format.toUpperCase()} format`, 'export');
  };

  // Calculate totals
  const totalRecords = (selectedData.leads ? leads.length : 0);
  const selectedTypesCount = (selectedData.leads ? 1 : 0) + (selectedData.channels ? 1 : 0);

  return (
    <div className="flex flex-col h-full animate-in fade-in zoom-in-95 duration-300">
      
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Export Data</h1>
        <p className="text-slate-500 text-sm mt-1">Download your leads and analytics data</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Selection */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Section 1: Data Selection */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-900 text-lg mb-1">Select Data to Export</h3>
            <p className="text-sm text-slate-500 mb-6">Choose which data types you want to include in your export</p>

            <div className="space-y-4">
              {/* Leads Option */}
              <label className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${selectedData.leads ? 'bg-cyan-50 border-cyan-200' : 'bg-white border-slate-200 hover:border-slate-300'}`}>
                <div className="flex items-center gap-4">
                  <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${selectedData.leads ? 'bg-cyan-500 border-cyan-500' : 'bg-white border-slate-300'}`}>
                    {selectedData.leads && <div className="w-2 h-2 bg-white rounded-sm" />}
                  </div>
                  <input type="checkbox" className="hidden" checked={selectedData.leads} onChange={() => toggleData('leads')} />
                  <div>
                    <span className="font-bold text-slate-800 block">Leads</span>
                    <span className="text-xs text-slate-500">All discovered leads with contact info and scores</span>
                  </div>
                </div>
                <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2 py-1 rounded">{leads.length} records</span>
              </label>

              {/* Channels Option */}
              <label className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${selectedData.channels ? 'bg-cyan-50 border-cyan-200' : 'bg-white border-slate-200 hover:border-slate-300'}`}>
                <div className="flex items-center gap-4">
                  <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${selectedData.channels ? 'bg-cyan-500 border-cyan-500' : 'bg-white border-slate-300'}`}>
                     {selectedData.channels && <div className="w-2 h-2 bg-white rounded-sm" />}
                  </div>
                  <input type="checkbox" className="hidden" checked={selectedData.channels} onChange={() => toggleData('channels')} />
                  <div>
                    <span className="font-bold text-slate-800 block">YouTube Channels</span>
                    <span className="text-xs text-slate-500">Channel analytics and subscriber data</span>
                  </div>
                </div>
                 <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2 py-1 rounded">0 records</span>
              </label>
            </div>
          </div>

          {/* Section 2: Format Selection */}
           <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-900 text-lg mb-1">Export Format</h3>
            <p className="text-sm text-slate-500 mb-6">Choose your preferred file format</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              <button 
                onClick={() => setFormat('csv')}
                className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all ${format === 'csv' ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-100 bg-white text-slate-600 hover:border-slate-200 hover:bg-slate-50'}`}
              >
                <FileText size={24} className={format === 'csv' ? 'text-emerald-500' : 'text-slate-400'} />
                <span className="font-bold text-sm mt-3">CSV</span>
                <span className={`text-[10px] mt-1 ${format === 'csv' ? 'text-emerald-600' : 'text-slate-400'}`}>Spreadsheet compatible</span>
              </button>

              <button 
                onClick={() => setFormat('json')}
                className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all ${format === 'json' ? 'border-orange-500 bg-orange-50 text-orange-700' : 'border-slate-100 bg-white text-slate-600 hover:border-slate-200 hover:bg-slate-50'}`}
              >
                <FileJson size={24} className={format === 'json' ? 'text-orange-500' : 'text-slate-400'} />
                <span className="font-bold text-sm mt-3">JSON</span>
                <span className={`text-[10px] mt-1 ${format === 'json' ? 'text-orange-600' : 'text-slate-400'}`}>Developer friendly</span>
              </button>

              <button 
                onClick={() => setFormat('txt')}
                className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all ${format === 'txt' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-slate-100 bg-white text-slate-600 hover:border-slate-200 hover:bg-slate-50'}`}
              >
                <FileCode size={24} className={format === 'txt' ? 'text-blue-500' : 'text-slate-400'} />
                <span className="font-bold text-sm mt-3">TXT</span>
                <span className={`text-[10px] mt-1 ${format === 'txt' ? 'text-blue-600' : 'text-slate-400'}`}>Plain text</span>
              </button>
            </div>
          </div>

        </div>

        {/* Right Column: Summary */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
             <h3 className="font-bold text-slate-900 text-lg mb-6">Export Summary</h3>
             
             <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-sm">
                   <span className="text-slate-500">Format</span>
                   <span className="font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded uppercase">{format}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                   <span className="text-slate-500">Data types</span>
                   <span className="font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded">{selectedTypesCount} selected</span>
                </div>
                <div className="flex justify-between items-center text-sm pt-2 border-t border-slate-100">
                   <span className="text-slate-500 font-medium">Total records</span>
                   <span className="font-bold text-cyan-600 bg-cyan-50 px-2 py-0.5 rounded">{totalRecords}</span>
                </div>
             </div>

             <button 
               onClick={handleExport}
               className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-cyan-200 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
             >
                <Download size={18} /> Export Data
             </button>
          </div>

          <div className="bg-cyan-50 p-6 rounded-xl border border-cyan-100">
             <div className="flex items-center gap-2 mb-2">
                <Calendar className="text-cyan-600" size={18} />
                <h4 className="font-bold text-slate-800">Scheduled Exports</h4>
                <span className="bg-slate-800 text-white text-[10px] px-1.5 py-0.5 rounded font-bold ml-auto">Coming Soon</span>
             </div>
             <p className="text-xs text-slate-600 leading-relaxed">
               Set up automated exports to receive your data on a regular schedule.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportData;