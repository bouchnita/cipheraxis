import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for CipherAxis Security.",
};

export default function TermsPage() {
  return (
    <div className="bg-background px-4 py-16 text-slate-900 dark:text-white md:px-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="text-3xl font-bold">Terms of Service</h1>
        <p className="text-sm text-slate-600 dark:text-text-dim">
          Effective date: January 28, 2026. These terms govern your use of our
          website and services.
        </p>
        <div className="space-y-6 text-sm text-slate-700 dark:text-slate-300">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Authorized Use Only
            </h2>
            <p>
              All security testing services are performed only with explicit,
              written authorization and mutually agreed rules of engagement. You
              agree to provide valid authorization before any testing begins.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Scope and Deliverables
            </h2>
            <p>
              Engagement scope, timelines, and deliverables are defined in a
              signed statement of work. Estimates on this site are non-binding
              and for planning purposes only.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Confidentiality
            </h2>
            <p>
              We treat engagement data as confidential and expect clients to do
              the same. Any confidentiality obligations are governed by the
              engagement agreement or NDA.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Acceptable Use
            </h2>
            <p>
              You may not use this website to submit unlawful, infringing, or
              malicious content. Unauthorized testing requests are prohibited.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Limitation of Liability
            </h2>
            <p>
              To the extent permitted by law, we are not liable for indirect or
              consequential damages arising from the use of this website or
              services.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Contact
            </h2>
            <p>
              For questions, contact us at contact@domain.tld.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
