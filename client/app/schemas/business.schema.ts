import { z } from "zod";

export const businessSchema = z.object({
  businessName: z
    .string()
    .trim()
    .min(2, "Business name must be at least 2 characters")
    .max(120, "Business name is too long"),

  ownerName: z.string().trim().max(100, "Owner name is too long"),

  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone number")
    .max(20, "Phone number is too long"),

  email: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || z.string().email().safeParse(value).success,
      { message: "Please enter a valid email address" },
    ),

  address: z
    .string()
    .trim()
    .min(5, "Business address must be at least 5 characters")
    .max(300, "Business address is too long"),

  gstNumber: z.string().trim().max(20, "GST number is too long"),

  invoiceFooter: z
    .string()
    .trim()
    .max(250, "Invoice footer note is too long"),
});

export type BusinessFormValues = z.infer<typeof businessSchema>;
