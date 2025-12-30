
import React, { useState, useEffect, useRef } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import YouTubeDiscovery from './components/YouTubeDiscovery';
import GoogleDiscovery from './components/GoogleDiscovery';
import LinkedInDiscovery from './components/LinkedInDiscovery';
import Companies from './components/Companies';
import YouTubeChannels from './components/YouTubeChannels';
import Leads from './components/Leads';
import Integrations from './components/Integrations';
import Alerts from './components/Alerts';
import ActivityLog from './components/ActivityLog';
import ExportData from './components/ExportData';
import Settings from './components/Settings';
import CampaignBuilder from './components/CampaignBuilder'; 
import Inbox from './components/Inbox'; 
import EmailSetupModal from './components/EmailSetupModal'; 
import ToolsPage from './components/ToolsPage'; 
import EcommercePage from './components/EcommercePage'; 
import UKCompanyLead from './components/UKCompanyLead';
import { Login } from './components/Login';
import { PanelLeft } from 'lucide-react';
import { useAppContext } from './context/AppContext';
import { isAuthenticated, getCurrentUser } from './services/backendApi';

const App: React.FC = () => {
  const [activeNav, setActiveNav] = useState('dashboard');
  const [settingsTab, setSettingsTab] = useState('general');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { userProfile, refreshData, isLoading, setUserProfileFromStorage } = useAppContext();
  const [showEmailSetup, setShowEmailSetup] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [showLoading, setShowLoading] = useState(true);
  const hasInitialized = useRef(false);

  // ALL HOOKS MUST BE CALLED BEFORE ANY CONDITIONAL RETURNS
  // Check authentication on mount - only once
  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    const checkAuth = async () => {
      try {
        const authenticated = isAuthenticated();
        setIsLoggedIn(authenticated);
        
        // If authenticated, user profile should already be set from localStorage in AppContext
        // Don't call refreshData here - AppContext will handle it
        if (authenticated) {
          // Set profile from storage immediately to prevent flicker
          setUserProfileFromStorage();
        }
      } catch (error) {
        console.error('Error checking auth:', error);
      } finally {
        // Use setTimeout to batch state updates and prevent flicker
        setTimeout(() => {
          setIsCheckingAuth(false);
        }, 0);
      }
    };
    checkAuth();
  }, [setUserProfileFromStorage]);

  // Check if user has not set up outreach email and has a valid profile loaded
  useEffect(() => {
    if (userProfile.email && userProfile.initial_outreach_email_set === false) {
       setShowEmailSetup(true);
    } else {
       setShowEmailSetup(false);
    }
  }, [userProfile.initial_outreach_email_set, userProfile.email]);

  // Add minimum display time for loading to prevent flicker
  useEffect(() => {
    if (!isCheckingAuth) {
      // Small delay before hiding loading to prevent flicker
      const timer = setTimeout(() => {
        setShowLoading(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isCheckingAuth]);

  const handleLoginSuccess = async () => {
    try {
      // Immediately set user profile from localStorage to prevent white screen
      setUserProfileFromStorage();
      setIsLoggedIn(true);
      setIsCheckingAuth(false);
      
      // Refresh data in background - don't wait for it to complete
      // This ensures the UI shows immediately
      refreshData().catch(err => {
        console.error('Error refreshing data after login:', err);
      });
    } catch (error) {
      console.error('Error after login:', error);
      // Still set logged in to true so user can see the app
      setUserProfileFromStorage();
      setIsLoggedIn(true);
      setIsCheckingAuth(false);
    }
  };

  const handleNavigate = (id: string, params?: any) => {
    setActiveNav(id);
    if (id === 'settings' && params) {
        setSettingsTab(params);
    } else {
        setSettingsTab('general');
    }
    setMobileMenuOpen(false);
  };

  // Show loading state only while checking auth (not after login if we have user data)
  if (isCheckingAuth || showLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Show login screen if not authenticated
  if (!isLoggedIn) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  const renderContent = () => {
    switch (activeNav) {
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'discovery-youtube':
        return <YouTubeDiscovery onNavigate={handleNavigate} />;
      case 'discovery-google':
        return <GoogleDiscovery onNavigate={handleNavigate} />;
      case 'discovery-linkedin':
        return <LinkedInDiscovery onNavigate={handleNavigate} />;
      case 'companies':
        return <Companies />;
      case 'uk_leads':
        return <UKCompanyLead />;
      case 'youtube_channels':
        return <YouTubeChannels />;
      case 'leads':
        return <Leads />;
      case 'campaigns':
        return <CampaignBuilder />;
      case 'inbox':
        return <Inbox />;
      case 'integrations':
        return <Integrations />;
      case 'alerts':
        return <Alerts />;
      case 'activity':
        return <ActivityLog />;
      case 'export':
        return <ExportData />;
      case 'settings':
        return <Settings initialTab={settingsTab} />;
      case 'tools':
        return <ToolsPage />;
      case 'ecommerce':
        return <EcommercePage />;
      default:
        // Handle parent clicks or other items default to dashboard or placeholder
        if (activeNav.startsWith('discovery')) {
          return (
             <div className="flex flex-col items-center justify-center h-[60vh] text-center">
                <p className="text-slate-400">Select a discovery source from the menu</p>
             </div>
          );
        }
        return (
          <div className="flex items-center justify-center h-[50vh] text-slate-400">
            Content for {activeNav}
          </div>
        );
    }
  };

  // Determine layout properties based on active page
  const isDiscovery = activeNav.startsWith('discovery');
  // Pages that take up full width (no padding)
  const isFullWidth = isDiscovery || activeNav === 'settings' || activeNav === 'inbox' || activeNav === 'campaigns';
  // Pages that manage their own internal scrolling/layout (e.g., split panes)
  const isFixedLayout = isDiscovery || ['inbox', 'campaigns', 'settings'].includes(activeNav);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex transition-colors duration-300">
      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-10 md:hidden backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      
      {/* Sidebar Component */}
      <div className={`md:block ${mobileMenuOpen ? 'block absolute z-20 h-full' : 'hidden'}`}>
        <Sidebar activeId={activeNav} onNavigate={handleNavigate} />
      </div>

      {/* Main Content */}
      <main 
        className={`flex-1 md:ml-64 transition-all duration-300 h-screen flex flex-col bg-slate-50 dark:bg-slate-950 
        ${isFullWidth ? 'p-0' : 'p-6 md:p-8'} 
        ${isFixedLayout ? 'overflow-hidden' : 'overflow-y-auto'}`}
      >
        
        {/* Mobile Menu Toggle (Absolute for full-width pages, Relative for others) */}
        <div className={`md:hidden ${isFullWidth ? 'absolute top-3 left-3 z-50' : 'mb-4'}`}>
            <button 
              className="p-2 bg-white/90 dark:bg-slate-800/90 backdrop-blur shadow-md rounded-full text-slate-600 dark:text-slate-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <PanelLeft size={20} />
            </button>
        </div>

        {/* Dynamic Content */}
        {renderContent()}

        {/* Email Setup Modal */}
        <EmailSetupModal 
           isOpen={showEmailSetup} 
           onClose={() => setShowEmailSetup(false)}
           onNavigateToIntegrations={() => handleNavigate('integrations')}
        />

      </main>
    </div>
  );
};

export default App;
