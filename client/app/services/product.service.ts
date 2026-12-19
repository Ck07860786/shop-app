import { apiRequest } from "@/lib/api";
import type {
  ProductResponse,
  SingleProductResponse,
} from "../types/product.types";
import type { ProductFormValues } from "../schemas/product.schema";

const buildProductPayload = (data: ProductFormValues) => ({
  name: data.name.trim(),
  sku: data.sku.trim() || undefined,
  description: data.description.trim() || undefined,
  category: data.category.trim() || undefined,
  purchasePrice: data.purchasePrice.trim(),
  sellingPrice: data.sellingPrice.trim(),
  quantity: Number(data.quantity),
  lowStockThreshold: Number(data.lowStockThreshold),
  unit: data.unit.trim(),
});

export const getProducts = () => {
  return apiRequest<ProductResponse>("/inventory/products");
};

export const createProduct = (data: ProductFormValues) => {
  return apiRequest<SingleProductResponse>("/inventory/products", {
    method: "POST",
    body: JSON.stringify(buildProductPayload(data)),
  });
};

export const updateProduct = (id: number, data: ProductFormValues) => {
  return apiRequest<SingleProductResponse>(`/inventory/products/${id}`, {
    method: "PATCH",
    body: JSON.stringify(buildProductPayload(data)),
  });
};

export const updateProductStock = (id: number, quantity: number) => {
  return apiRequest<SingleProductResponse>(`/inventory/products/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ quantity }),
  });
};

export const deleteProduct = (id: number) => {
  return apiRequest<{ success: boolean; message: string }>(
    `/inventory/products/${id}`,
    {
      method: "DELETE",
    },
  );
};
