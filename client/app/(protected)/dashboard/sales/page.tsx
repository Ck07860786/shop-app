"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  IndianRupee,
  PackageCheck,
  Plus,
  ReceiptText,
  TrendingUp,
} from "lucide-react";

import { useAuth } from "@/app/hooks/useAuth";
import { getProducts } from "@/app/services/product.service";
import { createSale, deleteSale, getSales } from "@/app/services/sale.service";
import type { CreateSaleFormValues } from "@/app/schemas/sale.schema";
import type { Product } from "@/app/types/product.types";
import type { Sale } from "@/app/types/sale.types";
import { downloadInvoicePdf, printInvoice } from "@/lib/invoice-pdf";

import { Button } from "@/components/ui/button";
import {
  SalesStats,
  type SalesStatItem,
} from "@/components/shared/dashboard/sales/SalesStats";
import { SalesTable } from "@/components/shared/dashboard/sales/SalesTable";
import CreateInvoiceDialog from "@/components/shared/dashboard/sales/CreateInvoiceDialog";
import InvoiceDetailsDialog from "@/components/shared/dashboard/sales/InvoiceDetailsDialog";

const formatINR = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
};

export default function SalesPage() {
  const { user } = useAuth();
  const [sales, setSales] = useState<Sale[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [createOpen, setCreateOpen] = useState(false);
  const [viewSale, setViewSale] = useState<Sale | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const refreshData = useCallback(async () => {
    try {
      setError("");
      const [salesRes, productsRes] = await Promise.all([
        getSales(),
        getProducts(),
      ]);
      setSales(salesRes.data.sales);
      setProducts(productsRes.data.products);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load sales data",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    Promise.all([getSales(), getProducts()])
      .then(([salesRes, productsRes]) => {
        if (active) {
          setSales(salesRes.data.sales);
          setProducts(productsRes.data.products);
          setError("");
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Failed to load sales data",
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

  const stats: SalesStatItem[] = useMemo(() => {
    const totalSalesPaise = sales.reduce(
      (sum, sale) => sum + Math.round(Number(sale.totalAmount) * 100),
      0,
    );
    const totalProfitPaise = sales.reduce(
      (sum, sale) => sum + Math.round(Number(sale.profit) * 100),
      0,
    );
    const totalUnits = sales.reduce(
      (sum, sale) =>
        sum + sale.items.reduce((itemSum, item) => itemSum + item.quantity, 0),
      0,
    );

    const totalSalesAmount = totalSalesPaise / 100;
    const totalProfitAmount = totalProfitPaise / 100;
    const marginPercent =
      totalSalesPaise > 0
        ? ((totalProfitPaise / totalSalesPaise) * 100).toFixed(1)
        : "0.0";

    return [
      {
        title: "Total Sales",
        value: formatINR(totalSalesAmount),
        description: `Across ${sales.length} invoice(s)`,
        icon: IndianRupee,
        iconBgClass: "bg-emerald-500/15",
        iconColorClass: "text-emerald-600 dark:text-emerald-400",
      },
      {
        title: "Net Profit",
        value: formatINR(totalProfitAmount),
        description: `${marginPercent}% profit margin`,
        icon: TrendingUp,
        iconBgClass:
          totalProfitAmount >= 0 ? "bg-blue-500/15" : "bg-rose-500/15",
        iconColorClass:
          totalProfitAmount >= 0
            ? "text-blue-600 dark:text-blue-400"
            : "text-rose-600 dark:text-rose-400",
      },
      {
        title: "Invoices Created",
        value: sales.length.toLocaleString("en-IN"),
        description: "Completed sales bills",
        icon: ReceiptText,
        iconBgClass: "bg-teal-500/15",
        iconColorClass: "text-teal-600 dark:text-teal-400",
      },
      {
        title: "Units Sold",
        value: totalUnits.toLocaleString("en-IN"),
        description: "Total product quantity sold",
        icon: PackageCheck,
        iconBgClass: "bg-amber-500/15",
        iconColorClass: "text-amber-600 dark:text-amber-400",
      },
    ];
  }, [sales]);

  const handleCreateSale = async (values: CreateSaleFormValues) => {
    await createSale(values);
    await refreshData();
  };

  const handleViewSale = (sale: Sale) => {
    setViewSale(sale);
    setDetailsOpen(true);
  };

  const handleDeleteSale = async (id: number) => {
    try {
      const confirmed = window.confirm(
        "Delete this invoice? Product stock quantities will be restored.",
      );
      if (!confirmed) return;

      await deleteSale(id);
      await refreshData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete invoice");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Sales &amp; Invoices</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Create sales invoices, automatically deduct inventory stock, and track
          profit.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <SalesStats stats={stats} loading={loading} />

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card px-4 py-3 shadow-sm">
        <div>
          <p className="text-sm font-medium">New Sale / Invoice</p>
          <p className="text-xs text-muted-foreground">
            {products.some((p) => p.quantity > 0)
              ? "Select in-stock products to bill a customer and auto-update inventory."
              : "No in-stock products available yet. Add stock in Inventory first."}
          </p>
        </div>

        <Button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="bg-teal-600 text-white hover:bg-teal-700"
        >
          <Plus className="mr-1.5 size-4" />
          Create Invoice
        </Button>
      </div>

      <SalesTable
        sales={sales}
        loading={loading}
        onView={handleViewSale}
        onPrint={(sale) => printInvoice(sale, user?.business)}
        onDownloadPdf={(sale) => downloadInvoicePdf(sale, user?.business)}
        onDelete={handleDeleteSale}
      />
      <CreateInvoiceDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        products={products}
        onSubmit={handleCreateSale}
      />

      <InvoiceDetailsDialog
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        sale={viewSale}
        business={user?.business}
      />
    </div>
  );
}
