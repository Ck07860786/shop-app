import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

import { Button } from "@/components/ui/button";

import { Plus, type LucideIcon } from "lucide-react";

export interface StatItem {
  title: string;
  value: string;
  icon: LucideIcon;
  iconBgClass: string;
  iconColorClass: string;
  description?: string;
}

interface ExpenseStatsProps {
  stats: StatItem[];
  loading?: boolean;
  onAddCredit?: () => void;
  onAddDebit?: () => void;
}

export const Cashbook = ({
  stats,
  loading = false,
  onAddCredit,
  onAddDebit,
}: ExpenseStatsProps) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-[repeat(3,minmax(0,1fr))_minmax(280px,0.9fr)]">
      {loading
        ? Array.from({ length: 3 }).map((_, index) => (
            <Card key={index} className="min-w-0 border-border/60 shadow-sm">
              <CardContent className="flex h-full items-center gap-4 p-5">
                <Skeleton className="size-12 shrink-0 rounded-xl" />
                <div className="min-w-0 flex-1 space-y-2">
                  <Skeleton className="h-3.5 w-24" />
                  <Skeleton className="h-7 w-28" />
                  <Skeleton className="h-3 w-32" />
                </div>
              </CardContent>
            </Card>
          ))
        : stats.map((item) => {
            const Icon = item.icon;

            return (
              <Card
                key={item.title}
                className="min-w-0 border-border/60 shadow-sm transition-shadow hover:shadow-md"
              >
                <CardContent className="flex h-full items-center gap-4 p-5">
                  <div
                    className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${item.iconBgClass}`}
                  >
                    <Icon className={`size-6 ${item.iconColorClass}`} />
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">
                      {item.title}
                    </p>

                    <h3 className="truncate text-xl font-bold tracking-tight tabular-nums sm:text-2xl">
                      {item.value}
                    </h3>

                    <p className="truncate text-xs text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}

      <div className="flex flex-col justify-center gap-3 sm:col-span-2 xl:col-span-1">
        <div>
          <h3 className="text-sm font-semibold">Quick Actions</h3>
          <p className="text-xs text-muted-foreground">
            Record a new transaction
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={onAddCredit}
            className="h-auto min-h-20 w-full flex-col items-start justify-center gap-2 rounded-xl border-emerald-200 bg-emerald-50 px-4 py-3 text-emerald-700 shadow-none transition-all hover:border-emerald-300 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400 dark:hover:bg-emerald-500/20"
          >
            <div className="flex size-8 items-center justify-center rounded-lg bg-emerald-500/15">
              <Plus className="size-4" />
            </div>

            <span className="text-sm font-semibold">Add Credit</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={onAddDebit}
            className="h-auto min-h-20 w-full flex-col items-start justify-center gap-2 rounded-xl border-rose-200 bg-rose-50 px-4 py-3 text-rose-700 shadow-none transition-all hover:border-rose-300 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500/20"
          >
            <div className="flex size-8 items-center justify-center rounded-lg bg-rose-500/15">
              <Plus className="size-4" />
            </div>

            <span className="text-sm font-semibold">Add Debit</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
