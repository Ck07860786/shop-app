import { z } from "zod";

export const cashbookEntrySchema = z.object({
  type: z.enum(["CREDIT", "DEBIT"]),

  amount: z
    .string()
    .trim()
    .min(1, "Amount is required")
    .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid amount")
    .refine((value) => Number(value) > 0, {
      message: "Amount must be greater than zero",
    }),

  category: z
    .string()
    .trim()
    .min(1, "Please select a category"),

  paymentMode: z.enum(["CASH", "UPI", "BANK", "CARD"]),

  description: z
    .string()
    .trim()
    .max(500, "Description is too long"),

  transactionDate: z
    .string()
    .min(1, "Transaction date is required"),
});

export type CashbookFormValues = z.infer<
  typeof cashbookEntrySchema
>;