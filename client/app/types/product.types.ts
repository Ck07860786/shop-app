export interface Product {
  id: number;
  name: string;
  sku: string | null;
  description: string | null;
  category: string | null;
  purchasePrice: string;
  sellingPrice: string;
  quantity: number;
  lowStockThreshold: number;
  unit: string;
  createdById: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProductResponse {
  success: boolean;
  message: string;
  data: {
    products: Product[];
  };
}

export interface SingleProductResponse {
  success: boolean;
  message: string;
  data: {
    product: Product;
  };
}
