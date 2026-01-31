import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Table2, Bug, Crosshair, Network } from "lucide-react";
import { comparisonRows } from "@/content/site";

export const metadata: Metadata = {
  title: "Services Overview",
  description: "Compare penetration testing, red teaming, and collaborative security engagements.",
};

export default function ServicesPage() {
  return (
    <div className="bg-background text-slate-900 dark:text-white">
      <section className="relative px-4 py-16 md:px-8">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute right-[-10%] top-[-20%] h-[500px] w-[500px] rounded-full bg-primary/10 blur-[120px]" />
          <div className="absolute bottom-[-20%] left-[-10%] h-[420px] w-[420px] rounded-full bg-[#315a68]/20 blur-[100px]" />
        </div>
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Shield className="h-4 w-4" />
            Choose the right engagement
          </div>
          <h1 className="text-4xl font-black md:text-6xl">Security Services Overview</h1>
          <p className="max-w-3xl text-base text-slate-600 dark:text-text-dim md:text-lg">
            Understand the differences between penetration testing, red teaming, and collaborative exercises to select the right approach for your risk profile.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/pricing"
              className="rounded-lg bg-primary px-6 py-3 text-sm font-bold text-background-dark"
            >
              Compare Pricing
            </Link>
            <Link
              href="/contact"
              className="rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 dark:border-white/20 dark:text-white"
            >
              Talk to an Expert
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 pb-12 md:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex items-center gap-3">
            <Table2 className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold">Comparison Matrix</h2>
          </div>
          <div className="overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur">
            <div className="overflow-x-auto">
              <table className="min-w-[800px] w-full text-sm">
                <thead className="bg-[#101e23]/80 text-left">
                  <tr className="border-b border-white/10">
                    <th className="px-6 py-5 text-slate-400">Feature</th>
                    <th className="px-6 py-5 text-primary">Penetration Testing</th>
                    <th className="px-6 py-5 text-red-400">Red Teaming</th>
                    <th className="px-6 py-5 text-purple-300">Purple Teaming</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {comparisonRows.map((row) => (
                    <tr key={row.feature} className="hover:bg-white/5">
                      <td className="px-6 py-4 font-medium text-slate-200">
                        {row.feature}
                      </td>
                      <td className="px-6 py-4 text-slate-400">{row.pentest}</td>
                      <td className="px-6 py-4 text-slate-400">{row.redteam}</td>
                      <td className="px-6 py-4 text-slate-400">{row.purple}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 md:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Bug className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold">Penetration Testing</h3>
            <p className="mt-3 text-sm text-slate-600 dark:text-text-dim">
              Comprehensive vulnerability discovery across applications, networks, and cloud environments with validated findings.
            </p>
            <ul className="mt-4 space-y-2 text-xs text-slate-300">
              <li>Executive summary + technical report</li>
              <li>Validated proof-of-concept findings</li>
              <li>Optional retest window</li>
            </ul>
            <Link
              href="/pentesting"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >
              Explore Pentesting
            </Link>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Crosshair className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold">Red Team Engagements</h3>
            <p className="mt-3 text-sm text-slate-600 dark:text-text-dim">
              Objective-driven adversary simulation to test detection, response, and business impact.
            </p>
            <ul className="mt-4 space-y-2 text-xs text-slate-300">
              <li>Threat actor emulation</li>
              <li>Operational security focus</li>
              <li>Detailed debriefs and after-action review</li>
            </ul>
            <Link
              href="/red-team"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >
              Explore Red Teaming
            </Link>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Network className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold">Purple Teaming</h3>
            <p className="mt-3 text-sm text-slate-600 dark:text-text-dim">
              Collaborative exercises that pair offensive and defensive teams to improve detection.
            </p>
            <ul className="mt-4 space-y-2 text-xs text-slate-300">
              <li>Joint detection engineering</li>
              <li>Immediate feedback loops</li>
              <li>Improved SOC workflows</li>
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >
              Plan a Purple Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
