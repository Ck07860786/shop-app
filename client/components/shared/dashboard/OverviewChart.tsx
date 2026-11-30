"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

export interface OverviewChartPoint {
  date: string;
  sales: number;
  expenses: number;
  profit: number;
}


const DEFAULT_CHART_DATA: OverviewChartPoint[] = [
  { date: "Oct 28", sales: 150000, expenses: 60000, profit: 60000 },
  { date: "Nov 1", sales: 220000, expenses: 65000, profit: 115000 },
  { date: "Nov 5", sales: 210000, expenses: 60000, profit: 110000 },
  { date: "Nov 9", sales: 310000, expenses: 78000, profit: 162000 },
  { date: "Nov 13", sales: 280000, expenses: 72000, profit: 150000 },
  { date: "Nov 17", sales: 385000, expenses: 98000, profit: 205000 },
  { date: "Nov 21", sales: 360000, expenses: 88000, profit: 190000 },
  { date: "Nov 25", sales: 465000, expenses: 115000, profit: 245000 },
];

const chartConfig = {
  sales: {
    label: "Sales",
    color: "#10b981",
  },
  expenses: {
    label: "Expenses",
    color: "#f43f5e",
  },
  profit: {
    label: "Profit",
    color: "#3b82f6",
  },
} satisfies ChartConfig;

interface OverviewChartProps {
  data?: OverviewChartPoint[];
}

export function OverviewChart({ data = DEFAULT_CHART_DATA }: OverviewChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sales, Expenses &amp; Profit</CardTitle>

        <CardAction>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-emerald-500" />
              Sales
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-rose-500" />
              Expenses
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-blue-500" />
              Profit
            </span>
          </div>
        </CardAction>
      </CardHeader>

      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[300px] w-full"
        >
          <AreaChart
            data={data}
            margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="fillSales" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-sales)" stopOpacity={0.35} />
                <stop offset="95%" stopColor="var(--color-sales)" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="fillProfit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-profit)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--color-profit)" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="fillExpenses" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-expenses)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--color-expenses)" stopOpacity={0.02} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              width={48}
              tickFormatter={(value: number) =>
                value === 0
                  ? "₹0"
                  : `₹${Number((value / 100000).toFixed(1))}L`
              }
            />

            <ChartTooltip content={<ChartTooltipContent indicator="dot" />} />

            <Area
              type="monotone"
              dataKey="sales"
              stroke="var(--color-sales)"
              strokeWidth={2}
              fill="url(#fillSales)"
              dot={{ r: 3, fill: "var(--color-sales)" }}
              activeDot={{ r: 5 }}
            />
            <Area
              type="monotone"
              dataKey="profit"
              stroke="var(--color-profit)"
              strokeWidth={2}
              fill="url(#fillProfit)"
              dot={{ r: 3, fill: "var(--color-profit)" }}
              activeDot={{ r: 5 }}
            />
            <Area
              type="monotone"
              dataKey="expenses"
              stroke="var(--color-expenses)"
              strokeWidth={2}
              fill="url(#fillExpenses)"
              dot={{ r: 3, fill: "var(--color-expenses)" }}
              activeDot={{ r: 5 }}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}