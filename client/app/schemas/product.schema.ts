import { z } from "zod";

export const productEntrySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Product name must be at least 2 characters")
    .max(100, "Product name is too long"),

  sku: z.string().trim().max(50, "SKU is too long"),

  description: z.string().trim().max(500, "Description is too long"),

  category: z.string().trim().max(60, "Category is too long"),

  purchasePrice: z
    .string()
    .trim()
    .min(1, "Purchase price is required")
    .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid purchase price")
    .refine((value) => Number(value) > 0, {
      message: "Purchase price must be greater than zero",
    }),

  sellingPrice: z
    .string()
    .trim()
    .min(1, "Selling price is required")
    .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid selling price")
    .refine((value) => Number(value) > 0, {
      message: "Selling price must be greater than zero",
    }),

  quantity: z
    .string()
    .trim()
    .min(1, "Quantity is required")
    .regex(/^\d+$/, "Quantity must be a whole number"),

  lowStockThreshold: z
    .string()
    .trim()
    .min(1, "Low stock threshold is required")
    .regex(/^\d+$/, "Threshold must be a whole number"),

  unit: z.string().trim().min(1, "Unit is required").max(20, "Unit is too long"),
});

export type ProductFormValues = z.infer<typeof productEntrySchema>;

export const updateStockSchema = z.object({
  quantity: z
    .string()
    .trim()
    .min(1, "Stock quantity is required")
    .regex(/^\d+$/, "Quantity must be a whole number"),
});

export type UpdateStockValues = z.infer<typeof updateStockSchema>;
