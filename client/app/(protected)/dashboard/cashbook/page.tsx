"use client";
import {
  getEntries,
  createEntry,
  updateEntry,
  deleteEntry,
} from "@/app/services/cashbook.service";
import {
  Cashbook,
  type StatItem,
} from "@/components/shared/dashboard/cashbook/Cashbook";
import {
  CashbookEntriesTable,
  type CashbookEntry,
} from "@/components/shared/dashboard/cashbook/CashbookEntriesTable";
import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";
import React, { useEffect, useState, useCallback } from "react";
import CashbookEntryDialog from "@/components/shared/dashboard/cashbook/CashbookEntryDialog";
import type { CashbookFormValues } from "@/app/schemas/cashbook.schema";

const CashbookPage = () => {
  const [entries, setEntries] = useState<CashbookEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"create" | "edit">("create");
  const [selectedEntry, setSelectedEntry] = useState<CashbookEntry | null>(
    null,
  );
  const [defaultType, setDefaultType] = useState<"CREDIT" | "DEBIT">("CREDIT");

  const fetchEntries = useCallback(async () => {
    try {
      setError("");

      const response = await getEntries();
      setEntries(response.data.entries);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Failed to fetch entries",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    getEntries()
      .then((response) => {
        if (active) {
          setEntries(response.data.entries);
          setError("");
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setError(
            error instanceof Error ? error.message : "Failed to fetch entries",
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

  //total credit

  const totalCredit = entries.reduce((total, entry) => {
    return entry.type === "CREDIT"
      ? total + Math.round(Number(entry.amount) * 100)
      : total;
  }, 0);

  //total debit
  const totalDebit = entries.reduce((total, entry) => {
    return entry.type === "DEBIT"
      ? total + Math.round(Number(entry.amount) * 100)
      : total;
  }, 0);

  //net balance
  const netBalance = totalCredit - totalDebit;

  const formatINR = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount / 100);
  };

  const stats: StatItem[] = [
    {
      title: "Total Credit",
      value: formatINR(totalCredit),
      icon: ArrowDownLeft,
      iconBgClass: "bg-emerald-500/15",
      iconColorClass: "text-emerald-600 dark:text-emerald-400",
      description: "Total money received",
    },
    {
      title: "Total Debit",
      value: formatINR(totalDebit),
      icon: ArrowUpRight,
      iconBgClass: "bg-rose-500/15",
      iconColorClass: "text-rose-600 dark:text-rose-400",
      description: "Total money paid",
    },
    {
      title: "Net Balance",
      value: formatINR(netBalance),
      icon: Wallet,
      iconBgClass: "bg-sky-500/15",
      iconColorClass: "text-sky-600 dark:text-sky-400",
      description: "Credit minus debit",
    },
  ];

  const handleAddCredit = () => {
    setDialogMode("create");
    setSelectedEntry(null);
    setDefaultType("CREDIT");
    setDialogOpen(true);
  };

  const handleAddDebit = () => {
    setDialogMode("create");
    setSelectedEntry(null);
    setDefaultType("DEBIT");
    setDialogOpen(true);
  };

  // Edit transaction
  const handleEdit = (id: number) => {
    const entry = entries.find((item) => item.id === id);

    if (!entry) return;

    setSelectedEntry(entry);
    setDialogMode("edit");
    setDialogOpen(true);
  };

  // Delete transaction
  const handleDelete = async (id: number) => {
    try {
      const confirmed = window.confirm(
        "Are you sure you want to delete this transaction?",
      );

      if (!confirmed) return;
      await deleteEntry(id);

      setEntries((prev) => prev.filter((entry) => entry.id !== id));

      await fetchEntries();
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Failed to delete transaction",
      );
    }
  };
  const handleSaveEntry = async (values: CashbookFormValues) => {
    if (dialogMode === "create") {
      await createEntry(values);
    } else if (selectedEntry) {
      await updateEntry(selectedEntry.id, values);
    }

    await fetchEntries();
  };
  return (
    <div>
      <div className="text-2xl font-black font-bold">
        <h1>My Cashbook</h1>
      </div>

      {error && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className=" mt-4">
        <Cashbook
          stats={stats}
          loading={loading}
          onAddCredit={handleAddCredit}
          onAddDebit={handleAddDebit}
        />
      </div>
      <div className=" mt-4">
        <CashbookEntriesTable
          entries={entries}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      <CashbookEntryDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        mode={dialogMode}
        entry={selectedEntry}
        defaultType={defaultType}
        onSubmit={handleSaveEntry}
      />
    </div>
  );
};

export default CashbookPage;
