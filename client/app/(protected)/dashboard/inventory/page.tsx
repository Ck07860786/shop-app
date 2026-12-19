"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Boxes,
  IndianRupee,
  Package,
  Plus,
} from "lucide-react";

import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
  updateProductStock,
} from "@/app/services/product.service";
import type { ProductFormValues } from "@/app/schemas/product.schema";
import type { Product } from "@/app/types/product.types";

import { Button } from "@/components/ui/button";
import {
  InventoryStats,
  type InventoryStatItem,
} from "@/components/shared/dashboard/inventory/InventoryStats";
import { InventoryTable } from "@/components/shared/dashboard/inventory/InventoryTable";
import ProductEntryDialog from "@/components/shared/dashboard/inventory/ProductEntryDialog";
import UpdateStockDialog from "@/components/shared/dashboard/inventory/UpdateStockDialog";

const formatINR = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
};

export default function InventoryPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [productDialogOpen, setProductDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"create" | "edit">("create");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [stockDialogOpen, setStockDialogOpen] = useState(false);
  const [stockProduct, setStockProduct] = useState<Product | null>(null);

  const fetchProducts = useCallback(async () => {
    try {
      setError("");
      const response = await getProducts();
      setProducts(response.data.products);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch inventory",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    getProducts()
      .then((response) => {
        if (active) {
          setProducts(response.data.products);
          setError("");
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Failed to fetch inventory",
          );
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const stats: InventoryStatItem[] = useMemo(() => {
    const totalProducts = products.length;
    const totalStock = products.reduce((sum, p) => sum + p.quantity, 0);
    const lowStockCount = products.filter(
      (p) => p.quantity > 0 && p.quantity <= p.lowStockThreshold,
    ).length;
    const outOfStockCount = products.filter((p) => p.quantity <= 0).length;
    const inventoryValue = products.reduce(
      (sum, p) => sum + Number(p.purchasePrice) * p.quantity,
      0,
    );

    return [
      {
        title: "Total Products",
        value: totalProducts.toLocaleString("en-IN"),
        description: "Active items in catalog",
        icon: Package,
        iconBgClass: "bg-blue-500/15",
        iconColorClass: "text-blue-600 dark:text-blue-400",
      },
      {
        title: "Total Stock",
        value: totalStock.toLocaleString("en-IN"),
        description: "Total units available",
        icon: Boxes,
        iconBgClass: "bg-emerald-500/15",
        iconColorClass: "text-emerald-600 dark:text-emerald-400",
      },
      {
        title: "Low Stock",
        value: String(lowStockCount + outOfStockCount),
        description:
          outOfStockCount > 0
            ? `${outOfStockCount} out of stock, ${lowStockCount} low`
            : "Items needing restock",
        icon: AlertTriangle,
        iconBgClass: "bg-amber-500/15",
        iconColorClass: "text-amber-600 dark:text-amber-400",
      },
      {
        title: "Inventory Value",
        value: formatINR(inventoryValue),
        description: "Based on purchase price",
        icon: IndianRupee,
        iconBgClass: "bg-teal-500/15",
        iconColorClass: "text-teal-600 dark:text-teal-400",
      },
    ];
  }, [products]);

  const handleOpenAdd = () => {
    setSelectedProduct(null);
    setDialogMode("create");
    setProductDialogOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setSelectedProduct(product);
    setDialogMode("edit");
    setProductDialogOpen(true);
  };

  const handleOpenUpdateStock = (product: Product) => {
    setStockProduct(product);
    setStockDialogOpen(true);
  };

  const handleSaveProduct = async (values: ProductFormValues) => {
    if (dialogMode === "create") {
      await createProduct(values);
    } else if (selectedProduct) {
      await updateProduct(selectedProduct.id, values);
    }

    await fetchProducts();
  };

  const handleUpdateStock = async (productId: number, quantity: number) => {
    await updateProductStock(productId, quantity);
    await fetchProducts();
  };

  const handleDeleteProduct = async (id: number) => {
    try {
      const confirmed = window.confirm(
        "Are you sure you want to delete this product?",
      );
      if (!confirmed) return;

      await deleteProduct(id);
      setProducts((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete product",
      );
    }
  };

  return (
    <div className="space-y-6">
    
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Inventory</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track products, stock levels, and inventory value.
          </p>
        </div>

        <Button
          type="button"
          onClick={handleOpenAdd}
          className="w-fit bg-teal-600 text-white hover:bg-teal-700"
        >
          <Plus className="mr-1.5 size-4" />
          Add Product
        </Button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

    
      <InventoryStats stats={stats} loading={loading} />

      <InventoryTable
        products={products}
        loading={loading}
        onUpdateStock={handleOpenUpdateStock}
        onEdit={handleOpenEdit}
        onDelete={handleDeleteProduct}
      />

      <ProductEntryDialog
        open={productDialogOpen}
        onOpenChange={setProductDialogOpen}
        mode={dialogMode}
        product={selectedProduct}
        onSubmit={handleSaveProduct}
      />

      <UpdateStockDialog
        open={stockDialogOpen}
        onOpenChange={setStockDialogOpen}
        product={stockProduct}
        onSubmit={handleUpdateStock}
      />
    </div>
  );
}
