"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  ShoppingBag,
  Menu,
  LayoutDashboard,
  UserRound,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/app/hooks/useAuth";

export default function Header() {
  const pathname = usePathname();
  const { user, loading, logout } = useAuth();

  if (pathname.startsWith("/dashboard")) {
    return null;
  }
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <ShoppingBag className="h-6 w-6 text-slate-800" />
          <span className="text-xl font-bold tracking-tight text-slate-900">
            ShopFlow
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          <Link
            href="/features"
            className="text-slate-600 hover:text-slate-900"
          >
            Features
          </Link>

          <Link
            href="/solutions"
            className="text-slate-600 hover:text-slate-900"
          >
            Solutions
          </Link>

          <Link href="/pricing" className="text-slate-600 hover:text-slate-900">
            Pricing
          </Link>

          <Link href="/docs" className="text-slate-600 hover:text-slate-900">
            Documentation
          </Link>

          <Link href="/company" className="text-slate-600 hover:text-slate-900">
            Company
          </Link>
        </div>

        <div className="flex items-center gap-3">
          {loading ? (
            <span className="text-sm">Loading...</span>
          ) : user ? (
            <>
              <span className="flex items-center gap-2">
                <UserRound size={20} />
                {user.name}
              </span>

              <Link href="/dashboard">
                <span className="flex items-center gap-2">
                  <LayoutDashboard size={18} />
                  Dashboard
                </span>
              </Link>

              <button onClick={logout} className="flex items-center gap-2">
                <LogOut size={18} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/signin">Login</Link>
              <Link href="/signup">Sign Up</Link>
            </>
          )}

          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </nav>
    </header>
  );
}
