"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  UserRound,
} from "lucide-react";
import { useAuth } from "@/app/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/shared/layout/BrandLogo";

export default function Header() {
  const pathname = usePathname();
  const { user, loading, logout } = useAuth();

  if (pathname.startsWith("/dashboard")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center" aria-label="CompleteLedger home">
          <BrandLogo variant="full" className="h-24 w-full" />
        </Link>

        <div className="hidden items-center gap-7 text-sm font-medium md:flex">
          <Link
            href="/#features"
            className="text-slate-600 transition-colors hover:text-slate-900"
          >
            Features
          </Link>
          <Link
            href="/#how-it-works"
            className="text-slate-600 transition-colors hover:text-slate-900"
          >
            How it Works
          </Link>
          <Link
            href="/#highlights"
            className="text-slate-600 transition-colors hover:text-slate-900"
          >
            Why Us
          </Link>
        </div>

        <div className="flex items-center gap-2.5">
          {loading ? (
            <span className="text-xs text-slate-400">Loading...</span>
          ) : user ? (
            <>
              <span className="hidden items-center gap-1.5 text-sm font-medium text-slate-700 sm:inline-flex">
                <UserRound className="size-4 text-teal-600" />
                {user.name}
              </span>

              <Link
                href="/dashboard"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-teal-600 px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700"
              >
                <LayoutDashboard className="size-4" />
                Dashboard
              </Link>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => void logout()}
                className="hidden text-slate-600 hover:text-rose-600 sm:inline-flex"
              >
                <LogOut className="mr-1.5 size-4" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link
                href="/signin"
                className="hidden h-9 items-center rounded-full px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 sm:inline-flex"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="inline-flex h-9 items-center rounded-full bg-teal-600 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
              >
                Get Started
              </Link>
            </>
          )}

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </Button>
        </div>
      </nav>
    </header>
  );
}
