import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Admin",
  description: "Leads and estimate submissions",
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [leads, estimates] = await Promise.all([
    prisma.lead.findMany({ orderBy: { createdAt: "desc" }, take: 50 }),
    prisma.estimate.findMany({ orderBy: { createdAt: "desc" }, take: 50 }),
  ]);

  return (
    <div className="bg-background px-4 py-16 text-slate-900 dark:text-white md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <header className="flex flex-col gap-3">
          <h1 className="text-3xl font-bold">Admin Console</h1>
          <p className="text-slate-500 dark:text-text-dim">
            Authenticated view of inbound leads and scope estimates.
          </p>
        </header>

        <section className="rounded-2xl border border-surface-border/60 bg-surface-dark p-6">
          <h2 className="text-xl font-semibold">Leads</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="text-left text-slate-500 dark:text-text-dim">
                <tr>
                  <th className="py-2 pr-4">Date</th>
                  <th className="py-2 pr-4">Name</th>
                  <th className="py-2 pr-4">Company</th>
                  <th className="py-2 pr-4">Email</th>
                  <th className="py-2 pr-4">Service</th>
                  <th className="py-2 pr-4">NDA</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody className="text-slate-700 dark:text-white/90">
                {leads.length === 0 ? (
                  <tr>
                    <td className="py-3 text-slate-500 dark:text-text-dim" colSpan={7}>
                      No leads yet.
                    </td>
                  </tr>
                ) : (
                  leads.map((lead) => (
                    <tr key={lead.id} className="border-t border-white/5">
                      <td className="py-3 pr-4">
                        {lead.createdAt.toLocaleString()}
                      </td>
                      <td className="py-3 pr-4">{lead.name}</td>
                      <td className="py-3 pr-4">{lead.company}</td>
                      <td className="py-3 pr-4">{lead.email}</td>
                      <td className="py-3 pr-4">{lead.serviceInterest}</td>
                      <td className="py-3 pr-4">
                        {lead.ndaRequired ? "Yes" : "No"}
                      </td>
                      <td className="py-3">{lead.status}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-2xl border border-surface-border/60 bg-surface-dark p-6">
          <h2 className="text-xl font-semibold">Estimates</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="text-left text-slate-500 dark:text-text-dim">
                <tr>
                  <th className="py-2 pr-4">Date</th>
                  <th className="py-2 pr-4">Email</th>
                  <th className="py-2 pr-4">Inputs</th>
                  <th className="py-2">Result</th>
                </tr>
              </thead>
              <tbody className="text-slate-700 dark:text-white/90">
                {estimates.length === 0 ? (
                  <tr>
                    <td className="py-3 text-slate-500 dark:text-text-dim" colSpan={4}>
                      No estimates yet.
                    </td>
                  </tr>
                ) : (
                  estimates.map((estimate) => (
                    <tr key={estimate.id} className="border-t border-white/5">
                      <td className="py-3 pr-4">
                        {estimate.createdAt.toLocaleString()}
                      </td>
                      <td className="py-3 pr-4">{estimate.email ?? "-"}</td>
                      <td className="py-3 pr-4">
                        <pre className="max-w-xs whitespace-pre-wrap text-xs text-slate-500 dark:text-text-dim">
                          {JSON.stringify(estimate.inputsJson, null, 2)}
                        </pre>
                      </td>
                      <td className="py-3">
                        <pre className="max-w-xs whitespace-pre-wrap text-xs text-slate-500 dark:text-text-dim">
                          {JSON.stringify(estimate.resultJson, null, 2)}
                        </pre>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
