import type { Metadata } from "next";
import PricingEstimator from "@/components/pricing-estimator";

export const metadata: Metadata = {
  title: "Pricing & Scoping Calculator",
  description: "Generate a preliminary estimate range for your security assessment.",
};

export default function PricingPage() {
  return (
    <div className="relative min-h-screen bg-background text-slate-900 dark:text-white">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-5%] top-[-10%] h-[600px] w-[600px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-[#315a68]/20 blur-[100px]" />
      </div>

      <main className="mx-auto flex w-full max-w-[1100px] flex-col gap-10 px-4 py-12 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl font-bold md:text-4xl">Project Scope Estimator</h1>
            <p className="mt-2 max-w-lg text-slate-600 dark:text-text-dim">
              Configure your engagement parameters to receive an instant preliminary estimate range for your security assessment.
            </p>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm text-slate-500 md:flex dark:border-[#315a68]/30 dark:bg-[#152329]/80 dark:text-[#5c7a85]">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            Live Calculator
          </div>
        </div>

        <PricingEstimator />
      </main>
    </div>
  );
}
