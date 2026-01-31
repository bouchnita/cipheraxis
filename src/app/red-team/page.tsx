import type { Metadata } from "next";
import Link from "next/link";
import {
  Crosshair,
  Eye,
  Radar,
  ShieldAlert,
  Users,
  CheckCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Red Team Engagements",
  description: "Adversary emulation and stealth operations to test detection and response readiness.",
};

const tactics = [
  {
    title: "Initial Access",
    description: "Phishing, web exploitation, and supply-chain style entry testing.",
    icon: Eye,
  },
  {
    title: "Lateral Movement",
    description: "Privilege escalation and pivoting across critical systems.",
    icon: Radar,
  },
  {
    title: "Impact Objectives",
    description: "Objective-driven actions aligned to business risk.",
    icon: ShieldAlert,
  },
];

const outcomes = [
  "Adversary simulation with operational security",
  "Detection & response gap analysis",
  "Executive-ready after-action review",
  "Remediation guidance and retest support",
];

export default function RedTeamPage() {
  return (
    <div className="bg-background text-slate-900 dark:text-white">
      <section className="relative px-4 py-20 text-white md:px-8">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f2026] via-[#101e22] to-[#0b161a]" />
        <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
            <Crosshair className="h-4 w-4" />
            Red Team Operations
          </div>
          <h1 className="text-4xl font-black leading-tight tracking-tight md:text-6xl">
            Adversary Simulation for High-Impact Defenses
          </h1>
          <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-300">
            Validate detection, response, and containment with stealthy, objective-based red team engagements that require written authorization.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-lg bg-primary px-8 py-3 text-sm font-bold text-background-dark"
            >
              Scope a Red Team
            </Link>
            <Link
              href="/methodology"
              className="rounded-lg border border-white/20 px-8 py-3 text-sm font-bold text-white"
            >
              View Methodology
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-20 md:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-3">
          {tactics.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-white/10 bg-surface-dark p-6"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-text-dim">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#0c161a] px-4 py-20 text-white md:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">Engagement Outcomes</h2>
            <p className="mt-3 text-slate-600 dark:text-text-dim">
              Our red teams focus on measurable outcomes while protecting production stability.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              {outcomes.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#101e23] p-6">
            <h3 className="text-xl font-semibold">Rules of Engagement</h3>
            <p className="mt-3 text-sm text-slate-600 dark:text-text-dim">
              We require documented objectives, written authorization, and clear safety constraints before any red team activity begins.
            </p>
            <div className="mt-6 flex items-center gap-3 rounded-lg border border-white/10 bg-black/30 p-4">
              <Users className="h-5 w-5 text-primary" />
              <span className="text-sm text-slate-600 dark:text-slate-300">
                Collaborative alignment with your SOC, IR, and legal stakeholders.
              </span>
            </div>
            <Link
              href="/contact"
              className="mt-6 inline-flex rounded-lg bg-primary px-6 py-3 text-sm font-bold text-background-dark"
            >
              Request Red Team Brief
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
