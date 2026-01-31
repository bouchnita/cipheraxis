import type { Metadata } from "next";
import Link from "next/link";
import { Activity, CheckCircle, Layers, Target } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Methodology",
  description: "Structured offensive security methodology aligned with industry frameworks and safe testing practices.",
};

const phases = [
  {
    title: "Discovery & Planning",
    description: "Asset inventory, threat modeling, and rules of engagement definition.",
  },
  {
    title: "Recon & Enumeration",
    description: "Passive and active reconnaissance to map attack surfaces.",
  },
  {
    title: "Exploitation & Validation",
    description: "Manual testing with proof-of-impact and exploit chaining.",
  },
  {
    title: "Reporting & Remediation",
    description: "Actionable reporting with remediation guidance and retest validation.",
  },
];

export default function MethodologyPage() {
  return (
    <div className="bg-background text-slate-900 dark:text-white">
      <section className="relative px-4 py-20 text-white md:px-8">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f2026] via-[#101e22] to-[#0b161a]" />
        <div className="relative mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Layers className="h-4 w-4" />
            Methodology & Safety Controls
          </div>
          <h1 className="mt-4 text-4xl font-black md:text-6xl">Our Engagement Methodology</h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-text-dim">
            Structured, repeatable, and aligned with PTES, MITRE ATT&CK, and NIST guidance.
          </p>
        </div>
      </section>

      <section className="px-4 py-20 md:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          {phases.map((phase, index) => (
            <div
              key={phase.title}
              className="rounded-xl border border-white/10 bg-surface-dark p-6"
            >
              <div className="mb-4 text-sm font-bold text-primary">Phase 0{index + 1}</div>
              <h3 className="text-xl font-semibold">{phase.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-text-dim">
                {phase.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#0c161a] px-4 py-16 text-white md:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#101e23] p-6">
            <Activity className="h-6 w-6 text-primary" />
            <h3 className="mt-4 text-lg font-semibold">Safety First</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-text-dim">
              Testing is executed with explicit change controls, blackout windows, and rollback plans.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#101e23] p-6">
            <Target className="h-6 w-6 text-primary" />
            <h3 className="mt-4 text-lg font-semibold">Objective Driven</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-text-dim">
              Every engagement aligns to defined business risk objectives and measurable outcomes.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#101e23] p-6">
            <CheckCircle className="h-6 w-6 text-primary" />
            <h3 className="mt-4 text-lg font-semibold">Verified Results</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-text-dim">
              Findings are validated manually and mapped to remediation actions with retesting support.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-6xl justify-center">
          <Link
            href="/contact"
            className="rounded-lg bg-primary px-6 py-3 text-sm font-bold text-background-dark"
          >
            Request Engagement Brief
          </Link>
        </div>
      </section>
    </div>
  );
}
