
import React, { useState, useEffect } from 'react';
import { X, Sparkles, Send, FileText, ListPlus, Loader2 } from 'lucide-react';
import { generateOutreachEmail } from '../services/geminiService';
import { api } from '../services/api';
import { useAppContext } from '../context/AppContext';
import { Campaign } from '../types';

interface OutreachModalProps {
  isOpen: boolean;
  onClose: () => void;
  recipientName: string;
  recipientEmail?: string; // Optional, often not known immediately
  industry: string;
  contextData: string; // The "hook" (e.g. recent video, tech stack)
  type: 'youtube' | 'company';
}

const OutreachModal: React.FC<OutreachModalProps> = ({ 
  isOpen, onClose, recipientName, industry, contextData, type 
}) => {
  const { campaigns, enrollLeadInCampaign, addActivity } = useAppContext();
  
  const [activeTab, setActiveTab] = useState<'send' | 'campaign' | 'draft'>('send');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSending, setIsSending] = useState(false);
  
  // Campaign Tab State
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>('');

  // Initial AI Generation when modal opens
  useEffect(() => {
    if (isOpen && activeTab === 'send' && !subject && !body) {
      handleGenerateAI();
    }
  }, [isOpen]);

  const handleGenerateAI = async () => {
    setIsGenerating(true);
    const result = await generateOutreachEmail(recipientName, industry, contextData, type);
    setSubject(result.subject);
    setBody(result.body);
    setIsGenerating(false);
  };

  const handleSendNow = async () => {
    setIsSending(true);
    // Simulate API call
    await api.outreach.sendEmail(recipientName, subject, body);
    setIsSending(false);
    onClose();
    alert(`Email sent to ${recipientName}!`);
  };

  const handleAddToCampaign = async () => {
    if(!selectedCampaignId) return;
    setIsSending(true);
    await enrollLeadInCampaign(recipientName, selectedCampaignId);
    setIsSending(false);
    onClose();
    alert(`${recipientName} added to campaign!`);
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b border-slate-100 dark:border-slate-800">
           <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Send size={18} className="text-indigo-600" /> Outreach to {recipientName}
           </h2>
           <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-100 dark:border-slate-800 px-5">
           <button 
             onClick={() => setActiveTab('send')}
             className={`py-3 px-4 text-sm font-bold border-b-2 transition-colors ${activeTab === 'send' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
           >
              Send Now
           </button>
           <button 
             onClick={() => setActiveTab('campaign')}
             className={`py-3 px-4 text-sm font-bold border-b-2 transition-colors ${activeTab === 'campaign' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
           >
              Add to Campaign
           </button>
           <button 
             onClick={() => setActiveTab('draft')}
             className={`py-3 px-4 text-sm font-bold border-b-2 transition-colors ${activeTab === 'draft' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
           >
              Save Draft
           </button>
        </div>

        {/* Content Area */}
        <div className="p-6 flex-1 overflow-y-auto">
            
            {/* TAB 1: SEND NOW */}
            {activeTab === 'send' && (
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-500 uppercase">AI-Generated Pitch</span>
                        <button 
                          onClick={handleGenerateAI}
                          disabled={isGenerating}
                          className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700 disabled:opacity-50"
                        >
                           <Sparkles size={14} /> Regenerate
                        </button>
                    </div>

                    {isGenerating ? (
                        <div className="h-64 flex flex-col items-center justify-center text-slate-500 gap-3 bg-slate-50 rounded-lg">
                            <Loader2 size={32} className="animate-spin text-indigo-500" />
                            <p className="text-sm">ZakVibe AI is crafting the perfect pitch...</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div>
                                <input 
                                  type="text" 
                                  value={subject}
                                  onChange={(e) => setSubject(e.target.value)}
                                  className="w-full px-4 py-2 text-sm font-bold text-slate-800 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                  placeholder="Subject Line"
                                />
                            </div>
                            <div>
                                <textarea 
                                  value={body}
                                  onChange={(e) => setBody(e.target.value)}
                                  rows={10}
                                  className="w-full px-4 py-3 text-sm text-slate-700 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                                  placeholder="Email Body..."
                                />
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* TAB 2: ADD TO CAMPAIGN */}
            {activeTab === 'campaign' && (
                <div className="space-y-6">
                    <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 flex items-start gap-3">
                         <ListPlus className="text-indigo-600 mt-0.5" size={20} />
                         <div>
                             <h4 className="font-bold text-indigo-900 text-sm">Automated Follow-ups</h4>
                             <p className="text-xs text-indigo-700 mt-1">Enroll this lead into a sequence. Emails will be sent automatically based on the schedule.</p>
                         </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Select Campaign</label>
                        <select 
                          value={selectedCampaignId}
                          onChange={(e) => setSelectedCampaignId(e.target.value)}
                          className="w-full p-3 border border-slate-200 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                        >
                            <option value="">-- Choose a Campaign --</option>
                            {campaigns.map(camp => (
                                <option key={camp.id} value={camp.id}>{camp.name} ({camp.steps.length} steps)</option>
                            ))}
                        </select>
                    </div>

                    {selectedCampaignId && (
                         <div className="border rounded-lg p-4 bg-slate-50">
                             <h5 className="text-xs font-bold text-slate-500 uppercase mb-3">Preview Steps</h5>
                             <div className="space-y-3">
                                 {campaigns.find(c => c.id === selectedCampaignId)?.steps.map((step, idx) => (
                                     <div key={step.id} className="flex items-center gap-3 text-sm">
                                         <span className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">{idx + 1}</span>
                                         <span className="text-slate-700 truncate">{step.template.subject || 'No Subject'}</span>
                                         <span className="text-xs text-slate-400 ml-auto">Day {step.delayDays}</span>
                                     </div>
                                 ))}
                             </div>
                         </div>
                    )}
                </div>
            )}
            
            {/* TAB 3: DRAFT */}
            {activeTab === 'draft' && (
                 <div className="flex flex-col items-center justify-center h-48 text-center text-slate-500">
                     <FileText size={48} className="mb-4 opacity-30" />
                     <p>Save this lead and context to drafts to work on later.</p>
                 </div>
            )}

        </div>

        {/* Footer Actions */}
        <div className="p-5 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3 bg-slate-50 dark:bg-slate-900 rounded-b-2xl">
            <button 
              onClick={onClose}
              className="px-4 py-2 text-sm font-bold text-slate-600 hover:text-slate-800 hover:bg-slate-200 rounded-lg transition-colors"
            >
                Cancel
            </button>
            
            {activeTab === 'send' && (
                <button 
                  onClick={handleSendNow}
                  disabled={isSending || isGenerating}
                  className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-lg shadow-sm flex items-center gap-2 disabled:opacity-50"
                >
                   {isSending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />} 
                   Send Email
                </button>
            )}

            {activeTab === 'campaign' && (
                <button 
                  onClick={handleAddToCampaign}
                  disabled={!selectedCampaignId || isSending}
                  className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-lg shadow-sm flex items-center gap-2 disabled:opacity-50"
                >
                   {isSending ? <Loader2 size={16} className="animate-spin" /> : <ListPlus size={16} />}
                   Enroll
                </button>
            )}

            {activeTab === 'draft' && (
                <button 
                  onClick={() => { alert('Saved to drafts'); onClose(); }}
                  className="px-6 py-2 bg-slate-800 hover:bg-slate-900 text-white text-sm font-bold rounded-lg shadow-sm flex items-center gap-2"
                >
                   <FileText size={16} /> Save Draft
                </button>
            )}
        </div>

      </div>
    </div>
  );
};

export default OutreachModal;
