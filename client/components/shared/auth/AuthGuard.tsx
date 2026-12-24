"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/app/hooks/useAuth";
import { Skeleton } from "@/components/ui/skeleton";
import { DashboardPageSkeleton } from "@/components/shared/dashboard/DashboardSkeletons";

export default function AuthGuard({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const isSetupRoute = pathname === "/dashboard/setup";
  const needsBusinessSetup = Boolean(user && !user.business && !isSetupRoute);

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace("/signin");
      return;
    }

    if (needsBusinessSetup) {
      router.replace("/dashboard/setup");
    }
  }, [loading, user, needsBusinessSetup, router]);

  if (loading) {
    return (
      <div className="flex min-h-svh w-full bg-background">
        <aside className="hidden w-64 shrink-0 flex-col justify-between border-r p-4 md:flex">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Skeleton className="size-8 rounded-lg" />
              <div className="space-y-1.5">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-28" />
              </div>
            </div>
            <div className="space-y-2">
              <Skeleton className="h-8 w-full rounded-md" />
              <Skeleton className="h-8 w-full rounded-md" />
              <Skeleton className="h-8 w-full rounded-md" />
              <Skeleton className="h-8 w-full rounded-md" />
              <Skeleton className="h-8 w-full rounded-md" />
            </div>
          </div>
          <div className="space-y-2">
            <Skeleton className="h-10 w-full rounded-md" />
            <Skeleton className="h-8 w-full rounded-md" />
          </div>
        </aside>

        <div className="flex flex-1 flex-col">
          <div className="flex h-14 items-center gap-3 border-b px-4">
            <Skeleton className="size-7 rounded-md" />
            <Skeleton className="h-4 w-24" />
          </div>
          <div className="flex-1 p-6">
            <DashboardPageSkeleton />
          </div>
        </div>
      </div>
    );
  }

  if (!user || needsBusinessSetup) {
    return null;
  }

  return <>{children}</>;
}
