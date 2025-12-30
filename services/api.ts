
import { 
  Lead, 
  Integration, 
  ActivityItem, 
  UserProfile, 
  Campaign, 
  Alert, 
  Conversation, 
  LeadList,
  Channel,
  CompanyResult,
  LinkedInProfile,
  StatMetric,
  ChartDataPoint,
  PlanTier
} from '../types';
import { 
  MOCK_CHANNELS, 
  MOCK_COMPANIES, 
  MOCK_PEOPLE,
  INITIAL_CHART_DATA
} from '../constants';

// Initial Mock Data
const INITIAL_INTEGRATIONS: Integration[] = [
    { 
      id: 'salesforce', 
      name: 'Salesforce', 
      description: "Find ideal prospects, enrich your records, clean up stale contacts, and bi-directionally sync all activities.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['CRM'],
      minPlan: 'enterprise'
    },
    { 
      id: 'hubspot', 
      name: 'HubSpot', 
      description: "Our bi-directional sync and database of 200M+ business contacts makes Hubspot great at outbound & inbound.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['CRM'],
      minPlan: 'pro'
    },
    { 
      id: 'pipedrive', 
      name: 'Pipedrive', 
      description: "Our bi-directional sync and database of 200M+ business contacts makes Pipedrive great at outbound & inbound.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['CRM', 'NEW'],
      minPlan: 'pro'
    },
    { 
      id: 'zoho-crm', 
      name: 'Zoho CRM', 
      description: "Create and manage records in Zoho CRM.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Workflow'],
      minPlan: 'pro'
    },
    { 
      id: 'outreach', 
      name: 'Outreach', 
      description: "Deploy ZakVibe prospects directly to an Outreach sequence.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Sales Engagement'],
      minPlan: 'enterprise'
    },
    { 
      id: 'salesloft', 
      name: 'Salesloft', 
      description: "Deploy ZakVibe prospects directly to a Salesloft cadence.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Sales Engagement'],
      minPlan: 'enterprise'
    },
    { 
      id: 'zapier', 
      name: 'Zapier', 
      description: "Avoid repetitive tasks and create automations between ZakVibe and over 2,000 web apps.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Automation'],
      minPlan: 'free'
    },
    { 
      id: 'api-integration', 
      name: 'API', 
      description: "Programmatically access ZakVibe's primary functions.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Developer'],
      minPlan: 'enterprise'
    },
    { 
      id: 'sso', 
      name: 'Single Sign On', 
      description: "Configure your identity provider details to allow your team to access ZakVibe via SSO.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Security'],
      minPlan: 'enterprise'
    },
    { 
      id: 'google-sheets', 
      name: 'Google Sheets', 
      description: "Create and manage spreadsheets, add data to existing sheets.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Workflow'],
      minPlan: 'free'
    },
    { 
      id: 'airtable', 
      name: 'Airtable', 
      description: "Create and manage records, tables, and data in Airtable - the all-in-one collaborative workspace.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Workflow'],
      minPlan: 'free'
    },
    { 
      id: 'notion', 
      name: 'Notion', 
      description: "Create and manage pages, databases, and content in Notion - the all-in-one workspace.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Workflow'],
      minPlan: 'free'
    },
    { 
      id: 'coda', 
      name: 'Coda', 
      description: "Create and manage documents, tables, and data in Coda - the all-in-one collaborative workspace.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Workflow'],
      minPlan: 'free'
    },
    { 
      id: 'trello', 
      name: 'Trello', 
      description: "Create and manage Trello boards, lists, and cards.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Workflow'],
      minPlan: 'free'
    },
    { 
      id: 'asana', 
      name: 'Asana', 
      description: "Asana is a project management tool that helps teams track and manage their work.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Workflow'],
      minPlan: 'pro'
    },
    { 
      id: 'clickup', 
      name: 'ClickUp', 
      description: "Create and manage documents and pages in ClickUp - the all-in-one project management platform.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Workflow'],
      minPlan: 'pro'
    },
    { 
      id: 'servicenow', 
      name: 'ServiceNow', 
      description: "Create and manage ServiceNow tickets and incidents.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Workflow'],
      minPlan: 'enterprise'
    },
    { 
      id: 'zendesk', 
      name: 'Zendesk', 
      description: "Create and manage Zendesk tickets and users.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Workflow'],
      minPlan: 'pro'
    },
    { 
      id: 'intercom', 
      name: 'Intercom', 
      description: "Create and manage Intercom contacts and conversations.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Workflow'],
      minPlan: 'pro'
    },
    { 
      id: 'amplitude', 
      name: 'Amplitude', 
      description: "Send analytics events to Amplitude for tracking and analysis.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Workflow'],
      minPlan: 'enterprise'
    },
    { 
      id: 'mixpanel', 
      name: 'Mixpanel', 
      description: "Send analytics events and user data to Mixpanel for tracking and analysis.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Workflow'],
      minPlan: 'enterprise'
    },
    { 
      id: 'segment', 
      name: 'Segment', 
      description: "Send analytics events and user data to Segment for tracking and analysis.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Workflow'],
      minPlan: 'enterprise'
    },
    { 
      id: 'google-docs', 
      name: 'Google Docs', 
      description: "Create and manage documents in Google Docs.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Workflow'],
      minPlan: 'free'
    },
    { 
      id: 'sendgrid', 
      name: 'SendGrid', 
      description: "Connect with SendGrid to more safely send high volumes of emails.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Email'],
      minPlan: 'pro'
    },
    { 
      id: 'mailgun', 
      name: 'Mailgun', 
      description: "Connect with Mailgun to more safely send high volumes of emails.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Email'],
      minPlan: 'pro'
    },
    { 
      id: 'klaviyo', 
      name: 'Klaviyo', 
      description: "Create and manage email campaigns, lists, and customer profiles with Klaviyo's powerful marketing automation platform.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Workflow'],
      minPlan: 'pro'
    },
    { 
      id: 'mailchimp', 
      name: 'Mailchimp', 
      description: "Create and manage email campaigns, audiences, and contacts with Mailchimp's powerful marketing platform.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Workflow'],
      minPlan: 'pro'
    },
    { 
      id: 'hubspot-enrich', 
      name: 'HubSpot Data Enrichment', 
      description: "Use ZakVibe's database of 250M+ business contacts and 60M+ companies to enrich your HubSpot data.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Data'],
      minPlan: 'pro'
    },
    { 
      id: 'slack', 
      name: 'Slack', 
      description: "Receive alerts directly in Slack to help you stay on top of high-priority actions.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Communication'],
      minPlan: 'free'
    },
    { 
      id: 'zoom', 
      name: 'Zoom', 
      description: "Connect your Zoom account to get insights and analytics from video call meetings.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Communication'],
      minPlan: 'pro'
    },
    { 
      id: 'google-meet', 
      name: 'Google Meet', 
      description: "Connect your Google Meet account to get insights and analytics from video call meetings.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Communication'],
      minPlan: 'pro'
    },
    { 
      id: 'microsoft-teams', 
      name: 'Microsoft Teams', 
      description: "Connect your Teams account to get insights and analytics from video call meetings.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['Communication'],
      minPlan: 'enterprise'
    },
    { 
      id: 'greenhouse', 
      name: 'Greenhouse', 
      description: "Deploy ZakVibe prospects directly to Greenhouse.", 
      status: 'disconnected', 
      enabled: false,
      badges: ['ATS'],
      minPlan: 'enterprise'
    },
    { 
      id: 'telegram', 
      name: 'Telegram', 
      description: 'Connect Telegram for alerts and fast messaging.', 
      status: 'disconnected', 
      enabled: false,
      badges: ['Communication'],
      minPlan: 'free'
    },
    { 
      id: 'whatsapp', 
      name: 'WhatsApp', 
      description: 'Direct messaging and automated campaigns.', 
      status: 'disconnected', 
      enabled: false,
      badges: ['Communication'],
      minPlan: 'pro'
    }
];

