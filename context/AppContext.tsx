
import React, { createContext, useContext, useState, useEffect, useCallback, useRef, ReactNode } from 'react';
import { Lead, Integration, ActivityItem, UserProfile, Channel, Campaign, Alert, Conversation, LeadList, PlanTier } from '../types';
import { api } from '../services/api';
import { backendApi, isAuthenticated, getCurrentUser } from '../services/backendApi';

interface AppContextType {
  leads: Lead[];
  integrations: Integration[];
  activityLog: ActivityItem[];
  campaigns: Campaign[];
  alerts: Alert[];
  conversations: Conversation[];
  userProfile: UserProfile;
  lists: LeadList[];
  isLoading: boolean;
  
  // Actions
  addLead: (lead: Omit<Lead, 'id' | 'dateAdded'>) => Promise<void>;
  createList: (name: string) => Promise<void>; // Added
  toggleIntegration: (id: string) => Promise<void>;
  updateProfile: (profile: Partial<UserProfile>) => Promise<void>;
  updatePlan: (plan: PlanTier) => Promise<void>; // New Action
  addActivity: (text: string, type: ActivityItem['type']) => Promise<void>;
  clearData: () => Promise<void>;
  refreshData: () => Promise<void>;
  setUserProfileFromStorage: () => void;

  // Campaign Actions
  saveCampaign: (campaign: Campaign) => Promise<void>;
  deleteCampaign: (id: string) => Promise<void>;
  enrollLeadInCampaign: (leadName: string, campaignId: string) => Promise<void>;
  
  // Inbox Actions
  sendMessage: (conversationId: string, body: string) => Promise<void>;
  sendDirectEmail: (leadId: string, subject: string, body: string) => Promise<void>;
  markConversationRead: (id: string) => Promise<void>;
  markDealWon: (leadId: string) => Promise<void>;
  stopFollowUps: (leadId: string) => Promise<void>;
  reAddToCampaign: (leadId: string) => Promise<void>;

  // Simulation Actions
  runSequenceSimulation: (force?: boolean) => Promise<number>;
  simulateInteraction: (leadId: string, type: 'open' | 'reply') => Promise<void>;
  markAlertRead: (id: string) => Promise<void>;

