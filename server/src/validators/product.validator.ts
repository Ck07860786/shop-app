import { z } from "zod";

export const createProductSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Product name must be at least 2 characters")
    .max(100, "Product name is too long"),

  sku: z.string().trim().max(50).optional(),

  description: z.string().trim().max(500).optional(),

  category: z.string().trim().optional(),

  purchasePrice: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid purchase price")
    .refine((value) => Number(value) > 0, {
      message: "Purchase price must be greater than zero",
    }),

  sellingPrice: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid selling price")
    .refine((value) => Number(value) > 0, {
      message: "Selling price must be greater than zero",
    }),

  quantity: z.coerce
    .number()
    .int("Quantity must be a whole number")
    .min(0, "Quantity cannot be negative")
    .default(0),

  lowStockThreshold: z.coerce
    .number()
    .int("Stock threshold must be a whole number")
    .min(0, "Stock threshold cannot be negative")
    .default(5),

  unit: z.string().trim().min(1, "Unit is required").default("pcs"),
});


export type CreateProductInput = z.infer<
  typeof createProductSchema
>;

export const updateProductSchema = createProductSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field is required"
  );

  export type UpdateProductInput = z.infer<
  typeof updateProductSchema
>;