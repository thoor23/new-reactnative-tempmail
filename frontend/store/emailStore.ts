import { create } from 'zustand';
import axios from 'axios';
import { useAuthStore } from './authStore';

const API_BASE = process.env.EXPO_PUBLIC_BACKEND_URL;

interface TempEmail {
  id: string;
  email: string;
  domain: string;
  expires_at: string;
  is_active: boolean;
  created_at: string;
}

interface Email {
  id: string;
  temp_email: string;
  from_email: string;
  subject: string;
  body: string;
  received_at: string;
  is_read: boolean;
  attachments?: Array<{
    id: string;
    filename: string;
    size: number;
    content_type: string;
  }>;
}

interface EmailState {
  currentTempEmail: TempEmail | null;
  tempEmails: TempEmail[];
  emails: Email[];
  selectedEmail: Email | null;
  stats: any;
  isLoading: boolean;
  generateEmail: (domain?: string, customUsername?: string) => Promise<void>;
  fetchTempEmails: () => Promise<void>;
  fetchInbox: (email: string) => Promise<void>;
  fetchEmailDetail: (id: string) => Promise<void>;
  deleteEmail: (id: string) => Promise<void>;
  deleteTempEmail: (email: string) => Promise<void>;
  extendEmail: (email: string, hours: number) => Promise<void>;
  fetchStats: () => Promise<void>;
  markAsRead: (id: string, isRead: boolean) => Promise<void>;
  setCurrentTempEmail: (email: TempEmail | null) => void;
}

const getAuthHeaders = () => {
  const token = useAuthStore.getState().accessToken;
  return {
    Authorization: `Bearer ${token}`,
  };
};

export const useEmailStore = create<EmailState>((set, get) => ({
  currentTempEmail: null,
  tempEmails: [],
  emails: [],
  selectedEmail: null,
  stats: null,
  isLoading: false,

  generateEmail: async (domain?: string, customUsername?: string) => {
    try {
      set({ isLoading: true });
      const response = await axios.post(
        `${API_BASE}/api/v1/generate`,
        {
          domain,
          custom_username: customUsername,
        },
        { headers: getAuthHeaders() }
      );

      if (response.data.success) {
        const newEmail = response.data.data;
        set({
          currentTempEmail: newEmail,
          tempEmails: [newEmail, ...get().tempEmails],
        });
      }
    } catch (error: any) {
      console.error('Generate email error:', error);
      throw new Error(error.response?.data?.error || 'Failed to generate email');
    } finally {
      set({ isLoading: false });
    }
  },

  fetchTempEmails: async () => {
    try {
      set({ isLoading: true });
      const response = await axios.get(`${API_BASE}/api/v1/emails`, {
        headers: getAuthHeaders(),
        params: { include_expired: true },
      });

      if (response.data.success) {
        set({ tempEmails: response.data.data });
      }
    } catch (error) {
      console.error('Fetch temp emails error:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchInbox: async (email: string) => {
    try {
      const response = await axios.get(`${API_BASE}/api/v1/inbox/${email}`, {
        headers: getAuthHeaders(),
      });

      if (response.data.success) {
        set({ emails: response.data.data });
      }
    } catch (error) {
      console.error('Fetch inbox error:', error);
    }
  },

  fetchEmailDetail: async (id: string) => {
    try {
      set({ isLoading: true });
      const response = await axios.get(`${API_BASE}/api/v1/email/${id}`, {
        headers: getAuthHeaders(),
      });

      if (response.data.success) {
        set({ selectedEmail: response.data.data });
      }
    } catch (error) {
      console.error('Fetch email detail error:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  deleteEmail: async (id: string) => {
    try {
      await axios.delete(`${API_BASE}/api/v1/email/${id}`, {
        headers: getAuthHeaders(),
      });

      set({
        emails: get().emails.filter((e) => e.id !== id),
      });
    } catch (error) {
      console.error('Delete email error:', error);
      throw error;
    }
  },

  deleteTempEmail: async (email: string) => {
    try {
      await axios.delete(`${API_BASE}/api/v1/inbox/${email}`, {
        headers: getAuthHeaders(),
      });

      set({
        tempEmails: get().tempEmails.filter((e) => e.email !== email),
      });

      if (get().currentTempEmail?.email === email) {
        set({ currentTempEmail: null, emails: [] });
      }
    } catch (error) {
      console.error('Delete temp email error:', error);
      throw error;
    }
  },

  extendEmail: async (email: string, hours: number) => {
    try {
      const response = await axios.post(
        `${API_BASE}/api/v1/inbox/${email}/extend`,
        { hours },
        { headers: getAuthHeaders() }
      );

      if (response.data.success) {
        const updated = response.data.data;
        set({
          tempEmails: get().tempEmails.map((e) =>
            e.email === email ? updated : e
          ),
          currentTempEmail:
            get().currentTempEmail?.email === email
              ? updated
              : get().currentTempEmail,
        });
      }
    } catch (error: any) {
      console.error('Extend email error:', error);
      throw new Error(error.response?.data?.error || 'Failed to extend email');
    }
  },

  fetchStats: async () => {
    try {
      const response = await axios.get(`${API_BASE}/api/v1/stats`, {
        headers: getAuthHeaders(),
      });

      if (response.data.success) {
        set({ stats: response.data.data });
      }
    } catch (error) {
      console.error('Fetch stats error:', error);
    }
  },

  markAsRead: async (id: string, isRead: boolean) => {
    try {
      await axios.patch(
        `${API_BASE}/api/emails/${id}/read`,
        { is_read: isRead },
        { headers: getAuthHeaders() }
      );

      set({
        emails: get().emails.map((e) => (e.id === id ? { ...e, is_read: isRead } : e)),
      });
    } catch (error) {
      console.error('Mark as read error:', error);
    }
  },

  setCurrentTempEmail: (email: TempEmail | null) => {
    set({ currentTempEmail: email });
  },
}));
