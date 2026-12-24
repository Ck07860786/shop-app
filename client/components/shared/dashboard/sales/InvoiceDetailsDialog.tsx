"use client";

import { useState } from "react";
import { Download, Printer, Share2 } from "lucide-react";

import type { Business } from "@/app/types/business.types";
import type { Sale } from "@/app/types/sale.types";
import {
  downloadInvoicePdf,
  printInvoice,
  shareInvoicePdf,
} from "@/lib/invoice-pdf";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface InvoiceDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sale: Sale | null;
  business?: Business | null;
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

export default function InvoiceDetailsDialog({
  open,
  onOpenChange,
  sale,
  business,
}: InvoiceDetailsDialogProps) {
  const [shareMessage, setShareMessage] = useState("");
  const [sharing, setSharing] = useState(false);

  if (!sale) return null;

  const profitValue = Number(sale.profit);

  const handleOpenChange = (nextOpen: boolean) => {
    setShareMessage("");
    onOpenChange(nextOpen);
  };

  const handleSharePdf = async () => {
    try {
      setSharing(true);
      setShareMessage("");
      const result = await shareInvoicePdf(sale, business);
      if (result === "downloaded") {
        setShareMessage(
          "Direct file sharing isn't supported in this browser — PDF downloaded so you can attach & share it.",
        );
      }
    } finally {
      setSharing(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[660px]">
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2">
            <DialogTitle>{sale.invoiceNumber}</DialogTitle>
            <Badge variant="outline">{sale.paymentMode}</Badge>
          </div>
          <DialogDescription>
            Issued on {formatDate(sale.saleDate)} for {sale.customerName}
            {sale.customerPhone ? ` (${sale.customerPhone})` : ""}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {business && (
            <div className="rounded-lg border bg-muted/30 px-4 py-3 text-xs text-muted-foreground">
              <p className="text-sm font-semibold text-foreground">
                {business.businessName}
              </p>
              <p>{business.address}</p>
              <p>
                Phone: {business.phone}
                {business.email ? ` · ${business.email}` : ""}
                {business.gstNumber ? ` · GSTIN: ${business.gstNumber}` : ""}
              </p>
            </div>
          )}
          <div className="overflow-hidden rounded-lg border">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead className="text-right">Qty</TableHead>
                  <TableHead className="text-right">Rate</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead className="text-right">Profit</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sale.items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">
                      {item.productName}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {item.quantity} {item.unit}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatINR(item.unitPrice)}
                    </TableCell>
                    <TableCell className="text-right font-medium tabular-nums">
                      {formatINR(item.lineTotal)}
                    </TableCell>
                    <TableCell className="text-right text-emerald-600 tabular-nums dark:text-emerald-400">
                      {formatINR(item.lineProfit)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="space-y-1.5 rounded-lg border bg-muted/30 p-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="tabular-nums">{formatINR(sale.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Discount</span>
              <span className="tabular-nums text-rose-600">
                −{formatINR(sale.discount)}
              </span>
            </div>
            <div className="flex justify-between border-t pt-2 text-base font-bold">
              <span>Total Amount</span>
              <span className="tabular-nums">{formatINR(sale.totalAmount)}</span>
            </div>
            <div className="flex justify-between border-t pt-2 text-xs">
              <span className="text-muted-foreground">
                Internal Cost: {formatINR(sale.totalCost)}
              </span>
              <span
                className={`font-semibold tabular-nums ${
                  profitValue >= 0
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-rose-600 dark:text-rose-400"
                }`}
              >
                Net Profit: {formatINR(sale.profit)}
              </span>
            </div>
          </div>

          {sale.notes && (
            <p className="text-xs text-muted-foreground">
              <span className="font-medium text-foreground">Notes:</span>{" "}
              {sale.notes}
            </p>
          )}

          {shareMessage && (
            <div className="rounded-lg border border-teal-200 bg-teal-50 px-3 py-2 text-xs text-teal-800 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-300">
              {shareMessage}
            </div>
          )}
        </div>

        <DialogFooter className="flex-wrap gap-2 sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => printInvoice(sale, business)}
            >
              <Printer className="mr-1.5 size-4" />
              Print
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => downloadInvoicePdf(sale, business)}
            >
              <Download className="mr-1.5 size-4" />
              Download PDF
            </Button>

            <Button
              type="button"
              size="sm"
              disabled={sharing}
              onClick={() => void handleSharePdf()}
              className="bg-teal-600 text-white hover:bg-teal-700"
            >
              <Share2 className="mr-1.5 size-4" />
              {sharing ? "Preparing..." : "Share PDF"}
            </Button>
          </div>

          <Button variant="outline" onClick={() => handleOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
