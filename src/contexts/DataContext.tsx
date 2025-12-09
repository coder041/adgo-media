import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Campaign, MediaFile, Invoice } from '../types';
import { storage } from '../utils/storage';

interface DataContextType {
  campaigns: Campaign[];
  media: MediaFile[];
  invoices: Invoice[];
  addCampaign: (campaign: Campaign) => void;
  updateCampaign: (id: string, updates: Partial<Campaign>) => void;
  addMedia: (file: MediaFile) => void;
  deleteMedia: (id: string) => void;
  addInvoice: (invoice: Invoice) => void;
  refreshData: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [media, setMedia] = useState<MediaFile[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  const refreshData = () => {
    setCampaigns(storage.getCampaigns());
    setMedia(storage.getMedia());
    setInvoices(storage.getInvoices());
  };

  useEffect(() => {
    refreshData();
  }, []);

  const addCampaign = (campaign: Campaign) => {
    storage.addCampaign(campaign);
    setCampaigns([...campaigns, campaign]);
    
    // Auto-generate invoice for new campaign
    const invoice: Invoice = {
      id: `inv-${Date.now()}`,
      campaignId: campaign.id,
      campaignName: campaign.name,
      amount: campaign.totalCost,
      status: 'unpaid',
      issueDate: new Date().toISOString(),
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
    };
    storage.addInvoice(invoice);
    setInvoices([...invoices, invoice]);
  };

  const updateCampaign = (id: string, updates: Partial<Campaign>) => {
    storage.updateCampaign(id, updates);
    setCampaigns(campaigns.map(c => c.id === id ? { ...c, ...updates } : c));
  };

  const addMedia = (file: MediaFile) => {
    storage.addMedia(file);
    setMedia([...media, file]);
  };

  const deleteMedia = (id: string) => {
    storage.deleteMedia(id);
    setMedia(media.filter(m => m.id !== id));
  };

  const addInvoice = (invoice: Invoice) => {
    storage.addInvoice(invoice);
    setInvoices([...invoices, invoice]);
  };

  return (
    <DataContext.Provider
      value={{
        campaigns,
        media,
        invoices,
        addCampaign,
        updateCampaign,
        addMedia,
        deleteMedia,
        addInvoice,
        refreshData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

