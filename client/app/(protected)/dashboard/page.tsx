"use client";
import { useAuth } from "@/app/hooks/useAuth";
import { DashboardHeader } from "@/components/shared/dashboard/DashboardHeader";
import { ExpenseStats } from "@/components/shared/dashboard/ExpenseStats";
import { InventoryOverview } from "@/components/shared/dashboard/InventoryOverview";
import { OverviewChart } from "@/components/shared/dashboard/OverviewChart";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div>
      <div>
      </div>
      <h1 className="text-2xl font-bold">Welcome, {user?.name}!</h1>
      <p className="mt-2 text-gray-500">
        Welcome to your ShopFlow dashboard.
      </p>
      <div className="mt-6">
        <ExpenseStats />
        <div className="grid gap-4 grid-cols-2 mt-4">
        <OverviewChart/>
        <InventoryOverview/>

      </div>
      </div>
      

     
    </div>
  );
}
