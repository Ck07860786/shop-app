import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  Package,
  ShoppingCart,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export interface StatItem {
  title: string;
  value: string;
  trend: string;
  trendDirection: "up" | "down";
  isFavorable: boolean;
  comparisonText: string;
  icon: LucideIcon;
  iconBgClass: string;
  iconColorClass: string;
}

const DEFAULT_STATS: StatItem[] = [
  {
    title: "Total Stock Value",
    value: "₹12,48,320",
    trend: "+6.8%",
    trendDirection: "up",
    isFavorable: true,
    comparisonText: "from last month",
    icon: Package,
    iconBgClass: "bg-emerald-500/15",
    iconColorClass: "text-emerald-600 dark:text-emerald-400",
  },
  {
    title: "Total Sales",
    value: "₹4,86,750",
    trend: "+14.2%",
    trendDirection: "up",
    isFavorable: true,
    comparisonText: "from last month",
    icon: ShoppingCart,
    iconBgClass: "bg-emerald-500/15",
    iconColorClass: "text-emerald-600 dark:text-emerald-400",
  },
  {
    title: "Total Expenses",
    value: "₹1,32,400",
    trend: "+8.1%",
    trendDirection: "up",
    isFavorable: false,
    comparisonText: "from last month",
    icon: Wallet,
    iconBgClass: "bg-rose-500/15",
    iconColorClass: "text-rose-600 dark:text-rose-400",
  },
  {
    title: "Net Profit",
    value: "₹3,54,350",
    trend: "+16.5%",
    trendDirection: "up",
    isFavorable: true,
    comparisonText: "from last month",
    icon: BarChart3,
    iconBgClass: "bg-blue-500/15",
    iconColorClass: "text-blue-600 dark:text-blue-400",
  },
];

interface ExpenseStatsProps {
  stats?: StatItem[];
}

export const ExpenseStats = ({ stats = DEFAULT_STATS }: ExpenseStatsProps) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;
        const TrendArrow = item.trendDirection === "up" ? ArrowUp : ArrowDown;

        return (
          <Card key={item.title}>
            <CardContent className="flex items-center gap-4">
              <div
                className={`flex size-12 shrink-0 items-center justify-center rounded-full ${item.iconBgClass}`}
              >
                <Icon className={`size-5 ${item.iconColorClass}`} />
              </div>

              <div className="min-w-0 space-y-0.5">
                <p className="truncate text-sm text-muted-foreground">
                  {item.title}
                </p>
                <p className="truncate text-2xl font-bold tracking-tight tabular-nums">
                  {item.value}
                </p>
                <p className="flex items-center gap-1 text-xs">
                  <span
                    className={`inline-flex items-center gap-0.5 font-medium ${
                      item.isFavorable
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    <TrendArrow className="size-3.5" />
                    {item.trend}
                  </span>
                  <span className="truncate text-muted-foreground">
                    {item.comparisonText}
                  </span>
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};
