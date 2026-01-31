import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for CipherAxis Security.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-background px-4 py-16 text-slate-900 dark:text-white md:px-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="text-3xl font-bold">Privacy Policy</h1>
        <p className="text-sm text-slate-600 dark:text-text-dim">
          Effective date: January 28, 2026. This policy explains how we collect,
          use, and protect information when you interact with our site and
          services.
        </p>
        <div className="space-y-6 text-sm text-slate-700 dark:text-slate-300">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Information We Collect
            </h2>
            <p>
              We collect information you voluntarily provide through our contact
              and scoping forms, such as your name, company, email address, and
              project scope details. We also collect basic technical data (e.g.
              IP address and user agent) to help prevent abuse and ensure the
              security of our services.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              How We Use Information
            </h2>
            <p>
              We use your information to respond to requests, scope authorized
              security engagements, deliver reports, and improve our services.
              We do not sell personal data.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Sharing and Disclosure
            </h2>
            <p>
              We share information only with authorized personnel and trusted
              service providers who support our operations. We may disclose
              information to comply with legal obligations or to protect our
              rights and users.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Data Retention
            </h2>
            <p>
              We retain submissions only as long as needed to fulfill the
              purposes described above or as required by law. You may request
              deletion of your information, subject to contractual or legal
              requirements.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Security
            </h2>
            <p>
              We implement administrative, technical, and physical safeguards to
              protect information. No method of transmission or storage is
              completely secure, but we work to maintain appropriate safeguards.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Contact
            </h2>
            <p>
              For privacy questions or requests, contact us at
              contact@domain.tld.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
