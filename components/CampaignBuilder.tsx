
import React, { useState, useEffect } from 'react';
import { Campaign, SequenceStep } from '../types';
import { useAppContext } from '../context/AppContext';
import { 
  Plus, 
  Trash2, 
  Save, 
  PlayCircle, 
  PauseCircle, 
  Clock, 
  Mail, 
  ChevronRight,
  ArrowRight
} from 'lucide-react';

const CampaignBuilder: React.FC = () => {
  const { campaigns, saveCampaign, deleteCampaign } = useAppContext();
  
  // Editor State
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  
  // Temporary form state
  const [formName, setFormName] = useState('');
  const [formSteps, setFormSteps] = useState<SequenceStep[]>([]);

  const handleCreateNew = () => {
    const newCamp: Campaign = {
        id: `camp-${Date.now()}`,
        name: 'New Campaign',
        status: 'draft',
        leadsCount: 0,
        openRate: 0,
        replyRate: 0,
        createdAt: new Date().toISOString(),
        steps: [
            { id: `step-${Date.now()}`, order: 1, delayDays: 0, template: { subject: '', body: '' } }
        ]
    };
    setSelectedCampaign(newCamp);
    setFormName(newCamp.name);
    setFormSteps(newCamp.steps);
    setIsEditing(true);
  };

  const handleSelectCampaign = (camp: Campaign) => {
    setSelectedCampaign(camp);
    setFormName(camp.name);
    setFormSteps(JSON.parse(JSON.stringify(camp.steps))); // Deep copy
    setIsEditing(false);
  };

  const handleAddStep = () => {
    const newStep: SequenceStep = {
        id: `step-${Date.now()}`,
        order: formSteps.length + 1,
        delayDays: 2,
        template: { subject: '', body: '' }
    };
    setFormSteps([...formSteps, newStep]);
  };

  const handleRemoveStep = (id: string) => {
    if(formSteps.length <= 1) return;
    setFormSteps(formSteps.filter(s => s.id !== id).map((s, i) => ({ ...s, order: i + 1 })));
  };

  const handleStepChange = (id: string, field: 'subject' | 'body' | 'delayDays', value: string | number) => {
     setFormSteps(formSteps.map(step => {
         if (step.id !== id) return step;
         if (field === 'delayDays') return { ...step, delayDays: Number(value) };
         return { ...step, template: { ...step.template, [field]: value } };
     }));
  };

  const handleSave = async () => {
      if(!selectedCampaign) return;
      const updated: Campaign = {
          ...selectedCampaign,
          name: formName,
          steps: formSteps
      };
      await saveCampaign(updated);
      setIsEditing(false);
      setSelectedCampaign(updated);
  };

  const handleDelete = async (id: string) => {
      if(confirm('Are you sure you want to delete this campaign?')) {
          await deleteCampaign(id);
          setSelectedCampaign(null);
          setIsEditing(false);
      }
  };

  return (
    <div className="flex flex-col h-full animate-in fade-in zoom-in-95 duration-300">
       <div className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Campaign Builder</h1>
            <p className="text-slate-500 text-sm mt-1">Create automated email sequences</p>
          </div>
          <button 
             onClick={handleCreateNew}
             className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-lg transition-colors shadow-sm"
          >
             <Plus size={16} /> New Campaign
          </button>
       </div>

       <div className="flex gap-6 flex-1 min-h-0">
           {/* Sidebar: List of Campaigns */}
           <div className="w-72 flex flex-col gap-3 overflow-y-auto pr-2 custom-scrollbar">
               {campaigns.length === 0 ? (
                   <div className="p-4 text-center text-slate-400 text-sm border border-dashed border-slate-200 rounded-lg">No campaigns yet</div>
               ) : (
                   campaigns.map(camp => (
                       <div 
                         key={camp.id}
                         onClick={() => handleSelectCampaign(camp)}
                         className={`p-4 rounded-xl border cursor-pointer transition-all ${
                             selectedCampaign?.id === camp.id 
                             ? 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800 ring-1 ring-indigo-200' 
                             : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-200'
                         }`}
                       >
                           <div className="flex justify-between items-start mb-2">
                               <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">{camp.name}</h3>
                               <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                                   camp.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
                               }`}>
                                   {camp.status}
                               </span>
                           </div>
                           <div className="flex items-center gap-3 text-xs text-slate-500">
                               <span>{camp.steps.length} Steps</span>
                               <span>•</span>
                               <span>{camp.leadsCount} Leads</span>
                           </div>
                       </div>
                   ))
               )}
           </div>

           {/* Main Editor Area */}
           <div className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col overflow-hidden shadow-sm">
                {selectedCampaign ? (
                    <>
                        {/* Editor Header */}
                        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
                            {isEditing ? (
                                <input 
                                  type="text" 
                                  value={formName}
                                  onChange={(e) => setFormName(e.target.value)}
                                  className="text-lg font-bold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded px-2 py-1 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 outline-none"
                                />
                            ) : (
                                <div className="flex items-center gap-3">
                                    <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">{selectedCampaign.name}</h2>
                                    <button onClick={() => setIsEditing(true)} className="text-xs text-indigo-600 font-bold hover:underline">Edit</button>
                                </div>
                            )}

                            <div className="flex items-center gap-2">
                                {isEditing ? (
                                    <>
                                        <button 
                                          onClick={() => { setIsEditing(false); handleSelectCampaign(selectedCampaign); }}
                                          className="px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-200 rounded-lg"
                                        >
                                            Cancel
                                        </button>
                                        <button 
                                          onClick={handleSave}
                                          className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white text-sm font-bold rounded-lg hover:bg-emerald-700"
                                        >
                                            <Save size={14} /> Save Campaign
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button onClick={() => handleDelete(selectedCampaign.id)} className="p-2 text-slate-400 hover:text-red-600 transition-colors">
                                            <Trash2 size={16} />
                                        </button>
                                        {selectedCampaign.status === 'active' ? (
                                            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-100 text-amber-700 text-sm font-bold rounded-lg border border-amber-200">
                                                <PauseCircle size={16} /> Pause
                                            </button>
                                        ) : (
                                            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 text-emerald-700 text-sm font-bold rounded-lg border border-emerald-200">
                                                <PlayCircle size={16} /> Activate
                                            </button>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Visual Sequence Editor */}
                        <div className="flex-1 overflow-y-auto p-8 bg-slate-50 dark:bg-slate-950">
                            <div className="max-w-3xl mx-auto flex flex-col items-center">
                                
                                {formSteps.map((step, index) => (
                                    <React.Fragment key={step.id}>
                                        {/* Delay Connector (skip for first) */}
                                        {index > 0 && (
                                            <div className="flex flex-col items-center my-2 w-full">
                                                <div className="h-6 w-px bg-slate-300 dark:bg-slate-700"></div>
                                                <div className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full px-3 py-1 text-xs font-medium text-slate-500 flex items-center gap-2">
                                                    <Clock size={12} />
                                                    {isEditing ? (
                                                        <div className="flex items-center gap-1">
                                                            Wait 
                                                            <input 
                                                              type="number" 
                                                              value={step.delayDays}
                                                              onChange={(e) => handleStepChange(step.id, 'delayDays', e.target.value)}
                                                              className="w-10 text-center bg-white dark:bg-slate-900 border border-slate-300 rounded px-1 py-0.5"
                                                            /> 
                                                            days
                                                        </div>
                                                    ) : (
                                                        <span>Wait {step.delayDays} days</span>
                                                    )}
                                                </div>
                                                <div className="h-6 w-px bg-slate-300 dark:bg-slate-700"></div>
                                            </div>
                                        )}

                                        {/* Email Card */}
                                        <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm p-5 relative group">
                                            <div className="flex items-center gap-3 mb-4">
                                                <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 flex items-center justify-center font-bold text-sm">
                                                    {step.order}
                                                </div>
                                                <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Email {step.order}</h3>
                                                {isEditing && index > 0 && (
                                                    <button onClick={() => handleRemoveStep(step.id)} className="ml-auto text-slate-400 hover:text-red-500">
                                                        <Trash2 size={14} />
                                                    </button>
                                                )}
                                            </div>

                                            <div className="space-y-3">
                                                <div>
                                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Subject</label>
                                                    {isEditing ? (
                                                        <input 
                                                          type="text" 
                                                          value={step.template.subject}
                                                          onChange={(e) => handleStepChange(step.id, 'subject', e.target.value)}
                                                          className="w-full p-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800"
                                                          placeholder="e.g. Partnership Opportunity with {{Company}}"
                                                        />
                                                    ) : (
                                                        <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{step.template.subject || '(No Subject)'}</p>
                                                    )}
                                                </div>
                                                <div>
                                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Body</label>
                                                    {isEditing ? (
                                                        <textarea 
                                                          rows={4}
                                                          value={step.template.body}
                                                          onChange={(e) => handleStepChange(step.id, 'body', e.target.value)}
                                                          className="w-full p-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 resize-y"
                                                          placeholder="Hi {{Name}}, ..."
                                                        />
                                                    ) : (
                                                        <p className="text-sm text-slate-600 dark:text-slate-400 whitespace-pre-wrap">{step.template.body || '(Empty Body)'}</p>
                                                    )}
                                                </div>
                                                {isEditing && (
                                                    <div className="text-[10px] text-slate-400">
                                                        Merge Tags: <span className="font-mono bg-slate-100 px-1 rounded">{`{{Name}}`}</span>, <span className="font-mono bg-slate-100 px-1 rounded">{`{{Company}}`}</span>, <span className="font-mono bg-slate-100 px-1 rounded">{`{{Score}}`}</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </React.Fragment>
                                ))}

                                {isEditing && (
                                    <div className="mt-6">
                                        <button 
                                          onClick={handleAddStep}
                                          className="flex flex-col items-center justify-center w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-indigo-600 transition-colors"
                                        >
                                            <Plus size={20} />
                                        </button>
                                    </div>
                                )}
                                
                                <div className="mt-8 flex flex-col items-center gap-2">
                                     <div className="w-16 h-8 rounded-full border-2 border-slate-200 dark:border-slate-700 border-dashed flex items-center justify-center">
                                         <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                                     </div>
                                     <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">End of Sequence</span>
                                </div>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                        <Mail size={48} className="mb-4 opacity-50" />
                        <p>Select a campaign to view or edit details</p>
                    </div>
                )}
           </div>
       </div>
    </div>
  );
};

export default CampaignBuilder;
