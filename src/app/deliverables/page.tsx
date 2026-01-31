import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, FileText, ShieldCheck, Video } from "lucide-react";

export const metadata: Metadata = {
  title: "Engagement Deliverables",
  description: "Clear, actionable deliverables including executive summaries, technical findings, and remediation guidance.",
};

const deliverables = [
  {
    title: "Executive Summary",
    description: "Risk narrative, business impact, and prioritized remediation roadmap.",
  },
  {
    title: "Technical Findings",
    description: "Validated vulnerabilities with reproduction steps and proof-of-concept evidence.",
  },
  {
    title: "Attack Narrative",
    description: "Kill chain narrative describing adversary paths and lateral movement.",
  },
  {
    title: "Retest Validation",
    description: "Verification of fixes and attestation of remediated findings.",
  },
];

const artifacts = [
  "CVSS v3.1 scoring and risk rationale",
  "Annotated screenshots and payload samples",
  "Video PoCs for complex findings",
  "Remediation guidance mapped to controls",
];

export default function DeliverablesPage() {
  return (
    <div className="bg-background text-slate-900 dark:text-white">
      <section className="px-4 py-20 md:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <FileText className="h-4 w-4" />
            Engagement Deliverables
          </div>
          <h1 className="mt-4 text-4xl font-black md:text-6xl">Reports that drive remediation</h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-text-dim">
            We deliver clear, actionable documentation that your engineering, security, and leadership teams can use immediately.
          </p>
        </div>
      </section>

      <section className="px-4 pb-16 md:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          {deliverables.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-white/10 bg-surface-dark p-6"
            >
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-text-dim">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#0c161a] px-4 py-16 text-white md:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#101e23] p-6">
            <ShieldCheck className="h-6 w-6 text-primary" />
            <h3 className="mt-4 text-lg font-semibold">Included Artifacts</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {artifacts.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#101e23] p-6">
            <Video className="h-6 w-6 text-primary" />
            <h3 className="mt-4 text-lg font-semibold">Executive Readout</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-text-dim">
              We walk stakeholders through key findings, risk priorities, and remediation strategy.
            </p>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex rounded-lg bg-primary px-6 py-3 text-sm font-bold text-background-dark"
              >
                Request Sample Deliverables
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
