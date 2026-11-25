import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, SlidersHorizontal, CircleCheck, Package } from "lucide-react";

export default function Hero() {
  return (
    <section className="w-full bg-gradient-to-b from-teal-50/60 to-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pt-8 pb-16 sm:px-6 md:pt-12 md:pb-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
      
        <div className="flex flex-col gap-6">
         
          <div className="flex items-center gap-2 w-fit rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium text-slate-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-teal-500" />
            <Package className="h-4 w-4 text-teal-600" />
            <span>SMART INVENTORY MANAGEMENT</span>
          </div>

        
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Take Control of{" "}
            <br className="hidden sm:block" />
            Your Business.
            <br />
            <span className="text-teal-600">
              Simplify Every{" "}
              <br className="hidden sm:block" />
              Sale.
            </span>
          </h1>

      
          <p className="max-w-lg text-lg leading-relaxed text-slate-600">
            Manage your products, track inventory, monitor sales and understand
            your business performance — all from one simple platform.
          </p>

         
          <div className="flex flex-wrap items-center gap-4">
         
              <Link href="/signup" className="!h-11 !rounded-full bg-teal-600 px-7 text-sm font-semibold text-white hover:bg-teal-700">
                Get Started <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
         
          
              <Link href="/features"  className="!h-11 !rounded-full border-slate-300 px-7 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                Explore Features{" "}
                <SlidersHorizontal className="ml-1.5 h-4 w-4" />
              </Link>
            
          </div>

          
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
            <span className="flex items-center gap-1.5">
              <CircleCheck className="h-4 w-4 text-teal-600" />
              <span className="font-medium text-slate-700">
                Everything your shop needs, in one place.
              </span>
            </span>
            <span className="text-slate-400">·</span>
            <span>No card required</span>
          </div>

          
          <div className="flex flex-wrap gap-10 border-t border-slate-200 pt-8">
            <div>
              <p className="text-3xl font-bold text-slate-900">99.8%</p>
              <p className="text-sm text-slate-500">Stock Precision</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-900">3.2×</p>
              <p className="text-sm text-slate-500">Fulfillment Speed</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-900">&lt; 15m</p>
              <p className="text-sm text-slate-500">Onboarding Time</p>
            </div>
          </div>
        </div>

      
        <div className="relative flex items-center justify-center">
          <Image
            alt="Dashboard preview"
            src="/rightherodashborad.png"
            width={700}
            height={500}
            className="w-full rounded-2xl  "
            priority
          />
        </div>
      </div>
    </section>
  );
}
