"use client";
import { useAuth } from "@/app/hooks/useAuth";
import { DashboardPageSkeleton } from "@/components/shared/dashboard/DashboardSkeletons";
import { ExpenseStats } from "@/components/shared/dashboard/ExpenseStats";
import { InventoryOverview } from "@/components/shared/dashboard/InventoryOverview";
import { OverviewChart } from "@/components/shared/dashboard/OverviewChart";

export default function DashboardPage() {
  const { user, loading } = useAuth();

  if (loading) {
    return <DashboardPageSkeleton />;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Welcome, {user?.name}!</h1>
      <p className="mt-2 text-gray-500">
        Welcome to your CompleteLedger dashboard.
      </p>
      <div className="mt-6">
        <ExpenseStats />
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <OverviewChart />
          <InventoryOverview />
        </div>
      </div>
    </div>
  );
}
