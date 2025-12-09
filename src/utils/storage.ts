import type { User, Campaign, MediaFile, Invoice } from '../types';

const STORAGE_KEYS = {
  USER: 'adgo_user',
  MEDIA: 'adgo_media',
  CAMPAIGNS: 'adgo_campaigns',
  INVOICES: 'adgo_invoices',
};

export const storage = {
  // User
  getUser: (): User | null => {
    const data = localStorage.getItem(STORAGE_KEYS.USER);
    return data ? JSON.parse(data) : null;
  },

  saveUser: (user: User): void => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },

  // Media
  getMedia: (): MediaFile[] => {
    const data = localStorage.getItem(STORAGE_KEYS.MEDIA);
    return data ? JSON.parse(data) : [];
  },

  saveMedia: (media: MediaFile[]): void => {
    localStorage.setItem(STORAGE_KEYS.MEDIA, JSON.stringify(media));
  },

  addMedia: (file: MediaFile): void => {
    const media = storage.getMedia();
    storage.saveMedia([...media, file]);
  },

  deleteMedia: (id: string): void => {
    const media = storage.getMedia();
    storage.saveMedia(media.filter(m => m.id !== id));
  },

  // Campaigns
  getCampaigns: (): Campaign[] => {
    const data = localStorage.getItem(STORAGE_KEYS.CAMPAIGNS);
    return data ? JSON.parse(data) : [];
  },

  saveCampaigns: (campaigns: Campaign[]): void => {
    localStorage.setItem(STORAGE_KEYS.CAMPAIGNS, JSON.stringify(campaigns));
  },

  addCampaign: (campaign: Campaign): void => {
    const campaigns = storage.getCampaigns();
    storage.saveCampaigns([...campaigns, campaign]);
  },

  updateCampaign: (id: string, updates: Partial<Campaign>): void => {
    const campaigns = storage.getCampaigns();
    storage.saveCampaigns(
      campaigns.map(c => c.id === id ? { ...c, ...updates } : c)
    );
  },

  // Invoices
  getInvoices: (): Invoice[] => {
    const data = localStorage.getItem(STORAGE_KEYS.INVOICES);
    return data ? JSON.parse(data) : [];
  },

  saveInvoices: (invoices: Invoice[]): void => {
    localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(invoices));
  },

  addInvoice: (invoice: Invoice): void => {
    const invoices = storage.getInvoices();
    storage.saveInvoices([...invoices, invoice]);
  },
};

