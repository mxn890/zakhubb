
import React, { useState, useEffect } from 'react';
import { 
  User, 
  Bell, 
  Database, 
  Lock,
  CreditCard,
  Download,
  Plus,
  Trash2,
  AlertCircle,
  Smartphone,
  Laptop,
  LogOut,
  MapPin,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { PlanTier } from '../types';

type SettingsTab = 'general' | 'billing' | 'security' | 'notifications' | 'data';

interface SettingsProps {
  initialTab?: string;
}

const Settings: React.FC<SettingsProps> = ({ initialTab }) => {
  const { userProfile, updateProfile, updatePlan, clearData } = useAppContext();
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');
  const [isUpdatingPlan, setIsUpdatingPlan] = useState(false);
  
  // Handle Deep Linking
  useEffect(() => {
    if (initialTab && ['general', 'billing', 'security', 'notifications', 'data'].includes(initialTab)) {
      setActiveTab(initialTab as SettingsTab);
    }
  }, [initialTab]);
  
  // --- PASSWORD STATE ---
  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  // --- EMAIL CHANGE STATE ---
  const [emailStep, setEmailStep] = useState<'view' | 'input' | 'otp'>('view');
  const [newEmail, setNewEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpLoading, setOtpLoading] = useState(false);

  // --- 2FA STATE ---
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);

  // --- MOCK DATA ---
  const [devices, setDevices] = useState([
    { id: '1', name: 'MacBook Pro', os: 'macOS 14.2', browser: 'Chrome', lastActive: 'Active now', icon: Laptop, current: true },
    { id: '2', name: 'iPhone 13', os: 'iOS 17.1', browser: 'Safari', lastActive: '2 hours ago', icon: Smartphone, current: false },
    { id: '3', name: 'Windows PC', os: 'Windows 11', browser: 'Firefox', lastActive: '3 days ago', icon: Laptop, current: false }
  ]);

  const [paymentMethods, setPaymentMethods] = useState([
    { id: '1', brand: 'Visa', last4: '4242', exp: '12/24', default: true }
  ]);

  const loginHistory = [
    { id: '1', date: 'Oct 24, 2023 10:30 AM', ip: '192.168.1.1', location: 'San Francisco, US', device: 'Chrome on macOS' },
    { id: '2', date: 'Oct 23, 2023 09:15 AM', ip: '192.168.1.1', location: 'San Francisco, US', device: 'Safari on iPhone' },
    { id: '3', date: 'Oct 22, 2023 04:45 PM', ip: '192.168.1.5', location: 'San Jose, US', device: 'Chrome on Windows' },
  ];

  const billingHistory = [
    { id: 101, date: 'Oct 24, 2023', amount: userProfile.plan === 'enterprise' ? '$99.00' : (userProfile.plan === 'pro' ? '$29.00' : '$0.00'), status: 'Paid', invoice: '#INV-2023-001' },
    { id: 102, date: 'Sep 24, 2023', amount: '$0.00', status: 'Paid', invoice: '#INV-2023-000' },
  ];

  // --- HANDLERS ---

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateProfile({ [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handlePasswordUpdate = () => {
    if (!passwordData.current || !passwordData.new || !passwordData.confirm) {
      alert("Please fill in all password fields.");
      return;
    }
    if (passwordData.new !== passwordData.confirm) {
      alert("New passwords do not match.");
      return;
    }
    setTimeout(() => {
      alert("Password updated successfully!");
      setPasswordData({ current: '', new: '', confirm: '' });
    }, 500);
  };

  const handleEmailUpdateStep1 = () => {
      if(!newEmail || !newEmail.includes('@')) {
          alert("Please enter a valid email");
          return;
      }
      setOtpLoading(true);
      setTimeout(() => {
          setOtpLoading(false);
          setEmailStep('otp');
          alert(`OTP Sent to ${newEmail}`);
      }, 1000);
  };

  const handleEmailUpdateStep2 = () => {
      if(otpCode.length < 4) {
          alert("Please enter valid OTP");
          return;
      }
      setOtpLoading(true);
      setTimeout(() => {
          updateProfile({ email: newEmail });
          setOtpLoading(false);
          setEmailStep('view');
          setNewEmail('');
          setOtpCode('');
          alert("Email updated successfully!");
      }, 1000);
  };

  const handleLogoutDevice = (id: string) => {
      setDevices(devices.filter(d => d.id !== id));
  };

  const toggleNotification = (key: keyof typeof userProfile.notifications) => {
    updateProfile({
      notifications: {
        ...userProfile.notifications,
        [key]: !userProfile.notifications[key]
      }
    });
  };

  const toggleDarkMode = () => {
    updateProfile({ darkMode: !userProfile.darkMode });
  };

  const handleClearCache = () => {
    if (confirm("Are you sure you want to clear all data? This will reset the demo to its initial state.")) {
      clearData();
    }
  };

  const handlePlanChange = async (plan: PlanTier) => {
      setIsUpdatingPlan(true);
      await updatePlan(plan);
      setIsUpdatingPlan(false);
  };

  const handleAddPaymentMethod = () => {
    const newMethod = { 
        id: Date.now().toString(), 
        brand: 'Mastercard', 
        last4: Math.floor(1000 + Math.random() * 9000).toString(), 
        exp: '10/26', 
        default: false 
    };
    setPaymentMethods([...paymentMethods, newMethod]);
  };

  const removePaymentMethod = (id: string) => {
      setPaymentMethods(prev => prev.filter(pm => pm.id !== id));
  };

  // --- RENDER SECTIONS ---

  const renderGeneral = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
      <div>
        <h3 className="text-lg font-medium text-slate-900 border-b border-slate-200 pb-2 mb-4">Profile Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Display Name</label>
            <input 
              type="text" 
              name="name"
              value={userProfile.name}
              onChange={handleProfileChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-sm"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Email Address</label>
            <input 
              type="email" 
              disabled
              value={userProfile.email}
              className="w-full px-3 py-2 border border-slate-200 bg-slate-50 text-slate-500 rounded-md shadow-sm text-sm cursor-not-allowed"
            />
            <p className="text-xs text-slate-500 mt-1">To change your email, visit the Security tab.</p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-medium text-slate-900 border-b border-slate-200 pb-2 mb-4">Appearance</h3>
        <div className="flex items-center justify-between py-2">
          <div>
            <p className="text-sm font-medium text-slate-900">Dark Mode</p>
            <p className="text-sm text-slate-500">Adjust the appearance of the dashboard to reduce eye strain.</p>
          </div>
          <button 
            onClick={toggleDarkMode}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${userProfile.darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}
          >
            <span className={`${userProfile.darkMode ? 'translate-x-6' : 'translate-x-1'} inline-block h-4 w-4 transform rounded-full bg-white transition-transform`} />
          </button>
        </div>
      </div>

      <div className="pt-4">
        <button className="px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-md hover:bg-slate-800 transition-colors shadow-sm">
          Save Changes
        </button>
      </div>
    </div>
  );

  const renderBilling = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
      
      {/* Current Plan */}
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
         <div>
            <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">Current Plan</h4>
            <div className="flex items-center gap-3">
               <span className="text-3xl font-bold text-slate-900 capitalize">{userProfile.plan}</span>
               <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded-full border border-emerald-200">Active</span>
            </div>
            <p className="text-sm text-slate-500 mt-2">
               {userProfile.plan === 'free' ? 'Basic features for individuals.' : userProfile.plan === 'pro' ? 'Advanced features for growing teams.' : 'Full access for large organizations.'}
            </p>
         </div>
         <div className="flex gap-3">
             {userProfile.plan !== 'enterprise' && (
                 <button 
                   onClick={() => handlePlanChange('enterprise')} 
                   className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 shadow-sm transition-colors"
                 >
                    Upgrade to Enterprise
                 </button>
             )}
             {userProfile.plan === 'free' && (
                 <button 
                   onClick={() => handlePlanChange('pro')} 
                   className="px-4 py-2 bg-white border border-slate-300 text-slate-700 text-sm font-medium rounded-md hover:bg-slate-50 shadow-sm transition-colors"
                 >
                    Upgrade to Pro
                 </button>
             )}
         </div>
      </div>

      {/* Payment Methods */}
      <div>
         <h3 className="text-lg font-medium text-slate-900 border-b border-slate-200 pb-2 mb-4 flex justify-between items-center">
            <span>Payment Methods</span>
            <button onClick={handleAddPaymentMethod} className="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1">
                <Plus size={14} /> Add new
            </button>
         </h3>
         <div className="space-y-3">
             {paymentMethods.map(pm => (
                 <div key={pm.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg bg-white shadow-sm">
                     <div className="flex items-center gap-4">
                         <div className="w-12 h-8 bg-slate-100 rounded border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
                             {pm.brand}
                         </div>
                         <div>
                             <p className="text-sm font-bold text-slate-900">•••• •••• •••• {pm.last4}</p>
                             <p className="text-xs text-slate-500">Expires {pm.exp}</p>
                         </div>
                         {pm.default && <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-full">Default</span>}
                     </div>
                     <button onClick={() => removePaymentMethod(pm.id)} className="text-slate-400 hover:text-red-600 transition-colors">
                         <Trash2 size={16} />
                     </button>
                 </div>
             ))}
         </div>
      </div>

      {/* Billing History */}
      <div>
         <h3 className="text-lg font-medium text-slate-900 border-b border-slate-200 pb-2 mb-4">Billing History</h3>
         <div className="overflow-hidden border border-slate-200 rounded-lg">
             <table className="min-w-full divide-y divide-slate-200">
                 <thead className="bg-slate-50">
                     <tr>
                         <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                         <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Amount</th>
                         <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                         <th className="px-6 py-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Invoice</th>
                     </tr>
                 </thead>
                 <tbody className="bg-white divide-y divide-slate-200">
                     {billingHistory.map((item) => (
                         <tr key={item.id}>
                             <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{item.date}</td>
                             <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{item.amount}</td>
                             <td className="px-6 py-4 whitespace-nowrap">
                                 <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-emerald-100 text-emerald-800">
                                     {item.status}
                                 </span>
                             </td>
                             <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                 <button className="text-indigo-600 hover:text-indigo-900 flex items-center gap-1 ml-auto">
                                     <Download size={14} /> Download
                                 </button>
                             </td>
                         </tr>
                     ))}
                 </tbody>
             </table>
         </div>
      </div>
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
        {/* Email */}
        <div>
            <h3 className="text-lg font-medium text-slate-900 border-b border-slate-200 pb-2 mb-4">Email Address</h3>
            {emailStep === 'view' ? (
                <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg bg-white">
                    <div>
                        <p className="text-sm font-medium text-slate-900">{userProfile.email}</p>
                        <p className="text-xs text-emerald-600 flex items-center gap-1 mt-1"><CheckCircle2 size={12} /> Verified</p>
                    </div>
                    <button onClick={() => setEmailStep('input')} className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">Change</button>
                </div>
            ) : emailStep === 'input' ? (
                <div className="p-4 border border-slate-200 rounded-lg bg-slate-50">
                    <label className="block text-sm font-medium text-slate-700 mb-2">New Email Address</label>
                    <div className="flex gap-3">
                        <input 
                          type="email" 
                          value={newEmail}
                          onChange={(e) => setNewEmail(e.target.value)}
                          className="flex-1 px-3 py-2 border border-slate-300 rounded-md text-sm focus:ring-indigo-500 focus:border-indigo-500"
                          placeholder="name@example.com"
                        />
                        <button 
                          onClick={handleEmailUpdateStep1}
                          disabled={otpLoading}
                          className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 disabled:opacity-50"
                        >
                            {otpLoading ? 'Sending...' : 'Send Code'}
                        </button>
                        <button onClick={() => setEmailStep('view')} className="px-4 py-2 border border-slate-300 text-slate-700 text-sm font-medium rounded-md hover:bg-slate-50">Cancel</button>
                    </div>
                </div>
            ) : (
                <div className="p-4 border border-slate-200 rounded-lg bg-slate-50">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Verification Code</label>
                    <p className="text-xs text-slate-500 mb-3">Sent to {newEmail}</p>
                    <div className="flex gap-3">
                        <input 
                          type="text" 
                          value={otpCode}
                          onChange={(e) => setOtpCode(e.target.value)}
                          className="w-32 px-3 py-2 border border-slate-300 rounded-md text-sm font-mono tracking-widest text-center focus:ring-indigo-500 focus:border-indigo-500"
                          placeholder="1234"
                          maxLength={6}
                        />
                        <button 
                          onClick={handleEmailUpdateStep2}
                          disabled={otpLoading}
                          className="px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-md hover:bg-emerald-700 disabled:opacity-50"
                        >
                            {otpLoading ? 'Verifying...' : 'Verify'}
                        </button>
                        <button onClick={() => setEmailStep('input')} className="px-4 py-2 border border-slate-300 text-slate-700 text-sm font-medium rounded-md hover:bg-slate-50">Back</button>
                    </div>
                </div>
            )}
        </div>

        {/* Password */}
        <div>
            <h3 className="text-lg font-medium text-slate-900 border-b border-slate-200 pb-2 mb-4">Change Password</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-700">Current Password</label>
                    <input type="password" name="current" value={passwordData.current} onChange={handlePasswordChange} className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                </div>
                <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-700">New Password</label>
                    <input type="password" name="new" value={passwordData.new} onChange={handlePasswordChange} className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                </div>
                <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-700">Confirm Password</label>
                    <input type="password" name="confirm" value={passwordData.confirm} onChange={handlePasswordChange} className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                </div>
            </div>
            <div className="pt-4">
                <button onClick={handlePasswordUpdate} className="px-4 py-2 border border-slate-300 text-slate-700 text-sm font-medium rounded-md hover:bg-slate-50 shadow-sm transition-colors">Update Password</button>
            </div>
        </div>

        {/* 2FA */}
        <div>
            <h3 className="text-lg font-medium text-slate-900 border-b border-slate-200 pb-2 mb-4">Two-Factor Authentication</h3>
            <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg bg-white">
                <div className="flex items-start gap-4">
                    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                        <Smartphone size={24} />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-slate-900">Authenticator App</p>
                        <p className="text-sm text-slate-500 mt-1">Use an app like Google Authenticator or Authy to generate verification codes.</p>
                    </div>
                </div>
                <button 
                    onClick={() => setIs2FAEnabled(!is2FAEnabled)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${is2FAEnabled ? 'bg-emerald-600' : 'bg-slate-200'}`}
                >
                    <span className={`${is2FAEnabled ? 'translate-x-6' : 'translate-x-1'} inline-block h-4 w-4 transform rounded-full bg-white transition-transform`} />
                </button>
            </div>
        </div>

        {/* Devices */}
        <div>
            <h3 className="text-lg font-medium text-slate-900 border-b border-slate-200 pb-2 mb-4">Connected Devices</h3>
            <div className="border border-slate-200 rounded-lg bg-white divide-y divide-slate-100">
                {devices.map(device => (
                    <div key={device.id} className="flex items-center justify-between p-4">
                        <div className="flex items-center gap-4">
                            <device.icon size={20} className="text-slate-400" />
                            <div>
                                <p className="text-sm font-bold text-slate-900 flex items-center gap-2">
                                    {device.name} {device.current && <span className="text-[10px] bg-emerald-100 text-emerald-700 px-1.5 rounded border border-emerald-200">Current</span>}
                                </p>
                                <p className="text-xs text-slate-500">{device.os} • {device.browser} • {device.lastActive}</p>
                            </div>
                        </div>
                        {!device.current && (
                            <button onClick={() => handleLogoutDevice(device.id)} className="text-slate-400 hover:text-red-600 p-2 hover:bg-slate-50 rounded-md transition-colors" title="Log out">
                                <LogOut size={16} />
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>

        {/* Login History */}
        <div>
            <h3 className="text-lg font-medium text-slate-900 border-b border-slate-200 pb-2 mb-4">Login History</h3>
            <div className="border border-slate-200 rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-4 py-2 text-left text-xs font-bold text-slate-500 uppercase">Date</th>
                            <th className="px-4 py-2 text-left text-xs font-bold text-slate-500 uppercase">Location</th>
                            <th className="px-4 py-2 text-left text-xs font-bold text-slate-500 uppercase">Device</th>
                            <th className="px-4 py-2 text-right text-xs font-bold text-slate-500 uppercase">IP</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                        {loginHistory.map(login => (
                            <tr key={login.id}>
                                <td className="px-4 py-3 text-sm text-slate-900">{login.date}</td>
                                <td className="px-4 py-3 text-sm text-slate-500 flex items-center gap-1"><MapPin size={12} /> {login.location}</td>
                                <td className="px-4 py-3 text-sm text-slate-500">{login.device}</td>
                                <td className="px-4 py-3 text-sm text-slate-500 text-right font-mono">{login.ip}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  );

  const renderNotifications = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
       <div>
          <h3 className="text-lg font-medium text-slate-900 border-b border-slate-200 pb-2 mb-4">Notification Preferences</h3>
          <div className="space-y-6">
              {[
                  { id: 'email', label: 'Email Notifications', desc: 'Receive updates, tips, and alerts via email.' },
                  { id: 'inApp', label: 'In-App Alerts', desc: 'Get notified within the dashboard about real-time events.' },
                  { id: 'digest', label: 'Weekly Digest', desc: 'A summary of your performance delivered every Monday.' }
              ].map(setting => (
                  <div key={setting.id} className="flex items-start justify-between">
                      <div>
                          <p className="text-sm font-medium text-slate-900">{setting.label}</p>
                          <p className="text-sm text-slate-500">{setting.desc}</p>
                      </div>
                      <button 
                        onClick={() => toggleNotification(setting.id as any)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${userProfile.notifications[setting.id as keyof typeof userProfile.notifications] ? 'bg-indigo-600' : 'bg-slate-200'}`}
                      >
                        <span className={`${userProfile.notifications[setting.id as keyof typeof userProfile.notifications] ? 'translate-x-6' : 'translate-x-1'} inline-block h-4 w-4 transform rounded-full bg-white transition-transform`} />
                      </button>
                  </div>
              ))}
          </div>
       </div>
    </div>
  );

  const renderData = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
        <div>
            <h3 className="text-lg font-medium text-slate-900 border-b border-slate-200 pb-2 mb-4">Data Management</h3>
            
            <div className="bg-white border border-slate-200 rounded-lg p-6 mb-6">
                <div className="flex items-start gap-4">
                    <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
                        <AlertCircle size={24} />
                    </div>
                    <div>
                        <h4 className="text-sm font-bold text-slate-900">Reset Demo Data</h4>
                        <p className="text-sm text-slate-500 mt-1 mb-4">This action will clear all generated leads, campaigns, and activity logs, returning the dashboard to its initial state.</p>
                        <button 
                          onClick={handleClearCache}
                          className="px-4 py-2 bg-white border border-slate-300 text-slate-700 text-sm font-medium rounded-md hover:bg-slate-50 shadow-sm transition-colors"
                        >
                            Reset Application Data
                        </button>
                    </div>
                </div>
            </div>

            <div className="bg-red-50 border border-red-100 rounded-lg p-6">
                <h4 className="text-sm font-bold text-red-900">Delete Account</h4>
                <p className="text-sm text-red-700 mt-1 mb-4">Permanently remove your account and all associated data. This action cannot be undone.</p>
                <button className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 shadow-sm transition-colors">
                    Delete Account
                </button>
            </div>
        </div>
    </div>
  );

  const tabs: { id: SettingsTab; label: string; icon: any }[] = [
      { id: 'general', label: 'General', icon: User },
      { id: 'billing', label: 'Billing', icon: CreditCard },
      { id: 'security', label: 'Security', icon: Lock },
      { id: 'notifications', label: 'Notifications', icon: Bell },
      { id: 'data', label: 'Data & Privacy', icon: Database },
  ];

  return (
    <div className="flex flex-col h-full bg-slate-50">
      
      {/* Settings Header */}
      <div className="bg-white border-b border-slate-200 px-8 py-6">
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500 text-sm mt-1">Manage your account settings and preferences.</p>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden max-w-7xl mx-auto w-full p-6">
          
          {/* Left Sidebar Navigation */}
          <nav className="w-64 flex-shrink-0 pr-8 hidden md:block">
              <div className="space-y-1">
                  {tabs.map(tab => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                            activeTab === tab.id 
                            ? 'bg-slate-200 text-slate-900' 
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                          <div className="flex items-center gap-3">
                              <tab.icon size={18} className={activeTab === tab.id ? 'text-slate-900' : 'text-slate-400'} />
                              {tab.label}
                          </div>
                          {activeTab === tab.id && <ChevronRight size={14} className="text-slate-400" />}
                      </button>
                  ))}
              </div>
          </nav>

          {/* Mobile Navigation (Dropdown) */}
          <div className="md:hidden mb-6 w-full">
              <select 
                className="w-full bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5"
                value={activeTab}
                onChange={(e) => setActiveTab(e.target.value as SettingsTab)}
              >
                  {tabs.map(tab => (
                      <option key={tab.id} value={tab.id}>{tab.label}</option>
                  ))}
              </select>
          </div>

          {/* Right Content Panel */}
          <main className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 overflow-y-auto">
              <div className="p-8 max-w-3xl">
                  {activeTab === 'general' && renderGeneral()}
                  {activeTab === 'billing' && renderBilling()}
                  {activeTab === 'security' && renderSecurity()}
                  {activeTab === 'notifications' && renderNotifications()}
                  {activeTab === 'data' && renderData()}
              </div>
          </main>

      </div>
    </div>
  );
};

export default Settings;
