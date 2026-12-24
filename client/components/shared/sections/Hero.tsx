import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  CircleCheck,
  FileText,
  Sparkles,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-50/80 via-white to-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 size-96 rounded-full bg-blue-200/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-0 size-96 rounded-full bg-teal-200/25 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pt-12 pb-16 sm:px-6 md:pt-16 md:pb-24 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="flex flex-col gap-6 lg:col-span-6">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-200/80 bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-teal-700 shadow-xs">
            <Sparkles className="size-3.5" />
            <span>INVENTORY · SALES · CASHBOOK</span>
          </div>

          <h1 className="text-4xl leading-[1.08] font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Run Your Business.{" "}
            <span className="block bg-gradient-to-r from-teal-900 via-teal-600 to-teal-500 bg-clip-text text-transparent">
              Master Every Ledger.
            </span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            CompleteLedger brings inventory tracking, GST-ready invoicing,
            daily credit &amp; debit cashbook, and real-time profit insights
            into one simple workspace built for shop owners.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/signup"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-teal-600 px-7 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:bg-teal-700 hover:shadow-lg hover:shadow-blue-600/25"
            >
              Get Started Free
              <ArrowRight className="size-4" />
            </Link>

            <Link
              href="#features"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50"
            >
              Explore Features
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <CircleCheck className="size-4 text-emerald-500" />
              Free to start
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CircleCheck className="size-4 text-emerald-500" />
              No card required
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CircleCheck className="size-4 text-emerald-500" />
              Setup in 2 minutes
            </span>
          </div>

          <div className="mt-2 grid grid-cols-3 gap-6 border-t border-slate-200 pt-6">
            <div>
              <p className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                99.8%
              </p>
              <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                Stock Accuracy
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                1-Click
              </p>
              <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                PDF Invoices
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Real-Time
              </p>
              <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                Profit Tracking
              </p>
            </div>
          </div>
        </div>


        <div className="relative lg:col-span-6">
          <div
            aria-hidden="true"
            className="absolute inset-4 rounded-3xl bg-gradient-to-tr from-teal-500/15 via-teal-400/10 to-teal-500/15 blur-2xl"
          />

          <div className="relative mx-auto max-w-lg lg:max-w-none">
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2 shadow-2xl shadow-slate-900/10">
              <Image
                alt="CompleteLedger dashboard preview"
                src="/rightherodashborad.png"
                width={769}
                height={890}
                className="h-auto w-full rounded-xl object-cover"
                priority
              />
            </div>


            <div className="hidden items-center gap-2.5 rounded-xl border border-slate-200 bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-sm sm:flex sm:absolute sm:-bottom-4 sm:-left-6">
              <div className="flex size-9 items-center justify-center rounded-lg bg-blue-50 text-teal-600">
                <FileText className="size-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-900">
                  Instant Invoicing
                </p>
                <p className="text-[11px] text-slate-500">
                  Print &amp; share clean PDFs
                </p>
              </div>
            </div>

            <div className="hidden items-center gap-2.5 rounded-xl border border-slate-200 bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-sm sm:flex sm:absolute sm:top-6 sm:-right-5">
              <div className="flex size-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <BarChart3 className="size-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-900">
                  Auto Profit Calc
                </p>
                <p className="text-[11px] text-slate-500">
                  Stock deducted live
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
