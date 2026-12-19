"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";

import {
  updateStockSchema,
  type UpdateStockValues,
} from "@/app/schemas/product.schema";
import type { Product } from "@/app/types/product.types";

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

interface UpdateStockDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product | null;
  onSubmit: (productId: number, quantity: number) => Promise<void>;
}

const QUICK_ADJUSTMENTS = [-5, -1, 1, 5, 10];

export default function UpdateStockDialog({
  open,
  onOpenChange,
  product,
  onSubmit,
}: UpdateStockDialogProps) {
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<UpdateStockValues>({
    resolver: zodResolver(updateStockSchema),
    defaultValues: {
      quantity: "0",
    },
  });

  useEffect(() => {
    if (!open || !product) return;
    reset({ quantity: String(product.quantity) });
  }, [open, product, reset]);

  const handleOpenChange = (nextOpen: boolean) => {
    setServerError("");
    onOpenChange(nextOpen);
  };

  const handleQuickAdjust = (delta: number) => {
    const currentValue = Number(getValues("quantity") || 0);
    const next = Math.max(0, (Number.isNaN(currentValue) ? 0 : currentValue) + delta);
    setValue("quantity", String(next), { shouldValidate: true });
  };

  const handleFormSubmit = async (values: UpdateStockValues) => {
    if (!product) return;

    try {
      setServerError("");
      await onSubmit(product.id, Number(values.quantity));
      onOpenChange(false);
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : "Failed to update stock",
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[420px]">
        <DialogHeader>
          <DialogTitle>Update Stock</DialogTitle>
          <DialogDescription>
            {product ? (
              <>
                Adjust stock for{" "}
                <span className="font-medium text-foreground">
                  {product.name}
                </span>{" "}
                (Current: {product.quantity} {product.unit})
              </>
            ) : (
              "Adjust product stock quantity."
            )}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="stock-quantity">
              New Quantity ({product?.unit ?? "pcs"})
            </Label>
            <Input
              id="stock-quantity"
              type="number"
              min={0}
              {...register("quantity")}
            />
            {errors.quantity && (
              <p className="text-xs text-red-500">{errors.quantity.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <p className="text-xs text-muted-foreground">Quick adjust</p>
            <div className="flex flex-wrap gap-2">
              {QUICK_ADJUSTMENTS.map((delta) => (
                <Button
                  key={delta}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickAdjust(delta)}
                >
                  {delta > 0 ? `+${delta}` : delta}
                </Button>
              ))}
            </div>
          </div>

          {serverError && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
              {serverError}
            </div>
          )}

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
              className="bg-teal-600 text-white hover:bg-teal-700"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Updating...
                </>
              ) : (
                "Update Stock"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
