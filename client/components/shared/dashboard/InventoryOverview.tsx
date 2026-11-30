"use client";
import { Label, Pie, PieChart } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
} from "@/components/ui/chart"

export type InventoryStatusKey =
  | "inStock"
  | "lowStock"
  | "outOfStock"
  | "expired";


export interface InventoryItem {
  status: InventoryStatusKey;
  label: string;
  count: number;
  fill: string;
  dotClass: string;
}

const DEFAULT_INVENTORY: InventoryItem[] = [
  {
    status: "inStock",
    label: "In Stock",
    count: 982,
    fill: "var(--color-inStock)",
    dotClass: "bg-emerald-500",
  },
  {
    status: "lowStock",
    label: "Low Stock",
    count: 142,
    fill: "var(--color-lowStock)",
    dotClass: "bg-blue-500",
  },
  {
    status: "outOfStock",
    label: "Out of Stock",
    count: 32,
    fill: "var(--color-outOfStock)",
    dotClass: "bg-amber-400",
  },
  {
    status: "expired",
    label: "Expired",
    count: 92,
    fill: "var(--color-expired)",
    dotClass: "bg-rose-500",
  },
];


const chartConfig = {
  count: { label: "Items" },
  inStock: { label: "In Stock", color: "#10b981" },
  lowStock: { label: "Low Stock", color: "#3b82f6" },
  outOfStock: { label: "Out of Stock", color: "#fbbf24" },
  expired: { label: "Expired", color: "#f43f5e" },
} satisfies ChartConfig;


interface InventoryOverviewProps {
  data?: InventoryItem[];
}

export function InventoryOverview({
  data = DEFAULT_INVENTORY,
}: InventoryOverviewProps) {
  //total sum
  const totalItems = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Inventory Overview</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col items-center justify-between gap-6 sm:flex-row">
       
        <ChartContainer
          config={chartConfig}
          className="aspect-square h-[190px] w-[190px] shrink-0"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={data}
              dataKey="count"
              nameKey="status"
              innerRadius={56}
              outerRadius={82}
              startAngle={90}
              endAngle={-270}
              strokeWidth={0}
            >
            
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy ?? 0) - 6}
                          className="fill-foreground text-2xl font-bold"
                        >
                          {totalItems.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy ?? 0) + 16}
                          className="fill-muted-foreground text-xs"
                        >
                          Total Items
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>

      
        <div className="w-full flex-1 space-y-3">
          {data.map((item) => {
            const percentage =
              totalItems > 0
                ? ((item.count / totalItems) * 100).toFixed(1)
                : "0.0";

            return (
              <div
                key={item.status}
                className="flex items-center justify-between gap-4 text-sm"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`size-2.5 shrink-0 rounded-full ${item.dotClass}`}
                  />
                  <span className="text-muted-foreground">{item.label}</span>
                </div>

                <span className="font-medium tabular-nums">
                  {item.count}{" "}
                  <span className="text-muted-foreground">({percentage}%)</span>
                </span>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}