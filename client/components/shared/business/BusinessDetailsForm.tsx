"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";

import {
  businessSchema,
  type BusinessFormValues,
} from "@/app/schemas/business.schema";
import { saveBusiness } from "@/app/services/business.service";
import type { Business } from "@/app/types/business.types";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface BusinessDetailsFormProps {
  mode: "onboarding" | "settings";
  initialBusiness?: Business | null;
  defaultOwnerName?: string;
  defaultEmail?: string;
  onSaved?: (business: Business) => Promise<void> | void;
}

export default function BusinessDetailsForm({
  mode,
  initialBusiness,
  defaultOwnerName = "",
  defaultEmail = "",
  onSaved,
}: BusinessDetailsFormProps) {
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BusinessFormValues>({
    resolver: zodResolver(businessSchema),
    defaultValues: {
      businessName: initialBusiness?.businessName ?? "",
      ownerName: initialBusiness?.ownerName ?? defaultOwnerName,
      phone: initialBusiness?.phone ?? "",
      email: initialBusiness?.email ?? defaultEmail,
      address: initialBusiness?.address ?? "",
      gstNumber: initialBusiness?.gstNumber ?? "",
      invoiceFooter: initialBusiness?.invoiceFooter ?? "",
    },
  });

  useEffect(() => {
    reset({
      businessName: initialBusiness?.businessName ?? "",
      ownerName: initialBusiness?.ownerName ?? defaultOwnerName,
      phone: initialBusiness?.phone ?? "",
      email: initialBusiness?.email ?? defaultEmail,
      address: initialBusiness?.address ?? "",
      gstNumber: initialBusiness?.gstNumber ?? "",
      invoiceFooter: initialBusiness?.invoiceFooter ?? "",
    });
  }, [initialBusiness, defaultOwnerName, defaultEmail, reset]);

  const handleFormSubmit = async (values: BusinessFormValues) => {
    try {
      setServerError("");
      setSuccessMessage("");

      const response = await saveBusiness(values);
      await onSaved?.(response.data.business);

      if (mode === "settings") {
        setSuccessMessage("Business details updated successfully.");
      }
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : "Failed to save business details",
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="businessName">
            Business / Shop Name <span className="text-rose-500">*</span>
          </Label>
          <Input
            id="businessName"
            placeholder="e.g. Sharma Electronics"
            {...register("businessName")}
          />
          {errors.businessName && (
            <p className="text-xs text-red-500">
              {errors.businessName.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">
            Business Phone <span className="text-rose-500">*</span>
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="e.g. 9876543210"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="text-xs text-red-500">{errors.phone.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="ownerName">
            Owner Name{" "}
            <span className="text-xs font-normal text-muted-foreground">
              (Optional)
            </span>
          </Label>
          <Input
            id="ownerName"
            placeholder="e.g. Rajesh Sharma"
            {...register("ownerName")}
          />
          {errors.ownerName && (
            <p className="text-xs text-red-500">{errors.ownerName.message}</p>
          )}
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="address">
            Business Address <span className="text-rose-500">*</span>
          </Label>
          <textarea
            id="address"
            rows={2}
            placeholder="Shop number, street, city, pincode"
            {...register("address")}
            className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
          />
          {errors.address && (
            <p className="text-xs text-red-500">{errors.address.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">
            Business Email{" "}
            <span className="text-xs font-normal text-muted-foreground">
              (Optional)
            </span>
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="shop@example.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="gstNumber">
            GST Number / Tax ID{" "}
            <span className="text-xs font-normal text-muted-foreground">
              (Optional)
            </span>
          </Label>
          <Input
            id="gstNumber"
            placeholder="e.g. 27ABCDE1234F1Z5"
            className="uppercase"
            {...register("gstNumber")}
          />
          {errors.gstNumber && (
            <p className="text-xs text-red-500">{errors.gstNumber.message}</p>
          )}
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="invoiceFooter">
            Invoice Footer Note{" "}
            <span className="text-xs font-normal text-muted-foreground">
              (Optional)
            </span>
          </Label>
          <Input
            id="invoiceFooter"
            placeholder="e.g. Thank you for shopping with us! Goods once sold cannot be returned."
            {...register("invoiceFooter")}
          />
          {errors.invoiceFooter && (
            <p className="text-xs text-red-500">
              {errors.invoiceFooter.message}
            </p>
          )}
        </div>
      </div>

      {serverError && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {serverError}
        </div>
      )}

      {successMessage && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          <CheckCircle2 className="size-4 shrink-0" />
          {successMessage}
        </div>
      )}

      <div className="flex items-center justify-end gap-3 pt-2">
        <Button
          type="submit"
          disabled={isSubmitting}
          className={
            mode === "onboarding"
              ? "h-10 w-full bg-teal-600 text-white hover:bg-teal-700"
              : "h-10 bg-teal-600 px-6 text-white hover:bg-teal-700"
          }
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" />
              Saving...
            </>
          ) : mode === "onboarding" ? (
            "Save & Continue to Dashboard"
          ) : (
            "Save Changes"
          )}
        </Button>
      </div>
    </form>
  );
}
