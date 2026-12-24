import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  BarChart3,
  BellRing,
  Building2,
  FileText,
  Package,
} from "lucide-react";
import Hero from "@/components/shared/sections/Hero";
import Footer from "@/components/shared/layout/Footer";

const features = [
  {
    title: "Inventory Management",
    description:
      "Add products with SKU, categories, purchase and selling prices, units, and real-time stock value calculations.",
    icon: Package,
    iconWrap: "bg-teal-50 text-teal-600",
  },
  {
    title: "Sales & PDF Invoices",
    description:
      "Generate professional invoices in seconds, automatically deduct stock, and print, download, or share PDFs.",
    icon: FileText,
    iconWrap: "bg-teal-50 text-teal-600",
  },
  {
    title: "Credit & Debit Cashbook",
    description:
      "Record daily cash inflows and expenses with payment modes, categories, dates, and descriptions in one ledger.",
    icon: ArrowLeftRight,
    iconWrap: "bg-teal-50 text-teal-600",
  },
  {
    title: "Automatic Profit Insights",
    description:
      "Know your exact net profit on every invoice after product cost and discounts with clear visual summaries.",
    icon: BarChart3,
    iconWrap: "bg-teal-50 text-teal-600",
  },
  {
    title: "Low Stock Alerts",
    description:
      "Set custom alert limits per product so you instantly spot low-stock and out-of-stock items before running out.",
    icon: BellRing,
    iconWrap: "bg-teal-50 text-teal-600",
  },
  {
    title: "Business & GST Ready",
    description:
      "Store your shop name, address, phone, optional GSTIN, and invoice footer so every bill reflects your brand.",
    icon: Building2,
    iconWrap: "bg-teal-50 text-teal-600",
  },
];

const steps = [
  {
    step: "01",
    title: "Set up your business profile",
    description:
      "Add your shop name, phone, address, and optional GST number once — it automatically brands every invoice.",
  },
  {
    step: "02",
    title: "Add inventory & daily entries",
    description:
      "List your products with prices and stock thresholds, and log daily credit/debit entries in your cashbook.",
  },
  {
    step: "03",
    title: "Create invoices & track profit",
    description:
      "Bill customers in a few clicks. CompleteLedger deducts stock and calculates your profit automatically.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <main className="flex-1">
        <Hero />

       
        <section id="features" className="border-t border-slate-100 bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-wider text-teal-600 uppercase">
                Features
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Everything your shop needs in one ledger
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Built to replace messy spreadsheets and paper notebooks with a
                fast, reliable system any business owner can use.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
                  >
                    <div
                      className={`inline-flex size-11 items-center justify-center rounded-xl ${feature.iconWrap}`}
                    >
                      <Icon className="size-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        
        <section
          id="how-it-works"
          className="border-y border-slate-200/70 bg-slate-50/70 py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-wider text-teal-600 uppercase">
                How It Works
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Up and running in three simple steps
              </h2>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
              {steps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-teal-700">
                    Step {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

       
        <section id="highlights" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl bg-slate-800 px-6 py-14 text-center shadow-xl sm:px-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 left-1/2 size-72 -translate-x-1/2 rounded-full bg-teal-500/20 blur-3xl"
              />
              <div className="relative mx-auto max-w-2xl space-y-5">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Ready to simplify your business ledger?
                </h2>
                <p className="text-base text-slate-300">
                  Start tracking inventory, recording credit &amp; debit entries,
                  and creating branded PDF invoices with CompleteLedger today.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <Link
                    href="/signup"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-teal-600 px-7 text-sm font-semibold text-white shadow-lg shadow-teal-600/30 transition-colors hover:bg-teal-500"
                  >
                    Create Free Account
                    <ArrowRight className="size-4" />
                  </Link>
                  <Link
                    href="/signin"
                    className="inline-flex h-12 items-center justify-center rounded-full border border-white/20 px-7 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Sign In
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
