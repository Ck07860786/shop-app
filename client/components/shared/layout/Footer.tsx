import Link from "next/link";
import { BrandLogo } from "@/components/shared/layout/BrandLogo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="space-y-4 lg:col-span-1">
            <Link href="/" className="inline-flex items-center" aria-label="CompleteLedger home">
              <BrandLogo variant="full" className="h-24 w-full" />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-slate-600">
              Complete business management for modern shop owners — inventory,
              sales invoices, cashbook, and profit insights in one place.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Product</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/#features" className="transition-colors hover:text-blue-600">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="transition-colors hover:text-blue-600">
                  How it Works
                </Link>
              </li>
              <li>
                <Link href="/#highlights" className="transition-colors hover:text-blue-600">
                  Why CompleteLedger
                </Link>
              </li>
            </ul>
          </div>

          {/* Modules */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Modules</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/dashboard/inventory" className="transition-colors hover:text-blue-600">
                  Inventory Tracking
                </Link>
              </li>
              <li>
                <Link href="/dashboard/sales" className="transition-colors hover:text-blue-600">
                  Sales &amp; Invoices
                </Link>
              </li>
              <li>
                <Link href="/dashboard/cashbook" className="transition-colors hover:text-blue-600">
                  Credit &amp; Debit Cashbook
                </Link>
              </li>
              <li>
                <Link href="/dashboard/settings" className="transition-colors hover:text-blue-600">
                  Business Settings
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Account</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/signin" className="transition-colors hover:text-blue-600">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/signup" className="transition-colors hover:text-blue-600">
                  Create Free Account
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="transition-colors hover:text-blue-600">
                  Open Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {year} CompleteLedger. All rights reserved.</p>
          <p>Built for shops, retailers, and growing businesses.</p>
        </div>
      </div>
    </footer>
  );
}
