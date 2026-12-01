"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  cashbookEntrySchema,
  type CashbookFormValues,
} from "@/app/schemas/cashbook.schema";

import type { CashbookEntry } from "./CashbookEntriesTable";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface CashbookEntryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  entry?: CashbookEntry | null;
  defaultType?: "CREDIT" | "DEBIT";
  onSubmit: (values: CashbookFormValues) => Promise<void>;
}

const getToday = () => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export default function CashbookEntryDialog({
  open,
  onOpenChange,
  mode,
  entry,
  defaultType = "CREDIT",
  onSubmit,
}: CashbookEntryDialogProps) {
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CashbookFormValues>({
    resolver: zodResolver(cashbookEntrySchema),
    defaultValues: {
      type: defaultType,
      amount: "",
      category: "",
      paymentMode: "CASH",
      description: "",
      transactionDate: getToday(),
    },
  });

  useEffect(() => {
    if (!open) return;

    setServerError("");

    reset({
      type: entry?.type ?? defaultType,
      amount: entry?.amount ?? "",
      category: entry?.category ?? "",
      paymentMode: entry?.paymentMode ?? "CASH",
      description: entry?.description ?? "",
      transactionDate: entry?.transactionDate
        ? entry.transactionDate.slice(0, 10)
        : getToday(),
    });
  }, [open, entry, defaultType, reset]);

  const handleFormSubmit = async (values: CashbookFormValues) => {
    try {
      setServerError("");

      await onSubmit(values);

      onOpenChange(false);

      reset();
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : "Something went wrong",
      );
    }
  };

  const isCredit =
    mode === "create" ? defaultType === "CREDIT" : entry?.type === "CREDIT";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {mode === "edit"
              ? "Edit Transaction"
              : isCredit
                ? "Add Credit Entry"
                : "Add Debit Entry"}
          </DialogTitle>

          <DialogDescription>
            Enter the transaction details below.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="type">Transaction Type</Label>

            <select
              id="type"
              {...register("type")}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="CREDIT">Credit (Money In)</option>
              <option value="DEBIT">Debit (Money Out)</option>
            </select>

            {errors.type && (
              <p className="text-xs text-red-500">{errors.type.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">Amount (₹)</Label>

            <Input
              id="amount"
              type="text"
              inputMode="decimal"
              placeholder="Enter amount"
              {...register("amount")}
            />

            {errors.amount && (
              <p className="text-xs text-red-500">{errors.amount.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>

            <Input
              id="category"
              placeholder="e.g. Sales, Rent, Purchase"
              {...register("category")}
            />

            {errors.category && (
              <p className="text-xs text-red-500">{errors.category.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="paymentMode">Payment Method</Label>

            <select
              id="paymentMode"
              {...register("paymentMode")}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="CASH">Cash</option>
              <option value="UPI">UPI</option>
              <option value="BANK">Bank Transfer</option>
              <option value="CARD">Card</option>
            </select>

            {errors.paymentMode && (
              <p className="text-xs text-red-500">
                {errors.paymentMode.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="transactionDate">Transaction Date</Label>

            <Input
              id="transactionDate"
              type="date"
              {...register("transactionDate")}
            />

            {errors.transactionDate && (
              <p className="text-xs text-red-500">
                {errors.transactionDate.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>

            <textarea
              id="description"
              rows={3}
              placeholder="Enter transaction details..."
              {...register("description")}
              className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />

            {errors.description && (
              <p className="text-xs text-red-500">
                {errors.description.message}
              </p>
            )}
          </div>

          {serverError && <p className="text-sm text-red-500">{serverError}</p>}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={isSubmitting}
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={isSubmitting}
              className={
                isCredit
                  ? "bg-emerald-600 text-white hover:bg-emerald-700"
                  : "bg-rose-600 text-white hover:bg-rose-700"
              }
            >
              {isSubmitting
                ? "Saving..."
                : mode === "edit"
                  ? "Update Transaction"
                  : isCredit
                    ? "Save Credit"
                    : "Save Debit"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
