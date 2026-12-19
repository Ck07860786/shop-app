import { z } from "zod";

export const saleFormItemSchema = z.object({
  productId: z.string().min(1, "Select a product"),
  quantity: z
    .string()
    .trim()
    .min(1, "Quantity is required")
    .regex(/^\d+$/, "Quantity must be a whole number")
    .refine((value) => Number(value) >= 1, {
      message: "Quantity must be at least 1",
    }),
  unitPrice: z
    .string()
    .trim()
    .min(1, "Price is required")
    .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid price")
    .refine((value) => Number(value) > 0, {
      message: "Price must be greater than zero",
    }),
});

export const createSaleFormSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(1, "Customer name is required")
    .max(100, "Customer name is too long"),
  customerPhone: z.string().trim().max(20, "Phone number is too long"),
  paymentMode: z.enum(["CASH", "UPI", "BANK", "CARD"]),
  discount: z
    .string()
    .trim()
    .min(1, "Discount is required (use 0 for none)")
    .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid discount"),
  saleDate: z.string().min(1, "Sale date is required"),
  notes: z.string().trim().max(500, "Notes are too long"),
  items: z
    .array(saleFormItemSchema)
    .min(1, "Add at least one product to the invoice"),
});

export type CreateSaleFormValues = z.infer<typeof createSaleFormSchema>;
