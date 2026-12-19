import { Card, CardContent } from "@/components/ui/card";
import { StatsCardsSkeleton } from "@/components/shared/dashboard/DashboardSkeletons";
import {
  AlertTriangle,
  Boxes,
  IndianRupee,
  Package,
  type LucideIcon,
} from "lucide-react";

export interface InventoryStatItem {
  title: string;
  value: string;
  description?: string;
  icon: LucideIcon;
  iconBgClass: string;
  iconColorClass: string;
}

const DEFAULT_INVENTORY_STATS: InventoryStatItem[] = [
  {
    title: "Total Products",
    value: "248",
    description: "Active items in catalog",
    icon: Package,
    iconBgClass: "bg-blue-500/15",
    iconColorClass: "text-blue-600 dark:text-blue-400",
  },
  {
    title: "Total Stock",
    value: "1,420",
    description: "Total units available",
    icon: Boxes,
    iconBgClass: "bg-emerald-500/15",
    iconColorClass: "text-emerald-600 dark:text-emerald-400",
  },
  {
    title: "Low Stock",
    value: "18",
    description: "Items needing restock",
    icon: AlertTriangle,
    iconBgClass: "bg-amber-500/15",
    iconColorClass: "text-amber-600 dark:text-amber-400",
  },
  {
    title: "Inventory Value",
    value: "₹12,48,320",
    description: "Total stock worth",
    icon: IndianRupee,
    iconBgClass: "bg-teal-500/15",
    iconColorClass: "text-teal-600 dark:text-teal-400",
  },
];

interface InventoryStatsProps {
  stats?: InventoryStatItem[];
  loading?: boolean;
}

export const InventoryStats = ({
  stats = DEFAULT_INVENTORY_STATS,
  loading = false,
}: InventoryStatsProps) => {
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
