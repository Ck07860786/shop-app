import { z } from "zod";

export const saleItemInputSchema = z.object({
  productId: z.coerce
    .number()
    .int("Invalid product")
    .positive("Invalid product"),

  quantity: z.coerce
    .number()
    .int("Quantity must be a whole number")
    .min(1, "Quantity must be at least 1"),

  unitPrice: z
    .string()
    .trim()
    .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid unit price")
    .refine((value) => Number(value) > 0, {
      message: "Unit price must be greater than zero",
    })
    .optional(),
});

export const createSaleSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(1, "Customer name is required")
    .max(100, "Customer name is too long"),

  customerPhone: z
    .string()
    .trim()
    .max(20, "Phone number is too long")
    .optional(),

  paymentMode: z.enum(["CASH", "UPI", "BANK", "CARD"]).default("CASH"),

  discount: z
    .string()
    .trim()
    .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid discount")
    .default("0"),

  notes: z.string().trim().max(500, "Notes are too long").optional(),

  saleDate: z.string().trim().optional(),

  items: z
    .array(saleItemInputSchema)
    .min(1, "Add at least one product to the invoice"),
});

export type CreateSaleInput = z.infer<typeof createSaleSchema>;
