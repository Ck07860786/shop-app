import { Card, CardContent } from "@/components/ui/card";
import { StatsCardsSkeleton } from "@/components/shared/dashboard/DashboardSkeletons";
import type { LucideIcon } from "lucide-react";

export interface SalesStatItem {
  title: string;
  value: string;
  description?: string;
  icon: LucideIcon;
  iconBgClass: string;
  iconColorClass: string;
}

interface SalesStatsProps {
  stats: SalesStatItem[];
  loading?: boolean;
}

export const SalesStats = ({ stats, loading = false }: SalesStatsProps) => {
  if (loading) {
    return <StatsCardsSkeleton count={4} />;
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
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
                <p className="truncate text-sm font-medium text-muted-foreground">
                  {item.title}
                </p>

                <h3 className="truncate text-xl font-bold tracking-tight tabular-nums sm:text-2xl">
                  {item.value}
                </h3>

                {item.description && (
                  <p className="truncate text-xs text-muted-foreground">
                    {item.description}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};