  // Auth/Connect
  connectOAuthAccount: (provider: 'google' | 'outlook', code: string) => Promise<void>;
  connectSmtpAccount: (config: { email: string, host: string, port: string }) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Initialize user profile from localStorage if available (prevents white screen)
// This function is outside the component to avoid hook order issues
const initializeUserProfile = (): UserProfile => {
  const localUser = getCurrentUser();
  if (localUser) {
    return {
      name: localUser.name || '',
      email: localUser.email || '',
      darkMode: localUser.darkMode || false,
      plan: localUser.plan || 'free',
      notifications: localUser.notifications || { email: false, inApp: false, digest: false },
      initial_outreach_email_set: localUser.initial_outreach_email_set || false,
      outreach_email_id: localUser.outreach_email_id || null,
      credits: localUser.credits || { linkedin: 50, google: 50, youtube: 50 }
    };
  }
  return {
    name: '', 
    email: '', 
    darkMode: false, 
    plan: 'free',
    notifications: { email: false, inApp: false, digest: false },
    initial_outreach_email_set: false,
    outreach_email_id: null,
    credits: { linkedin: 50, google: 50, youtube: 50 }
  };
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // All hooks must be called in the same order every render
  const [leads, setLeads] = useState<Lead[]>([]);
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [activityLog, setActivityLog] = useState<ActivityItem[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [lists, setLists] = useState<LeadList[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile>(() => initializeUserProfile());
  const [isLoading, setIsLoading] = useState(false); // Start as false - we initialize from localStorage immediately

  // Set user profile from localStorage immediately (for login flow)
  const setUserProfileFromStorage = () => {
    const localUser = getCurrentUser();
    if (localUser) {
      setUserProfile({
        name: localUser.name || '',
        email: localUser.email || '',
        darkMode: localUser.darkMode || false,
        plan: localUser.plan || 'free',
        notifications: localUser.notifications || { email: false, inApp: false, digest: false },
        initial_outreach_email_set: localUser.initial_outreach_email_set || false,
        outreach_email_id: localUser.outreach_email_id || null,
        credits: localUser.credits || { linkedin: 50, google: 50, youtube: 50 }
      });
      setIsLoading(false); // Stop loading since we have user data
    }
  };

  // Dark Mode Effect
  useEffect(() => {
    if (userProfile.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [userProfile.darkMode]);

  const refreshData = useCallback(async () => {
    try {
      // Batch state updates to prevent flicker
      setIsLoading(true);
      
      // Check if user is authenticated with backend
      const authenticated = isAuthenticated();
      
      let userData: UserProfile;
      
      if (authenticated) {
        // First, immediately set user from localStorage to prevent white screen
        const localUser = getCurrentUser();
        if (localUser) {
          setUserProfile({
            name: localUser.name || '',
            email: localUser.email || '',
            darkMode: localUser.darkMode || false,
            plan: localUser.plan || 'free',
            notifications: localUser.notifications || { email: false, inApp: false, digest: false },
            initial_outreach_email_set: localUser.initial_outreach_email_set || false,
            outreach_email_id: localUser.outreach_email_id || null,
            credits: localUser.credits || { linkedin: 50, google: 50, youtube: 50 }
          });
        }
        
        try {
          // Then try to fetch fresh user profile from backend
          const backendUser = await backendApi.user.getProfile();
          userData = {
            name: backendUser.name || '',
            email: backendUser.email || '',
            darkMode: backendUser.darkMode || false,
            plan: backendUser.plan || 'free',
            notifications: backendUser.notifications || { email: false, inApp: false, digest: false },
            initial_outreach_email_set: backendUser.initial_outreach_email_set || false,
            outreach_email_id: backendUser.outreach_email_id || null,
            credits: backendUser.credits || { linkedin: 50, google: 50, youtube: 50 }
          };
        } catch (backendError) {
          console.error("Failed to fetch user from backend:", backendError);
          // Use localStorage user data if backend fails
          if (localUser) {
            userData = {
              name: localUser.name || '',
              email: localUser.email || '',
              darkMode: localUser.darkMode || false,
              plan: localUser.plan || 'free',
              notifications: localUser.notifications || { email: false, inApp: false, digest: false },
              initial_outreach_email_set: localUser.initial_outreach_email_set || false,
              outreach_email_id: localUser.outreach_email_id || null,
              credits: localUser.credits || { linkedin: 50, google: 50, youtube: 50 }
            };
          } else {
            // Use default if nothing available
            userData = {
              name: '', 
              email: '', 
              darkMode: false, 
              plan: 'free',
              notifications: { email: false, inApp: false, digest: false },
              initial_outreach_email_set: false,
              outreach_email_id: null,
              credits: { linkedin: 50, google: 50, youtube: 50 }
            };
          }
        }
      } else {
        // Not authenticated, use mock data
        userData = await api.user.get();
      }

      // Fetch other data (using backend API if authenticated, otherwise mock)
      const [leadsData, integrationsData, activityData, campaignsData, alertsData, inboxData, listsData] = await Promise.allSettled([
        authenticated ? backendApi.leads.getAll().catch(() => []) : api.leads.getAll(),
        api.integrations.getAll(),
        authenticated ? backendApi.activity.getAll().catch(() => []) : api.activity.getAll(),
        api.outreach.getCampaigns(),
        authenticated ? backendApi.alerts.getAll().catch(() => []) : api.alerts.getAll(),
        authenticated ? backendApi.conversations.getAll().catch(() => []) : api.inbox.getAll(),
        authenticated ? backendApi.lists.getAll().catch(() => []) : api.lists.getAll()
      ]);

      setLeads(leadsData.status === 'fulfilled' ? leadsData.value : []);
      setIntegrations(integrationsData.status === 'fulfilled' ? integrationsData.value : []);
      setActivityLog(activityData.status === 'fulfilled' ? activityData.value : []);
      setUserProfile(userData);
      setCampaigns(campaignsData.status === 'fulfilled' ? campaignsData.value : []);
      setAlerts(alertsData.status === 'fulfilled' ? alertsData.value : []);
      setConversations(inboxData.status === 'fulfilled' ? inboxData.value : []);
      setLists(listsData.status === 'fulfilled' ? listsData.value : []);
    } catch (error) {
      console.error("Failed to fetch data:", error);
      // Set default values to prevent white screen
      setUserProfile({
        name: getCurrentUser()?.name || '', 
        email: getCurrentUser()?.email || '', 
        darkMode: false, 
        plan: 'free',
        notifications: { email: false, inApp: false, digest: false },
        initial_outreach_email_set: false,
        outreach_email_id: null,
        credits: { linkedin: 50, google: 50, youtube: 50 }
      });
    } finally {
      setIsLoading(false);
    }
  }, []); // Empty deps - refreshData doesn't depend on any props or state that changes

  // Only refresh data on mount if user is authenticated, otherwise use mock data
  // Use ref to prevent duplicate calls
  const hasLoadedInitialData = useRef(false);

  useEffect(() => {
    if (hasLoadedInitialData.current) return;
    hasLoadedInitialData.current = true;
    
    let mounted = true;
    
    const loadInitialData = async () => {
      try {
        // Small delay to prevent flicker - let UI render first
        await new Promise(resolve => setTimeout(resolve, 100));
        
        if (!mounted) return;
        
        if (isAuthenticated()) {
          // User is authenticated, refresh from backend
          await refreshData();
        } else {
          // Not authenticated, use mock data
          await refreshData();
        }
      } catch (err) {
        console.error('Error in initial refreshData:', err);
        if (mounted) {
          setIsLoading(false);
        }
      }
    };
    
    loadInitialData();
    
    return () => {
      mounted = false;
    };
  }, [refreshData]); // Now refreshData is stable from useCallback

  const addLead = async (leadData: Omit<Lead, 'id' | 'dateAdded'>) => {
    await api.leads.create(leadData);
    await refreshData();
  };

  const createList = async (name: string) => {
    await api.lists.create(name);
    await refreshData();
  };

  const toggleIntegration = async (id: string) => {
    await api.integrations.toggle(id);
    await refreshData();
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    await api.user.update(updates);
    await refreshData();
  };

  const updatePlan = async (plan: PlanTier) => {
    await api.user.upgradePlan(plan);
    await refreshData();
  };

  const addActivity = async (text: string, type: ActivityItem['type']) => {
    await api.activity.log(text, type);
    await refreshData();
  };

  const clearData = async () => {
    await api.user.reset();
    window.location.reload();
  };

  // Campaign Actions
  const saveCampaign = async (campaign: Campaign) => {
    await api.outreach.saveCampaign(campaign);
    await refreshData();
  };

  const deleteCampaign = async (id: string) => {
    await api.outreach.deleteCampaign(id);
    await refreshData();
  }

  const enrollLeadInCampaign = async (leadName: string, campaignId: string) => {
    await api.outreach.addLeadToCampaign(leadName, campaignId);
    await refreshData();
  }

  // Inbox Actions
  const sendMessage = async (conversationId: string, body: string) => {
      await api.inbox.reply(conversationId, body);
      await refreshData();
  };

  const sendDirectEmail = async (leadId: string, subject: string, body: string) => {
      await api.outreach.sendEmail(leadId, subject, body);
      await refreshData();
  };

  const markConversationRead = async (id: string) => {
      await api.inbox.markAsRead(id);
      await refreshData();
  };

  const markDealWon = async (leadId: string) => {
      await api.inbox.markDealWon(leadId);
      await refreshData();
  };

  const stopFollowUps = async (leadId: string) => {
      await api.inbox.stopFollowUps(leadId);
      await refreshData();
  };

  const reAddToCampaign = async (leadId: string) => {
      await api.inbox.reAddToCampaign(leadId);
      await refreshData();
  };

  // Simulation
  const runSequenceSimulation = async (force: boolean = false) => {
      const count = await api.outreach.runSequenceEngine(force);
      await refreshData();
      return count;
  };

  const simulateInteraction = async (leadId: string, type: 'open' | 'reply') => {
      await api.outreach.simulateLeadInteraction(leadId, type);
      await refreshData();
  };

  const markAlertRead = async (id: string) => {
      await api.alerts.markAsRead(id);
      await refreshData();
  };
  
  const connectOAuthAccount = async (provider: 'google' | 'outlook', code: string) => {
      await api.outreach.oauthConnect(provider, code);
      await refreshData();
  };
  
  const connectSmtpAccount = async (config: { email: string, host: string, port: string }) => {
      await api.outreach.smtpManualConnect(config);
      await refreshData();
  };

  return (
    <AppContext.Provider value={{
      leads,
      integrations,
      activityLog,
      userProfile,
      campaigns,
      alerts,
      conversations,
      lists,
      isLoading,
      addLead,
      createList,
      toggleIntegration,
      updateProfile,
      updatePlan,
      addActivity,
      clearData,
      refreshData,
      setUserProfileFromStorage,
      saveCampaign,
      deleteCampaign,
      enrollLeadInCampaign,
      sendMessage,
      sendDirectEmail,
      markConversationRead,
      markDealWon,
      stopFollowUps,
      reAddToCampaign,
      runSequenceSimulation,
      simulateInteraction,
      markAlertRead,
      connectOAuthAccount,
      connectSmtpAccount
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};