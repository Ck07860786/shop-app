import { prisma } from "../config/db";
import type { UpsertBusinessInput } from "../validators/business.validator";

export const BUSINESS_PUBLIC_SELECT = {
  id: true,
  businessName: true,
  ownerName: true,
  phone: true,
  email: true,
  address: true,
  gstNumber: true,
  invoiceFooter: true,
  createdAt: true,
  updatedAt: true,
} as const;

export const getBusinessByUserId = async (userId: number) => {
  return prisma.business.findUnique({
    where: { userId },
    select: BUSINESS_PUBLIC_SELECT,
  });
};

export const upsertBusiness = async (
  userId: number,
  data: UpsertBusinessInput,
) => {
  return prisma.business.upsert({
    where: { userId },
    create: {
      userId,
      businessName: data.businessName,
      ownerName: data.ownerName ?? null,
      phone: data.phone,
      email: data.email ?? null,
      address: data.address,
      gstNumber: data.gstNumber ?? null,
      invoiceFooter: data.invoiceFooter ?? null,
    },
    update: {
      businessName: data.businessName,
      ownerName: data.ownerName ?? null,
      phone: data.phone,
      email: data.email ?? null,
      address: data.address,
      gstNumber: data.gstNumber ?? null,
      invoiceFooter: data.invoiceFooter ?? null,
    },
    select: BUSINESS_PUBLIC_SELECT,
  });
};
