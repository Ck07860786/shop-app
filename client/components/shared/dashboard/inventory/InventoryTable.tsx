"use client";

import { useMemo, useState } from "react";
import {
  Boxes,
  Package,
  Pencil,
  Search,
  Trash2,
} from "lucide-react";

import type { Product } from "@/app/types/product.types";
import { TableRowsSkeleton } from "@/components/shared/dashboard/DashboardSkeletons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type StockFilter = "ALL" | "IN_STOCK" | "LOW_STOCK" | "OUT_OF_STOCK";

interface InventoryTableProps {
  products: Product[];
  loading?: boolean;
  onUpdateStock: (product: Product) => void;
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
}

const formatINR = (amount: string | number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(amount));
};

const getStockStatus = (product: Product) => {
  if (product.quantity <= 0) {
    return {
      key: "OUT_OF_STOCK" as const,
      label: "Out of Stock",
      badgeClass:
        "border-rose-200 bg-rose-500/10 text-rose-600 dark:border-rose-500/30 dark:text-rose-400",
    };
  }
  if (product.quantity <= product.lowStockThreshold) {
    return {
      key: "LOW_STOCK" as const,
      label: "Low Stock",
      badgeClass:
        "border-amber-200 bg-amber-500/10 text-amber-700 dark:border-amber-500/30 dark:text-amber-400",
    };
  }
  return {
    key: "IN_STOCK" as const,
    label: "In Stock",
    badgeClass:
      "border-emerald-200 bg-emerald-500/10 text-emerald-700 dark:border-emerald-500/30 dark:text-emerald-400",
  };
};

export const InventoryTable = ({
  products,
  loading = false,
  onUpdateStock,
  onEdit,
  onDelete,
}: InventoryTableProps) => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<StockFilter>("ALL");

  const counts = useMemo(() => {
    let inStock = 0;
    let lowStock = 0;
    let outOfStock = 0;

    for (const product of products) {
      const status = getStockStatus(product).key;
      if (status === "IN_STOCK") inStock++;
      else if (status === "LOW_STOCK") lowStock++;
      else outOfStock++;
    }

    return {
      ALL: products.length,
      IN_STOCK: inStock,
      LOW_STOCK: lowStock,
      OUT_OF_STOCK: outOfStock,
    };
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return products.filter((product) => {
      const status = getStockStatus(product).key;
      if (filter !== "ALL" && status !== filter) return false;

      if (!query) return true;

      return (
        product.name.toLowerCase().includes(query) ||
        (product.category ?? "").toLowerCase().includes(query) ||
        (product.sku ?? "").toLowerCase().includes(query)
      );
    });
  }, [products, search, filter]);

  const filterTabs: { key: StockFilter; label: string }[] = [
    { key: "ALL", label: "All" },
    { key: "IN_STOCK", label: "In Stock" },
    { key: "LOW_STOCK", label: "Low Stock" },
    { key: "OUT_OF_STOCK", label: "Out of Stock" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">
            Product Catalog
          </h2>
          <p className="text-sm text-muted-foreground">
            Manage product pricing, categories, and stock levels.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, category, SKU..."
            className="pl-9"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {filterTabs.map((tab) => (
          <Button
            key={tab.key}
            type="button"
            size="sm"
            variant={filter === tab.key ? "default" : "outline"}
            onClick={() => setFilter(tab.key)}
            className={
              filter === tab.key
                ? "bg-teal-600 text-white hover:bg-teal-700"
                : ""
            }
          >
            {tab.label} ({counts[tab.key]})
          </Button>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Purchase Price</TableHead>
                <TableHead className="text-right">Selling Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {loading ? (
                <TableRowsSkeleton columns={7} rows={5} />
              ) : filteredProducts.length > 0 ? (
                filteredProducts.map((product) => {
                  const status = getStockStatus(product);

                  return (
                    <TableRow key={product.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                            <Package className="size-4 text-muted-foreground" />
                          </div>
                          <div className="min-w-0">
                            <p className="max-w-[200px] truncate font-medium">
                              {product.name}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                              {product.sku ? `SKU: ${product.sku}` : "No SKU"}
                            </p>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <span className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium">
                          {product.category || "Uncategorized"}
                        </span>
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-right text-sm tabular-nums">
                        {formatINR(product.purchasePrice)}
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-right font-medium tabular-nums">
                        {formatINR(product.sellingPrice)}
                      </TableCell>

                      <TableCell className="whitespace-nowrap font-medium tabular-nums">
                        {product.quantity}{" "}
                        <span className="text-xs font-normal text-muted-foreground">
                          {product.unit}
                        </span>
                      </TableCell>

                      <TableCell>
                        <Badge variant="outline" className={status.badgeClass}>
                          {status.label}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            onClick={() => onUpdateStock(product)}
                            className="gap-1"
                          >
                            <Boxes className="size-3" />
                            Update Stock
                          </Button>

                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            className="text-muted-foreground hover:text-primary"
                            onClick={() => onEdit(product)}
                            aria-label="Edit product"
                          >
                            <Pencil className="size-4" />
                          </Button>

                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            className="text-muted-foreground hover:bg-rose-500/10 hover:text-rose-600"
                            onClick={() => onDelete(product.id)}
                            aria-label="Delete product"
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="h-40 text-center">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Package className="size-9 text-muted-foreground/50" />
                      <p className="font-medium">No products found</p>
                      <p className="text-sm text-muted-foreground">
                        {products.length === 0
                          ? "Click Add Product to add your first inventory item."
                          : "Try adjusting your search or filter."}
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};
