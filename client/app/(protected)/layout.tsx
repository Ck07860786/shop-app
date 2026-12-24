"use client";

import { usePathname } from "next/navigation";
import AuthGuard from "@/components/shared/auth/AuthGuard";
import { AppSidebar } from "@/components/shared/layout/AppSidebar";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isSetupRoute = pathname === "/dashboard/setup";

  return (
    <AuthGuard>
      {isSetupRoute ? (
        children
      ) : (
        <TooltipProvider>
          <SidebarProvider>
            <AppSidebar />
            <SidebarInset>
              <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
                <SidebarTrigger className="-ml-1" />
                <Separator orientation="vertical" className="my-auto mr-2 h-4" />
                <span className="text-sm font-medium text-slate-700">
                  Dashboard
                </span>
              </header>
              <div className="flex flex-1 flex-col p-6">{children}</div>
            </SidebarInset>
          </SidebarProvider>
        </TooltipProvider>
      )}
    </AuthGuard>
  );
}
