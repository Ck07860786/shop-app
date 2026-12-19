import { apiRequest } from "@/lib/api";
import type { CreateSaleFormValues } from "../schemas/sale.schema";
import type { SalesResponse, SingleSaleResponse } from "../types/sale.types";

export const getSales = () => {
  return apiRequest<SalesResponse>("/sales");
};

export const createSale = (data: CreateSaleFormValues) => {
  const payload = {
    customerName: data.customerName.trim(),
    customerPhone: data.customerPhone.trim() || undefined,
    paymentMode: data.paymentMode,
    discount: data.discount.trim() || "0",
    saleDate: data.saleDate,
    notes: data.notes.trim() || undefined,
    items: data.items.map((item) => ({
      productId: Number(item.productId),
      quantity: Number(item.quantity),
      unitPrice: item.unitPrice.trim(),
    })),
  };

  return apiRequest<SingleSaleResponse>("/sales", {
    method: "POST",
    body: JSON.stringify(payload),
  });
};

export const deleteSale = (id: number) => {
  return apiRequest<{ success: boolean; message: string }>(`/sales/${id}`, {
    method: "DELETE",
  });
};
