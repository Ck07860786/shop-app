export interface Business {
  id: number;
  businessName: string;
  ownerName: string | null;
  phone: string;
  email: string | null;
  address: string;
  gstNumber: string | null;
  invoiceFooter: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface BusinessResponse {
  success: boolean;
  message: string;
  data: {
    business: Business | null;
  };
}

export interface SaveBusinessResponse {
  success: boolean;
  message: string;
  data: {
    business: Business;
  };
}
