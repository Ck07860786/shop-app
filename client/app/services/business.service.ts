import { apiRequest } from "@/lib/api";
import type { BusinessFormValues } from "../schemas/business.schema";
import type {
  BusinessResponse,
  SaveBusinessResponse,
} from "../types/business.types";

const buildBusinessPayload = (data: BusinessFormValues) => ({
  businessName: data.businessName.trim(),
  ownerName: data.ownerName.trim() || undefined,
  phone: data.phone.trim(),
  email: data.email.trim() || undefined,
  address: data.address.trim(),
  gstNumber: data.gstNumber.trim()
    ? data.gstNumber.trim().toUpperCase()
    : undefined,
  invoiceFooter: data.invoiceFooter.trim() || undefined,
});

export const getBusiness = () => {
  return apiRequest<BusinessResponse>("/business");
};

export const saveBusiness = (data: BusinessFormValues) => {
  return apiRequest<SaveBusinessResponse>("/business", {
    method: "PUT",
    body: JSON.stringify(buildBusinessPayload(data)),
  });
};
