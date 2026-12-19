"use client";

import { useEffect, useMemo, useState } from "react";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Plus, Trash2 } from "lucide-react";

import {
  createSaleFormSchema,
  type CreateSaleFormValues,
} from "@/app/schemas/sale.schema";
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

interface CreateInvoiceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  products: Product[];
  onSubmit: (values: CreateSaleFormValues) => Promise<void>;
}

const getToday = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const formatINR = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
};

export default function CreateInvoiceDialog({
  open,
  onOpenChange,
  products,
  onSubmit,
}: CreateInvoiceDialogProps) {
  const [serverError, setServerError] = useState("");

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CreateSaleFormValues>({
    resolver: zodResolver(createSaleFormSchema),
    defaultValues: {
      customerName: "Walk-in Customer",
      customerPhone: "",
      paymentMode: "CASH",
      discount: "0",
      saleDate: getToday(),
      notes: "",
      items: [{ productId: "", quantity: "1", unitPrice: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const watchedItems = useWatch({ control, name: "items" });
  const watchedDiscount = useWatch({ control, name: "discount" });

  useEffect(() => {
    if (!open) return;

    reset({
      customerName: "Walk-in Customer",
      customerPhone: "",
      paymentMode: "CASH",
      discount: "0",
      saleDate: getToday(),
      notes: "",
      items: [{ productId: "", quantity: "1", unitPrice: "" }],
    });
  }, [open, reset]);

  const productMap = useMemo(
    () => new Map(products.map((p) => [String(p.id), p])),
    [products],
  );

  // Live invoice totals calculation
  const summary = useMemo(() => {
    let subtotal = 0;
    let totalCost = 0;

    for (const item of watchedItems ?? []) {
      const qty = Number(item.quantity || 0);
      const price = Number(item.unitPrice || 0);
      const product = productMap.get(item.productId);

      if (qty > 0 && price > 0) {
        subtotal += qty * price;
        if (product) {
          totalCost += qty * Number(product.purchasePrice);
        }
      }
    }

    const discount = Number(watchedDiscount || 0);
    const validDiscount = Number.isFinite(discount) && discount >= 0 ? discount : 0;
    const grandTotal = Math.max(0, subtotal - validDiscount);
    const estimatedProfit = grandTotal - totalCost;

    return {
      subtotal,
      discount: validDiscount,
      grandTotal,
      estimatedProfit,
    };
  }, [watchedItems, watchedDiscount, productMap]);

  const handleOpenChange = (nextOpen: boolean) => {
    setServerError("");
    onOpenChange(nextOpen);
  };

  const handleProductChange = (index: number, productId: string) => {
    setValue(`items.${index}.productId`, productId, { shouldValidate: true });
    const selected = productMap.get(productId);
    if (selected) {
      setValue(`items.${index}.unitPrice`, String(selected.sellingPrice), {
        shouldValidate: true,
      });
    } else {
      setValue(`items.${index}.unitPrice`, "");
    }
  };

  const handleFormSubmit = async (values: CreateSaleFormValues) => {
    try {
      setServerError("");

      // Client-side aggregate stock guard before API call
      const qtyByProduct = new Map<string, number>();
      for (const item of values.items) {
        qtyByProduct.set(
          item.productId,
          (qtyByProduct.get(item.productId) ?? 0) + Number(item.quantity),
        );
      }

      for (const [productId, requestedQty] of qtyByProduct.entries()) {
        const product = productMap.get(productId);
        if (!product) {
          setServerError("Please select valid products.");
          return;
        }
        if (requestedQty > product.quantity) {
          setServerError(
            `Insufficient stock for "${product.name}". Available: ${product.quantity} ${product.unit}`,
          );
          return;
        }
      }

      if (Number(values.discount || 0) > summary.subtotal) {
        setServerError("Discount cannot exceed subtotal.");
        return;
      }

      await onSubmit(values);
      onOpenChange(false);
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : "Failed to create invoice",
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-[700px]">
        <DialogHeader>
          <DialogTitle>Create Sales Invoice</DialogTitle>
          <DialogDescription>
            Select products and quantities. Inventory stock and profit will
            update automatically.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="customerName">Customer Name</Label>
              <Input
                id="customerName"
                placeholder="Walk-in Customer"
                {...register("customerName")}
              />
              {errors.customerName && (
                <p className="text-xs text-red-500">
                  {errors.customerName.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="customerPhone">Phone (Optional)</Label>
              <Input
                id="customerPhone"
                placeholder="e.g. 9876543210"
                {...register("customerPhone")}
              />
              {errors.customerPhone && (
                <p className="text-xs text-red-500">
                  {errors.customerPhone.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="paymentMode">Payment Method</Label>
              <select
                id="paymentMode"
                {...register("paymentMode")}
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="CASH">Cash</option>
                <option value="UPI">UPI</option>
                <option value="BANK">Bank Transfer</option>
                <option value="CARD">Card</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="saleDate">Invoice Date</Label>
              <Input id="saleDate" type="date" {...register("saleDate")} />
              {errors.saleDate && (
                <p className="text-xs text-red-500">
                  {errors.saleDate.message}
                </p>
              )}
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Products</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  append({ productId: "", quantity: "1", unitPrice: "" })
                }
              >
                <Plus className="mr-1 size-3.5" />
                Add Product
              </Button>
            </div>

            {errors.items?.root?.message && (
              <p className="text-xs text-red-500">
                {errors.items.root.message}
              </p>
            )}

            <div className="space-y-3">
              {fields.map((field, index) => {
                const currentItem = watchedItems?.[index];
                const selectedProduct = currentItem?.productId
                  ? productMap.get(currentItem.productId)
                  : undefined;
                const lineTotal =
                  Number(currentItem?.quantity || 0) *
                  Number(currentItem?.unitPrice || 0);

                return (
                  <div
                    key={field.id}
                    className="rounded-lg border bg-muted/20 p-3 space-y-3"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                      <div className="space-y-1 sm:col-span-5">
                        <Label className="text-xs">Product</Label>
                        <select
                          value={currentItem?.productId ?? ""}
                          onChange={(e) =>
                            handleProductChange(index, e.target.value)
                          }
                          className="flex h-9 w-full rounded-md border border-input bg-background px-2.5 py-1 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <option value="">Select product...</option>
                          {products.map((product) => (
                            <option
                              key={product.id}
                              value={String(product.id)}
                              disabled={product.quantity <= 0}
                            >
                              {product.name} ({product.quantity} {product.unit}{" "}
                              left) — ₹{product.sellingPrice}
                            </option>
                          ))}
                        </select>
                        {errors.items?.[index]?.productId && (
                          <p className="text-xs text-red-500">
                            {errors.items[index]?.productId?.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1 sm:col-span-3">
                        <Label className="text-xs">
                          Qty
                          {selectedProduct
                            ? ` (Max ${selectedProduct.quantity})`
                            : ""}
                        </Label>
                        <Input
                          type="number"
                          min={1}
                          max={selectedProduct?.quantity}
                          {...register(`items.${index}.quantity`)}
                        />
                        {errors.items?.[index]?.quantity && (
                          <p className="text-xs text-red-500">
                            {errors.items[index]?.quantity?.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1 sm:col-span-3">
                        <Label className="text-xs">Unit Price (₹)</Label>
                        <Input
                          type="text"
                          inputMode="decimal"
                          placeholder="0.00"
                          {...register(`items.${index}.unitPrice`)}
                        />
                        {errors.items?.[index]?.unitPrice && (
                          <p className="text-xs text-red-500">
                            {errors.items[index]?.unitPrice?.message}
                          </p>
                        )}
                      </div>

                      <div className="flex items-end justify-end sm:col-span-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          disabled={fields.length === 1}
                          onClick={() => remove(index)}
                          className="text-muted-foreground hover:bg-rose-500/10 hover:text-rose-600"
                          aria-label="Remove item"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        {selectedProduct
                          ? `Cost: ${formatINR(Number(selectedProduct.purchasePrice))} / ${selectedProduct.unit}`
                          : "Select a product to auto-fill price"}
                      </span>
                      <span className="font-medium text-foreground tabular-nums">
                        Line Total:{" "}
                        {formatINR(Number.isFinite(lineTotal) ? lineTotal : 0)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-3">
              <div className="space-y-2">
                <Label htmlFor="discount">Discount (₹)</Label>
                <Input
                  id="discount"
                  type="text"
                  inputMode="decimal"
                  {...register("discount")}
                />
                {errors.discount && (
                  <p className="text-xs text-red-500">
                    {errors.discount.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notes (Optional)</Label>
                <Input
                  id="notes"
                  placeholder="Optional invoice notes..."
                  {...register("notes")}
                />
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border bg-muted/40 p-4 text-sm">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium tabular-nums">
                    {formatINR(summary.subtotal)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Discount</span>
                  <span className="font-medium tabular-nums text-rose-600">
                    −{formatINR(summary.discount)}
                  </span>
                </div>
                <div className="flex justify-between border-t pt-2 text-base font-bold">
                  <span>Grand Total</span>
                  <span className="tabular-nums">
                    {formatINR(summary.grandTotal)}
                  </span>
                </div>
              </div>

              <div className="mt-3 flex justify-between border-t pt-2 text-xs">
                <span className="text-muted-foreground">Estimated Profit</span>
                <span
                  className={`font-semibold tabular-nums ${
                    summary.estimatedProfit >= 0
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {formatINR(summary.estimatedProfit)}
                </span>
              </div>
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
              onClick={() => handleOpenChange(false)}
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
                  Creating Invoice...
                </>
              ) : (
                "Create Invoice"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
