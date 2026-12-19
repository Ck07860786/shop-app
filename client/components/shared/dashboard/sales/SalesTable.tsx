"use client";

import { useMemo, useState } from "react";
import { Download, Eye, Printer, ReceiptText, Search, Trash2 } from "lucide-react";

import type { Sale } from "@/app/types/sale.types";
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

type PaymentFilter = "ALL" | "CASH" | "UPI" | "BANK" | "CARD";

interface SalesTableProps {
  sales: Sale[];
  loading?: boolean;
  onView: (sale: Sale) => void;
  onPrint: (sale: Sale) => void;
  onDownloadPdf: (sale: Sale) => void;
  onDelete: (id: number) => void;
}

const formatINR = (amount: string | number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(amount));
};

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
};

export const SalesTable = ({
  sales,
  loading = false,
  onView,
  onPrint,
  onDownloadPdf,
  onDelete,
}: SalesTableProps) => {
  const [search, setSearch] = useState("");
  const [paymentFilter, setPaymentFilter] = useState<PaymentFilter>("ALL");

  const filteredSales = useMemo(() => {
    const query = search.trim().toLowerCase();

    return sales.filter((sale) => {
      if (paymentFilter !== "ALL" && sale.paymentMode !== paymentFilter) {
        return false;
      }
      if (!query) return true;

      return (
        sale.invoiceNumber.toLowerCase().includes(query) ||
        sale.customerName.toLowerCase().includes(query) ||
        sale.items.some((item) =>
          item.productName.toLowerCase().includes(query),
        )
      );
    });
  }, [sales, search, paymentFilter]);

  const paymentFilters: PaymentFilter[] = ["ALL", "CASH", "UPI", "BANK", "CARD"];

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">
            Sales Invoices
          </h2>
          <p className="text-sm text-muted-foreground">
            View all generated invoices, revenue, and calculated profit.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search invoice, customer, item..."
            className="pl-9"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {paymentFilters.map((mode) => (
          <Button
            key={mode}
            type="button"
            size="sm"
            variant={paymentFilter === mode ? "default" : "outline"}
            onClick={() => setPaymentFilter(mode)}
            className={
              paymentFilter === mode
                ? "bg-teal-600 text-white hover:bg-teal-700"
                : ""
            }
          >
            {mode === "ALL" ? "All Payments" : mode}
          </Button>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>Invoice #</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="text-right">Profit</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {loading ? (
                <TableRowsSkeleton columns={8} rows={5} />
              ) : filteredSales.length > 0 ? (
                filteredSales.map((sale) => {
                  const totalUnits = sale.items.reduce(
                    (sum, item) => sum + item.quantity,
                    0,
                  );
                  const profitNumber = Number(sale.profit);

                  return (
                    <TableRow key={sale.id}>
                      <TableCell className="font-medium whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted">
                            <ReceiptText className="size-4 text-muted-foreground" />
                          </div>
                          <span>{sale.invoiceNumber}</span>
                        </div>
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                        {formatDate(sale.saleDate)}
                      </TableCell>

                      <TableCell>
                        <div className="min-w-0">
                          <p className="max-w-[160px] truncate font-medium">
                            {sale.customerName}
                          </p>
                          {sale.customerPhone && (
                            <p className="text-xs text-muted-foreground">
                              {sale.customerPhone}
                            </p>
                          )}
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="min-w-0">
                          <p className="max-w-[200px] truncate text-sm">
                            {sale.items.map((i) => i.productName).join(", ")}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {sale.items.length} item(s) · {totalUnits} units
                          </p>
                        </div>
                      </TableCell>

                      <TableCell>
                        <Badge variant="outline">{sale.paymentMode}</Badge>
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-right font-semibold tabular-nums">
                        {formatINR(sale.totalAmount)}
                      </TableCell>

                      <TableCell
                        className={`whitespace-nowrap text-right font-semibold tabular-nums ${
                          profitNumber >= 0
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-rose-600 dark:text-rose-400"
                        }`}
                      >
                        {profitNumber >= 0 ? "+" : ""}
                        {formatINR(sale.profit)}
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            onClick={() => onView(sale)}
                            aria-label="View invoice"
                            title="View invoice"
                          >
                            <Eye className="size-4" />
                          </Button>

                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            onClick={() => onPrint(sale)}
                            aria-label="Print invoice"
                            title="Print invoice"
                          >
                            <Printer className="size-4" />
                          </Button>

                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            onClick={() => onDownloadPdf(sale)}
                            aria-label="Download PDF invoice"
                            title="Download PDF"
                          >
                            <Download className="size-4" />
                          </Button>

                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            className="text-muted-foreground hover:bg-rose-500/10 hover:text-rose-600"
                            onClick={() => onDelete(sale.id)}
                            aria-label="Delete invoice"
                            title="Delete invoice"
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
                  <TableCell colSpan={8} className="h-40 text-center">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <ReceiptText className="size-9 text-muted-foreground/50" />
                      <p className="font-medium">No invoices found</p>
                      <p className="text-sm text-muted-foreground">
                        {sales.length === 0
                          ? "Click Create Invoice to record your first sale."
                          : "Try adjusting your search or payment filter."}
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
