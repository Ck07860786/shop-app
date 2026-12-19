export interface SaleItem {
  id: number;
  saleId: number;
  productId: number | null;
  productName: string;
  unit: string;
  quantity: number;
  purchasePrice: string;
  unitPrice: string;
  lineTotal: string;
  lineProfit: string;
  createdAt: string;
}

export interface Sale {
  id: number;
  invoiceNumber: string;
  customerName: string;
  customerPhone: string | null;
  paymentMode: "CASH" | "UPI" | "BANK" | "CARD";
  subtotal: string;
  discount: string;
  totalAmount: string;
  totalCost: string;
  profit: string;
  notes: string | null;
  saleDate: string;
  items: SaleItem[];
  createdById: number;
  createdAt: string;
  updatedAt: string;
}

export interface SalesResponse {
  success: boolean;
  message: string;
  data: {
    sales: Sale[];
  };
}

export interface SingleSaleResponse {
  success: boolean;
  message: string;
  data: {
    sale: Sale;
  };
}