const INITIAL_USER: UserProfile = {
  name: 'Demo User',
  email: 'demo@zakvibe.com',
  darkMode: false,
  plan: 'free', 
  notifications: { email: true, inApp: true, digest: false },
  initial_outreach_email_set: false,
  outreach_email_id: null,
  credits: {
    linkedin: 50,
    google: 50,
    youtube: 50
  }
};

const SEARCH_COST = 5;

// In-memory state
let leads: Lead[] = [];
let integrations: Integration[] = [...INITIAL_INTEGRATIONS];
let activities: ActivityItem[] = [];
let user: UserProfile = { ...INITIAL_USER };
let campaigns: Campaign[] = [];
let alerts: Alert[] = [];
let conversations: Conversation[] = [];
let lists: LeadList[] = [
    { id: 'l1', name: 'Hot Leads', count: 0 },
    { id: 'l2', name: 'Tech Startups', count: 0 }
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const PLAN_LEVELS: Record<PlanTier, number> = {
    free: 0,
    pro: 1,
    enterprise: 2
};

const generateMockSyncedData = (source: string) => {
    const timestamp = new Date().toISOString();
    
    if(['salesforce', 'hubspot', 'pipedrive', 'zoho-crm'].includes(source)) {
        const newLeads: Lead[] = [
            {
                id: `sync-${source}-${Date.now()}-1`,
                name: `${source.charAt(0).toUpperCase() + source.slice(1)} Lead A`,
                description: `Imported via ${source} bi-directional sync`,
                location: 'San Francisco, CA',
                source: 'google',
                score: 85,
                risk: 'low',
                initials: 'LA',
                avatarColor: 'bg-blue-500',
                dateAdded: timestamp,
                status: 'new'
            },
            {
                id: `sync-${source}-${Date.now()}-2`,
                name: `${source.charAt(0).toUpperCase() + source.slice(1)} Lead B`,
                description: `Imported via ${source} bi-directional sync`,
                location: 'New York, NY',
                source: 'linkedin',
                score: 72,
                risk: 'medium',
                initials: 'LB',
                avatarColor: 'bg-green-500',
                dateAdded: timestamp,
                status: 'contacted'
            }
        ];
        leads = [...newLeads, ...leads];
        
        activities.unshift({
            id: `act-sync-${Date.now()}`,
            text: `Synced 2 new leads from ${source}`,
            timestamp: timestamp,
            type: 'integration',
            date: new Date()
        });
    }
    
    if(['zoom', 'google-meet', 'microsoft-teams', 'slack'].includes(source)) {
        activities.unshift({
            id: `act-conn-${Date.now()}`,
            text: `Securely connected to ${source}`,
            timestamp: timestamp,
            type: 'system',
            date: new Date()
        });
    }
};

export const api = {
    leads: {
        getAll: async () => {
            await delay(100);
            return [...leads];
        },
        create: async (lead: Omit<Lead, 'id' | 'dateAdded'>) => {
            await delay(200);
            const newLead: Lead = {
                ...lead,
                id: Math.random().toString(36).substr(2, 9),
                dateAdded: new Date().toISOString()
            };
            leads = [newLead, ...leads];
            activities.unshift({
                id: Math.random().toString(36).substr(2, 9),
                text: `New lead added: ${lead.name}`,
                timestamp: new Date().toISOString(),
                type: 'lead',
                date: new Date()
            });
            return newLead;
        }
    },
    integrations: {
        getAll: async () => {
            await delay(100);
            const userLevel = PLAN_LEVELS[user.plan];
            return integrations.map(integration => ({
                ...integration,
                isLocked: userLevel < PLAN_LEVELS[integration.minPlan]
            }));
        },
        toggle: async (id: string) => {
            const integration = integrations.find(i => i.id === id);
            if (!integration) return;

            const userLevel = PLAN_LEVELS[user.plan];
            if (userLevel < PLAN_LEVELS[integration.minPlan]) {
                throw new Error("UPGRADE_REQUIRED");
            }

            if (!integration.enabled) {
                await delay(800); 
                integrations = integrations.map(i => 
                    i.id === id ? { ...i, enabled: true, status: 'connected', lastSynced: new Date().toLocaleString() } : i
                );
                generateMockSyncedData(id);
            } else {
                await delay(300);
                integrations = integrations.map(i => 
                    i.id === id ? { ...i, enabled: false, status: 'disconnected', lastSynced: undefined } : i
                );
            }
        }
    },
    activity: {
        getAll: async () => {
            await delay(100);
            return [...activities];
        },
        log: async (text: string, type: ActivityItem['type']) => {
            activities.unshift({
                id: Math.random().toString(36).substr(2, 9),
                text,
                timestamp: new Date().toISOString(),
                type,
                date: new Date()
            });
        }
    },
    user: {
        get: async () => {
            await delay(100);
            return { ...user };
        },
        update: async (updates: Partial<UserProfile>) => {
            user = { ...user, ...updates };
            return user;
        },
        reset: async () => {
            leads = [];
            integrations = [...INITIAL_INTEGRATIONS];
            activities = [];
            user = { ...INITIAL_USER };
            campaigns = [];
            alerts = [];
            conversations = [];
        },
        upgradePlan: async (plan: PlanTier) => {
            await delay(500);
            user.plan = plan;
            user.credits = { linkedin: 100, google: 100, youtube: 100 };
            return user;
        }
    },
    outreach: {
        getCampaigns: async () => {
            await delay(100);
            return [...campaigns];
        },
        saveCampaign: async (campaign: Campaign) => {
            const existingIndex = campaigns.findIndex(c => c.id === campaign.id);
            if (existingIndex >= 0) campaigns[existingIndex] = campaign;
            else campaigns.push(campaign);
        },
        deleteCampaign: async (id: string) => {
            campaigns = campaigns.filter(c => c.id !== id);
        },
        addLeadToCampaign: async (leadName: string, campaignId: string) => {
            await delay(300);
            const camp = campaigns.find(c => c.id === campaignId);
            if (camp) {
                camp.leadsCount = (camp.leadsCount || 0) + 1;
                const lead = leads.find(l => l.name === leadName);
                if(lead) {
                    lead.campaignId = campaignId;
                    lead.status = 'contacted';
                }
            }
        },
        sendEmail: async (recipient: string, subject: string, body: string) => {
             await delay(400);
             conversations.unshift({
                 id: Math.random().toString(36).substr(2,9),
                 leadId: 'temp-' + Date.now(),
                 leadName: recipient,
                 leadAvatarColor: 'bg-indigo-500',
                 leadInitials: recipient.substring(0,2).toUpperCase(),
                 subject: subject,
                 messages: [{
                     id: Math.random().toString(),
                     sender: 'user',
                     body: body,
                     timestamp: new Date().toISOString(),
                     subject
                 }],
                 lastMessageAt: new Date().toISOString(),
                 isRead: true,
                 needsAction: false,
                 isArchived: false,
                 isDealWon: false,
                 opportunityScore: 50
             });
        },
        // Fix: Added force parameter to match context call
        runSequenceEngine: async (force?: boolean) => 0,
        // Fix: Added leadId and type parameters to match context call
        simulateLeadInteraction: async (leadId: string, type: 'open' | 'reply') => {},
        // Fix: Added code parameter to match context call
        oauthConnect: async (provider: string, code: string) => {
             await delay(500);
             user.initial_outreach_email_set = true;
             user.email = 'demo@zakvibe.com';
        },
        smtpManualConnect: async (config: any) => {
             await delay(500);
             user.initial_outreach_email_set = true;
             user.email = config.email;
        }
    },
    alerts: {
        getAll: async () => {
            await delay(100);
            return [...alerts];
        },
        markAsRead: async (id: string) => {
             alerts = alerts.map(a => a.id === id ? { ...a, read: true } : a);
        }
    },
    inbox: {
        getAll: async () => {
             await delay(100);
             return [...conversations];
        },
        reply: async (conversationId: string, body: string) => {
             const conv = conversations.find(c => c.id === conversationId);
             if(conv) {
                 conv.messages.push({
                     id: Math.random().toString(),
                     sender: 'user',
                     body: body,
                     timestamp: new Date().toISOString()
                 });
                 conv.lastMessageAt = new Date().toISOString();
             }
        },
        markAsRead: async (id: string) => {
             const conv = conversations.find(c => c.id === id);
             if(conv) conv.isRead = true;
        },
        // Fix: Added leadId parameter to match context call
        markDealWon: async (leadId: string) => {},
        // Fix: Added leadId parameter to match context call
        stopFollowUps: async (leadId: string) => {},
        // Fix: Added leadId parameter to match context call
        reAddToCampaign: async (leadId: string) => {}
    },
    lists: {
        getAll: async () => {
             await delay(100);
             return lists.map(l => ({
                 ...l,
                 count: leads.filter(lead => lead.listIds?.includes(l.id)).length
             }));
        },
        create: async (name: string) => {
             lists.push({ id: Math.random().toString(36).substr(2,9), name, count: 0 });
        }
    },
    discovery: {
        // Fix: Added filters parameter to match component call
        searchChannels: async (filters: any) => {
            if (user.credits.youtube < SEARCH_COST) throw new Error("INSUFFICIENT_CREDITS");
            user.credits.youtube -= SEARCH_COST;
            await delay(500);
            return MOCK_CHANNELS.map(c => ({...c, id: Math.random().toString(36)}));
        },
        // Fix: Added filters parameter to match component call
        searchCompanies: async (filters: any) => {
            if (user.credits.google < SEARCH_COST) throw new Error("INSUFFICIENT_CREDITS");
            user.credits.google -= SEARCH_COST;
            await delay(800);
            return MOCK_COMPANIES.map(c => ({...c, id: Math.random().toString(36)}));
        },
        // Fix: Added filters parameter to match component call
        searchPeople: async (filters: any) => {
            if (user.credits.linkedin < SEARCH_COST) throw new Error("INSUFFICIENT_CREDITS");
            user.credits.linkedin -= SEARCH_COST;
            await delay(600);
            return MOCK_PEOPLE.map(p => ({...p, id: Math.random().toString(36)}));
        }
    },
    analytics: {
        getDashboardMetrics: async () => {
             await delay(200);
             return {
                 stats: { totalLeads: leads.length, replyRate: 12.5, dealsWon: 4, avgScore: 68 },
                 distribution: INITIAL_CHART_DATA
             };
        }
    }
};
