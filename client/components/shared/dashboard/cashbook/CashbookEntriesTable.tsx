"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { TableRowsSkeleton } from "@/components/shared/dashboard/DashboardSkeletons";
import { Button } from "@/components/ui/button";

import {
  ArrowDownLeft,
  ArrowUpRight,
  Pencil,
  Trash2,
  ReceiptText,
} from "lucide-react";

export interface CashbookEntry {
  id: number;
  type: "CREDIT" | "DEBIT";
  amount: string;
  category: string;
  paymentMode: "CASH" | "UPI" | "BANK" | "CARD";
  description: string | null;
  transactionDate: string;
  createdAt: string;
  updatedAt: string;
}

interface CashbookEntriesTableProps {
  entries: CashbookEntry[];
  loading?: boolean;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

// Format amount INR
const formatAmount = (amount: string) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(amount));
};

// Format date
const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
};

const formatTime = (date: string) => {
  return new Date(date).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  });
};

export const CashbookEntriesTable = ({
  entries,
  loading = false,
  onEdit,
  onDelete,
}: CashbookEntriesTableProps) => {
  return (
    <div className="mt-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">
            Transaction History
          </h2>

          <p className="text-sm text-muted-foreground">
            View and manage your cashbook transactions.
          </p>
        </div>
        <span className="text-sm text-muted-foreground">
          {entries?.length} Transactions
        </span>
      </div>

      <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Payment Method</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
          
            <TableBody>
              {loading ? (
                <TableRowsSkeleton columns={7} rows={5} />
              ) : entries.length > 0 ? (
                entries.map((entry) => {
                  const isCredit = entry.type === "CREDIT";

                  return (
                    <TableRow key={entry.id}>
                      <TableCell className="whitespace-nowrap">
                        <div className="flex flex-col gap-1">
                          <span className="text-sm font-medium">
                            {formatDate(entry.transactionDate)}
                          </span>
                          {(() => {
                            const wasUpdated =
                              new Date(entry.updatedAt).getTime() >
                              new Date(entry.createdAt).getTime();

                            return (
                              <span className="text-xs text-muted-foreground">
                                {wasUpdated ? "Updated:" : "Created:"}{" "}
                                {formatTime(
                                  wasUpdated
                                    ? entry.updatedAt
                                    : entry.createdAt,
                                )}
                              </span>
                            );
                          })()}
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                            <ReceiptText className="size-4 text-muted-foreground" />
                          </div>

                          <span className="max-w-[180px] truncate font-medium">
                            {entry.description || "No description"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium">
                          {entry.category}
                        </span>
                      </TableCell>

                      <TableCell className="text-sm text-muted-foreground">
                        {entry.paymentMode}
                      </TableCell>

                      <TableCell>
                        {isCredit ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                            <ArrowDownLeft className="size-3.5" />
                            Credit
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/10 px-2.5 py-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
                            <ArrowUpRight className="size-3.5" />
                            Debit
                          </span>
                        )}
                      </TableCell>

                      <TableCell
                        className={`whitespace-nowrap text-right font-semibold tabular-nums ${
                          isCredit
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-rose-600 dark:text-rose-400"
                        }`}
                      >
                        {isCredit ? "+" : "−"}
                        {formatAmount(entry.amount)}
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center justify-center gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-8 text-muted-foreground hover:text-primary"
                            onClick={() => onEdit(entry.id)}
                            aria-label="Edit transaction"
                          >
                            <Pencil className="size-4" />
                          </Button>

                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-8 text-muted-foreground hover:bg-rose-500/10 hover:text-rose-600"
                            onClick={() => onDelete(entry.id)}
                            aria-label="Delete transaction"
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
                      <ReceiptText className="size-9 text-muted-foreground/50" />

                      <p className="font-medium">No transactions found</p>

                      <p className="text-sm text-muted-foreground">
                        Your transactions will appear here.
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
