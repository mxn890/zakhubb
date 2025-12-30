
import React, { useState } from 'react';
import { Mail, ShieldCheck, X, ArrowRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface EmailSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToIntegrations: () => void;
}

const EmailSetupModal: React.FC<EmailSetupModalProps> = ({ isOpen, onClose, onNavigateToIntegrations }) => {
  const { userProfile, updateProfile, connectOAuthAccount } = useAppContext();
  const [selectedOption, setSelectedOption] = useState<'login' | 'different'>('login');
  const [isConnecting, setIsConnecting] = useState(false);

  if (!isOpen) return null;

  const handleConnect = async () => {
    if (selectedOption === 'login') {
      setIsConnecting(true);
      try {
        const mockCode = "mock_login_code";
        await connectOAuthAccount('google', mockCode);
        onClose();
      } catch (e) {
         console.error(e);
      } finally {
         setIsConnecting(false);
      }
    } else {
      // Option 2: Redirect to Integrations
      onNavigateToIntegrations();
      onClose();
    }
  };

  const handleSkip = () => {
    // Just close for now (session skip)
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-cyan-600 p-6 text-white text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-md">
             <Mail size={32} className="text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-1">Welcome to ZakVibe</h2>
          <p className="text-indigo-100 text-sm">Let's connect your email to start sending outreach.</p>
        </div>

        {/* Body */}
        <div className="p-8">
          
          <div className="space-y-4 mb-8">
            {/* Option 1 */}
            <label 
              className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                selectedOption === 'login' 
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' 
                  : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
              }`}
              onClick={() => setSelectedOption('login')}
            >
              <div className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedOption === 'login' ? 'border-indigo-600' : 'border-slate-400'}`}>
                {selectedOption === 'login' && <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full" />}
              </div>
              <div>
                 <p className="font-bold text-slate-900 dark:text-slate-100 text-sm">Option 1: Use My Login Email</p>
                 <p className="text-xs text-slate-500 mt-1">Connect <span className="font-semibold text-slate-700 dark:text-slate-300">{userProfile.email}</span> for sending.</p>
              </div>
            </label>

            {/* Option 2 */}
             <label 
              className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                selectedOption === 'different' 
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' 
                  : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
              }`}
              onClick={() => setSelectedOption('different')}
            >
              <div className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedOption === 'different' ? 'border-indigo-600' : 'border-slate-400'}`}>
                 {selectedOption === 'different' && <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full" />}
              </div>
              <div>
                 <p className="font-bold text-slate-900 dark:text-slate-100 text-sm">Option 2: Connect a Different Sales Email</p>
                 <p className="text-xs text-slate-500 mt-1">Use a different G-Suite or Outlook account.</p>
              </div>
            </label>
          </div>

          {/* Security Note */}
          <div className="flex items-start gap-3 bg-slate-50 dark:bg-slate-800 p-4 rounded-lg mb-8">
             <ShieldCheck size={18} className="text-emerald-500 shrink-0 mt-0.5" />
             <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
               <span className="font-bold text-slate-700 dark:text-slate-300">Security Note:</span> We use secure OAuth/API tokens. We never store your password and only access messages to track replies.
             </p>
          </div>

          {/* Actions */}
          <button 
            onClick={handleConnect}
            disabled={isConnecting}
            className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none transition-all active:scale-[0.98] flex items-center justify-center gap-2 mb-4"
          >
             {isConnecting ? (
               <>Connecting...</>
             ) : (
               <>Continue & Connect <ArrowRight size={18} /></>
             )}
          </button>

          <button 
            onClick={handleSkip}
            className="w-full text-center text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
          >
            Skip for Now (I'll do it later)
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmailSetupModal;
