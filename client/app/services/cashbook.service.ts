import { apiRequest } from "@/lib/api";
import { CashbookResponse } from "../types/cashbook.types";
import type { CashbookFormValues } from "../schemas/cashbook.schema";

export const createEntry = (data: CashbookFormValues) => {
  return apiRequest("/cashbook/entries", {
    method: "POST",
    body: JSON.stringify(data),
  });
};

export const getEntries = () => {
  return apiRequest<CashbookResponse>("/cashbook/entries");
};

export const updateEntry = (id: number, data: CashbookFormValues) => {
  return apiRequest(`/cashbook/entries/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
};

export const deleteEntry = (id: number) => {
  return apiRequest(`/cashbook/entries/${id}`, {
    method: "DELETE",
  });
};
