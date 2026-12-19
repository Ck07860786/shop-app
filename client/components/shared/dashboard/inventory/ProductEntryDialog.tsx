"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";

import {
  productEntrySchema,
  type ProductFormValues,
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

interface ProductEntryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  product?: Product | null;
  onSubmit: (values: ProductFormValues) => Promise<void>;
}

const DEFAULT_VALUES: ProductFormValues = {
  name: "",
  sku: "",
  description: "",
  category: "",
  purchasePrice: "",
  sellingPrice: "",
  quantity: "0",
  lowStockThreshold: "5",
  unit: "pcs",
};

export default function ProductEntryDialog({
  open,
  onOpenChange,
  mode,
  product,
  onSubmit,
}: ProductEntryDialogProps) {
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productEntrySchema),
    defaultValues: DEFAULT_VALUES,
  });

  useEffect(() => {
    if (!open) return;

    if (mode === "edit" && product) {
      reset({
        name: product.name,
        sku: product.sku ?? "",
        description: product.description ?? "",
        category: product.category ?? "",
        purchasePrice: String(product.purchasePrice),
        sellingPrice: String(product.sellingPrice),
        quantity: String(product.quantity),
        lowStockThreshold: String(product.lowStockThreshold),
        unit: product.unit || "pcs",
      });
    } else {
      reset(DEFAULT_VALUES);
    }
  }, [open, mode, product, reset]);

  const handleOpenChange = (nextOpen: boolean) => {
    setServerError("");
    onOpenChange(nextOpen);
  };

  const handleFormSubmit = async (values: ProductFormValues) => {
    try {
      setServerError("");
      await onSubmit(values);
      onOpenChange(false);
      reset(DEFAULT_VALUES);
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : "Failed to save product",
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[540px]">
        <DialogHeader>
          <DialogTitle>
            {mode === "edit" ? "Edit Product" : "Add New Product"}
          </DialogTitle>
          <DialogDescription>
            {mode === "edit"
              ? "Update your product details and pricing."
              : "Enter product details to add it to your inventory."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="name">Product Name</Label>
              <Input
                id="name"
                placeholder="e.g. Wireless Mouse"
                {...register("name")}
              />
              {errors.name && (
                <p className="text-xs text-red-500">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                placeholder="e.g. Electronics"
                {...register("category")}
              />
              {errors.category && (
                <p className="text-xs text-red-500">
                  {errors.category.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="sku">SKU (Optional)</Label>
              <Input
                id="sku"
                placeholder="e.g. ELEC-001"
                {...register("sku")}
              />
              {errors.sku && (
                <p className="text-xs text-red-500">{errors.sku.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="purchasePrice">Purchase Price (₹)</Label>
              <Input
                id="purchasePrice"
                type="text"
                inputMode="decimal"
                placeholder="0.00"
                {...register("purchasePrice")}
              />
              {errors.purchasePrice && (
                <p className="text-xs text-red-500">
                  {errors.purchasePrice.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="sellingPrice">Selling Price (₹)</Label>
              <Input
                id="sellingPrice"
                type="text"
                inputMode="decimal"
                placeholder="0.00"
                {...register("sellingPrice")}
              />
              {errors.sellingPrice && (
                <p className="text-xs text-red-500">
                  {errors.sellingPrice.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">Stock Quantity</Label>
              <Input
                id="quantity"
                type="number"
                min={0}
                {...register("quantity")}
              />
              {errors.quantity && (
                <p className="text-xs text-red-500">
                  {errors.quantity.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="unit">Unit</Label>
              <Input
                id="unit"
                placeholder="e.g. pcs, kg, box"
                {...register("unit")}
              />
              {errors.unit && (
                <p className="text-xs text-red-500">{errors.unit.message}</p>
              )}
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="lowStockThreshold">Low Stock Alert Limit</Label>
              <Input
                id="lowStockThreshold"
                type="number"
                min={0}
                {...register("lowStockThreshold")}
              />
              {errors.lowStockThreshold && (
                <p className="text-xs text-red-500">
                  {errors.lowStockThreshold.message}
                </p>
              )}
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <textarea
                id="description"
                rows={3}
                placeholder="Notes about supplier, brand, or specs..."
                {...register("description")}
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
              />
              {errors.description && (
                <p className="text-xs text-red-500">
                  {errors.description.message}
                </p>
              )}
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
                  Saving...
                </>
              ) : mode === "edit" ? (
                "Save Changes"
              ) : (
                "Add Product"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
