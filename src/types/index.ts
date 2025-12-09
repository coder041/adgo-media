export interface User {
  id: string;
  username: string;
  companyName: string;
  registrationNumber: string;
  vatNumber: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
}

export interface MediaFile {
  id: string;
  name: string;
  type: 'image' | 'video';
  url: string;
  size: number;
  uploadedAt: string;
}

export interface Campaign {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  city: string;
  screens: number;
  spots: number;
  status: 'active' | 'pending' | 'completed';
  totalCost: number;
  estimatedViews: number;
  estimatedImpressions: number;
  mediaIds: string[];
  createdAt: string;
}

export interface Invoice {
  id: string;
  campaignId: string;
  campaignName: string;
  amount: number;
  status: 'paid' | 'unpaid';
  issueDate: string;
  dueDate: string;
  paidDate?: string;
}

export interface City {
  name: string;
  country: string;
  availableScreens: number;
}

export interface CalculatorInputs {
  startDate: Date | null;
  endDate: Date | null;
  city: string;
  spots: number;
  screens: number;
}

export interface CalculatorResult {
  totalCost: number;
  estimatedViews: number;
  estimatedImpressions: number;
  duration: number;
}

