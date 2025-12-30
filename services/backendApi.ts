// Backend API Service - Connects to your Neon database backend

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function to get auth token
const getAuthToken = (): string | null => {
  return localStorage.getItem('auth_token');
};

// Helper function to make authenticated requests
const fetchWithAuth = async (url: string, options: RequestInit = {}) => {
  const token = getAuthToken();
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    // Token expired or invalid
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    window.location.href = '/login';
    throw new Error('Session expired');
  }

  if (!response.ok) {
    let errorMessage = 'Request failed';
    try {
      const errorData = await response.json();
      errorMessage = errorData.error || errorMessage;
    } catch (e) {
      // If response is not JSON, get text
      try {
        const text = await response.text();
        errorMessage = text || errorMessage;
      } catch (e2) {
        errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      }
    }
    throw new Error(errorMessage);
  }

  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return response.json();
  }
  
  // If not JSON, return text
  return response.text();
};

export const backendApi = {
  // Authentication
  auth: {
    register: async (email: string, password: string, name: string) => {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Registration failed');
      }

      const data = await response.json();
      localStorage.setItem('auth_token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      return data;
    },

    login: async (email: string, password: string) => {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Login failed');
      }

      const data = await response.json();
      localStorage.setItem('auth_token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      return data;
    },

    loginWithGoogle: async (googleToken: string) => {
      console.log('Calling Google login API:', `${API_BASE_URL}/auth/google`);
      
      try {
        const response = await fetch(`${API_BASE_URL}/auth/google`, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({ token: googleToken }),
        });

        console.log('Google login response status:', response.status);

        if (!response.ok) {
          let errorMessage = 'Google login failed';
          try {
            const errorData = await response.json();
            errorMessage = errorData.error || errorMessage;
          } catch (e) {
            const text = await response.text();
            errorMessage = text || `HTTP ${response.status}: ${response.statusText}`;
          }
          throw new Error(errorMessage);
        }

        const data = await response.json();
        localStorage.setItem('auth_token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        return data;
      } catch (fetchError: any) {
        // Network error (backend not running, CORS, etc.)
        if (fetchError.name === 'TypeError' && (fetchError.message.includes('fetch') || fetchError.message === 'Failed to fetch')) {
          throw new Error('Cannot connect to backend server. Please make sure the backend is running on http://localhost:5000. Run: cd backend && npm run dev');
        }
        throw fetchError;
      }
    },

    logout: () => {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    },

    verify: async () => {
      return fetchWithAuth('/auth/verify');
    },

    getGoogleAuthUrl: async () => {
      const response = await fetch(`${API_BASE_URL}/auth/google/url`);
      return response.json();
    }
  },

  // User
  user: {
    getProfile: async () => {
      return fetchWithAuth('/user/profile');
    },

    updateProfile: async (updates: any) => {
      return fetchWithAuth('/user/profile', {
        method: 'PATCH',
        body: JSON.stringify(updates),
      });
    },

    upgradePlan: async (plan: string) => {
      return fetchWithAuth('/user/upgrade', {
        method: 'POST',
        body: JSON.stringify({ plan }),
      });
    },

    getCredits: async () => {
      return fetchWithAuth('/user/credits');
    },

    deductCredits: async (type: string, amount: number) => {
      return fetchWithAuth('/user/credits/deduct', {
        method: 'POST',
        body: JSON.stringify({ type, amount }),
      });
    },
  },

  // Leads
  leads: {
    getAll: async () => {
      return fetchWithAuth('/leads');
    },

    create: async (lead: any) => {
      return fetchWithAuth('/leads', {
        method: 'POST',
        body: JSON.stringify(lead),
      });
    },

    update: async (id: string, updates: any) => {
      return fetchWithAuth(`/leads/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(updates),
      });
    },

    delete: async (id: string) => {
      return fetchWithAuth(`/leads/${id}`, {
        method: 'DELETE',
      });
    },

    addToList: async (leadId: string, listId: string) => {
      return fetchWithAuth(`/leads/${leadId}/lists/${listId}`, {
        method: 'POST',
      });
    },

    removeFromList: async (leadId: string, listId: string) => {
      return fetchWithAuth(`/leads/${leadId}/lists/${listId}`, {
        method: 'DELETE',
      });
    },
  },

  // Campaigns
  campaigns: {
    getAll: async () => {
      return fetchWithAuth('/campaigns');
    },

    create: async (campaign: any) => {
      return fetchWithAuth('/campaigns', {
        method: 'POST',
        body: JSON.stringify(campaign),
      });
    },

    update: async (id: string, updates: any) => {
      return fetchWithAuth(`/campaigns/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(updates),
      });
    },

    delete: async (id: string) => {
      return fetchWithAuth(`/campaigns/${id}`, {
        method: 'DELETE',
      });
    },

    enrollLead: async (campaignId: string, leadId: string) => {
      return fetchWithAuth(`/campaigns/${campaignId}/enroll`, {
        method: 'POST',
        body: JSON.stringify({ leadId }),
      });
    },
  },

  // Conversations
  conversations: {
    getAll: async () => {
      return fetchWithAuth('/conversations');
    },

    create: async (leadId: string, subject: string, body: string) => {
      return fetchWithAuth('/conversations', {
        method: 'POST',
        body: JSON.stringify({ leadId, subject, body }),
      });
    },

    reply: async (conversationId: string, body: string) => {
      return fetchWithAuth(`/conversations/${conversationId}/reply`, {
        method: 'POST',
        body: JSON.stringify({ body }),
      });
    },

    markAsRead: async (conversationId: string) => {
      return fetchWithAuth(`/conversations/${conversationId}/read`, {
        method: 'PATCH',
      });
    },

    markDealWon: async (conversationId: string) => {
      return fetchWithAuth(`/conversations/${conversationId}/deal-won`, {
        method: 'PATCH',
      });
    },

    archive: async (conversationId: string) => {
      return fetchWithAuth(`/conversations/${conversationId}/archive`, {
        method: 'PATCH',
      });
    },
  },

  // Lists
  lists: {
    getAll: async () => {
      return fetchWithAuth('/lists');
    },

    create: async (name: string) => {
      return fetchWithAuth('/lists', {
        method: 'POST',
        body: JSON.stringify({ name }),
      });
    },

    update: async (id: string, name: string) => {
      return fetchWithAuth(`/lists/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ name }),
      });
    },

    delete: async (id: string) => {
      return fetchWithAuth(`/lists/${id}`, {
        method: 'DELETE',
      });
    },
  },

  // Activity
  activity: {
    getAll: async () => {
      return fetchWithAuth('/activity');
    },

    log: async (text: string, type: string) => {
      return fetchWithAuth('/activity', {
        method: 'POST',
        body: JSON.stringify({ text, type }),
      });
    },
  },

  // Alerts
  alerts: {
    getAll: async () => {
      return fetchWithAuth('/alerts');
    },

    create: async (alert: any) => {
      return fetchWithAuth('/alerts', {
        method: 'POST',
        body: JSON.stringify(alert),
      });
    },

    markAsRead: async (id: string) => {
      return fetchWithAuth(`/alerts/${id}/read`, {
        method: 'PATCH',
      });
    },

    delete: async (id: string) => {
      return fetchWithAuth(`/alerts/${id}`, {
        method: 'DELETE',
      });
    },
  },

  // Integrations
  integrations: {
    getAll: async () => {
      return fetchWithAuth('/integrations');
    },

    toggle: async (name: string) => {
      return fetchWithAuth(`/integrations/${name}/toggle`, {
        method: 'POST',
      });
    },
  },
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  return !!getAuthToken();
};

// Get current user from localStorage
export const getCurrentUser = () => {
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
};

