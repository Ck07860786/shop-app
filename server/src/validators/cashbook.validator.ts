import { z } from "zod";

export const CreateCashbookSchema = z.object({
  type: z.enum(["CREDIT", "DEBIT"]),

  amount: z.string()
    .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid amount")
    .refine((value) => Number(value) > 0, "Amount must be greater than 0"),

  category: z.string()
    .trim()
    .min(1, "Category is required"),

  paymentMode: z.enum([
    "CASH",
    "UPI",
    "BANK",
    "CARD",
  ]).default("CASH"),

  description: z.string().optional(),

  transactionDate: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format")
    .optional(),
});

export type CreateCashbookInput = z.infer<typeof CreateCashbookSchema>;

export const UpdateCashbookSchema = CreateCashbookSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field is required"
  );

  export type UpdateCashbookInput = z.infer<
  typeof UpdateCashbookSchema
>;