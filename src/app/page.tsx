import Link from "next/link";
import type { Metadata } from "next";
import {
  Activity,
  Bug,
  Cloud,
  Crosshair,
  Globe,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import ContactForm from "@/components/contact-form";
import { homeServices, processSteps } from "@/content/site";

export const metadata: Metadata = {
  title: "Offensive Security Services",
  description:
    "Manual penetration testing and red teaming engagements with clear rules of engagement and actionable reporting.",
};

const iconMap = {
  globe: Globe,
  smartphone: Smartphone,
  activity: Activity,
  shield: ShieldCheck,
  crosshair: Crosshair,
  cloud: Cloud,
};

export default function HomePage() {
  return (
    <div className="bg-background text-slate-900 dark:text-white">
      <section className="hero-mesh relative flex min-h-[600px] items-center justify-center px-4 py-20 md:px-8">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-surface-border bg-surface-dark px-3 py-1">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-medium uppercase tracking-wider text-primary">
                Accepting New Engagements
              </span>
            </div>
            <h1 className="text-4xl font-black leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Security testing that finds what <span className="text-primary">scanners miss.</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-text-dim">
              Manual penetration testing and red teaming for modern engineering teams. Uncover critical vulnerabilities and business logic flaws before attackers do.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-sm font-bold text-background-dark shadow-glow transition hover:bg-primary-dark"
              >
                Start Engagement
              </Link>
              <Link
                href="/deliverables"
                className="flex h-12 items-center justify-center rounded-lg border border-slate-200 bg-surface-dark px-8 text-sm font-bold text-slate-900 transition hover:border-primary/60 dark:border-surface-border dark:text-white"
              >
                View Sample Report
              </Link>
            </div>
            <div className="border-t border-white/5 pt-6">
              <p className="text-sm text-slate-500">Trusted by security teams at:</p>
              <div className="mt-4 flex flex-wrap items-center gap-6 opacity-60">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Bug className="h-4 w-4 text-primary" /> VaultGrid
                </div>
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <ShieldCheck className="h-4 w-4 text-primary" /> SentryForge
                </div>
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Crosshair className="h-4 w-4 text-primary" /> Blackline Labs
                </div>
              </div>
            </div>
          </div>

          <div className="relative hidden h-full min-h-[420px] w-full overflow-hidden rounded-xl border border-surface-border shadow-2xl lg:block">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-transparent" />
            <div className="absolute inset-0 bg-[#101e23]/70 backdrop-blur-sm" />
            <div className="relative flex h-full items-center justify-center p-8">
              <div className="w-full rounded-lg border border-surface-border bg-[#101e23]/90 p-6 shadow-2xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-500" />
                    <span className="text-sm font-mono font-bold">CRITICAL THREAT</span>
                  </div>
                  <span className="text-xs text-slate-400">ID: CVE-2024-9911</span>
                </div>
                <div className="mt-4 h-2 w-full rounded-full bg-slate-800">
                  <div className="h-full w-[82%] rounded-full bg-red-500" />
                </div>
                <div className="mt-4 rounded border border-white/5 bg-black/40 p-3 font-mono text-xs text-green-400">
                  &gt; initiating containment protocol...
                  <br />
                  &gt; isolating affected nodes [10.24.4.18]
                  <br />
                  &gt; trace complete.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background-dark px-4 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <h2 className="text-3xl font-bold">Our Expertise</h2>
            <p className="mt-3 max-w-2xl text-slate-600 dark:text-text-dim">
              Comprehensive security assessments tailored to your technology stack.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {homeServices.map((service) => {
              const Icon = iconMap[service.icon as keyof typeof iconMap] ?? Globe;
              return (
                <div
                  key={service.title}
                  className="group rounded-lg border border-surface-border bg-surface-dark p-6 transition hover:border-primary/50 hover:shadow-[0_0_30px_rgba(13,185,242,0.1)]"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-slate-200 bg-surface-dark text-slate-900 transition group-hover:border-primary/30 group-hover:text-primary dark:border-surface-border dark:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold">{service.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-text-dim">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 px-4 py-20 text-slate-900 dark:border-white/5 dark:bg-[#0d181c] dark:text-white md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold">Engagement Process</h2>
            <p className="mt-2 text-slate-600 dark:text-text-dim">
              Transparent, efficient, and thorough from start to finish.
            </p>
          </div>
          <div className="relative grid grid-cols-1 gap-8 md:grid-cols-4">
            <div className="absolute left-[12%] right-[12%] top-8 hidden h-[2px] bg-gradient-to-r from-surface-border via-primary/50 to-surface-border md:block" />
            {processSteps.map((step, index) => (
              <div key={step.title} className="relative z-10 flex flex-col items-center text-center">
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-full border-2 text-xl font-bold ${
                    index === 0
                      ? "border-primary text-slate-900 shadow-[0_0_15px_rgba(13,185,242,0.3)] dark:text-white"
                      : "border-slate-200 text-gray-500 dark:border-surface-border dark:text-gray-400"
                  } bg-surface-dark`}
                >
                  {index + 1}
                </div>
                <h3 className="mb-2 text-lg font-bold">{step.title}</h3>
                <p className="text-sm text-slate-600 dark:text-text-dim">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background-dark px-4 py-24 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="mb-6 text-3xl font-bold">Actionable Reports, Not Just Data Dumps</h2>
            <p className="mb-6 text-lg text-slate-600 dark:text-text-dim">
              Developer-ready reports with clear reproduction steps, proof of concept evidence, and pragmatic remediation guidance.
            </p>
            <ul className="space-y-4">
              {[
                "CVSS v3.1 Scoring",
                "Executive Summary for Stakeholders",
                "Direct Remediation Support",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <div className="rounded-xl border border-surface-border bg-[#152329] p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-primary/20 text-primary">
                    <Bug className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">External Pentest Report</h4>
                    <p className="text-xs text-slate-500">Sample Engagement - Q4</p>
                  </div>
                </div>
                <div className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs text-green-400">
                  Finalized
                </div>
              </div>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div className="rounded-lg border border-white/5 bg-black/20 p-4">
                  <h5 className="mb-4 text-xs font-bold uppercase text-slate-400">Severity Breakdown</h5>
                  {[
                    { label: "Critical", value: "15%", color: "bg-red-500" },
                    { label: "High", value: "35%", color: "bg-orange-500" },
                    { label: "Medium", value: "25%", color: "bg-yellow-500" },
                    { label: "Low", value: "40%", color: "bg-blue-400" },
                  ].map((item) => (
                    <div key={item.label} className="mb-3 flex items-center gap-3 text-xs">
                      <span className="w-20 font-bold">{item.label}</span>
                      <div className="h-2 flex-1 rounded-full bg-gray-800">
                        <div className={`h-full rounded-full ${item.color}`} style={{ width: item.value }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="rounded-lg border border-white/5 bg-black/20 p-4">
                  <h5 className="mb-4 text-xs font-bold uppercase text-slate-400">Latest Finding</h5>
                  <div className="flex items-start gap-3">
                    <Bug className="mt-0.5 h-5 w-5 text-red-500" />
                    <div>
                      <h6 className="text-sm font-bold">SQL Injection in Search API</h6>
                      <p className="mt-1 text-xs text-gray-400">
                        Found in /api/v1/search via query parameter.
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 rounded border border-white/5 bg-[#0a1216] p-2 font-mono text-xs text-gray-300">
                    Payload: &apos; OR 1=1 --
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-surface-dark px-4 py-24 md:px-8">
        <div className="absolute inset-0 opacity-5 carbon-texture" />
        <div className="relative mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold">Ready to secure your assets?</h2>
            <p className="mt-3 text-slate-600 dark:text-text-dim">
              Tell us about your project and we will get back to you within 24 hours.
            </p>
          </div>
          <div className="rounded-2xl border border-surface-border bg-[#101e23] p-8 shadow-2xl">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
