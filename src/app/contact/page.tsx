import type { Metadata } from "next";
import ContactForm from "@/components/contact-form";
import { Mail, ShieldCheck, Timer } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a confidential security engagement with our offensive security team.",
};

export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-background text-slate-900 dark:text-white">
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute right-0 top-0 h-[600px] w-[600px] -translate-y-1/2 translate-x-1/3 rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-[500px] w-[500px] translate-y-1/3 -translate-x-1/4 rounded-full bg-[#315a68]/20 blur-[100px]" />
      </div>

      <main className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 py-16 lg:grid-cols-2 lg:gap-24">
        <div className="flex flex-col justify-start">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-primary">
            Accepting New Engagements
          </div>
          <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl">
            Start Your <span className="text-primary">Engagement</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-slate-600 dark:text-text-muted">
            Ready to test your defenses against real-world threats? Fill out the form to schedule a confidential consultation with our offensive security engineers.
          </p>

          <div className="mt-10 space-y-6">
            <div className="flex items-start gap-4">
              <div className="rounded-lg border border-border-dark bg-surface-dark p-3 text-primary">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">Secure Communications</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-text-muted">
                  For sensitive inquiries, request our encryption key in the message field.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="rounded-lg border border-border-dark bg-surface-dark p-3 text-primary">
                <Timer className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">Response Time</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-text-muted">
                  Our team responds within 1-2 business days.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="rounded-lg border border-border-dark bg-surface-dark p-3 text-primary">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">Authorized Testing Only</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-text-muted">
                  Written authorization and rules of engagement are mandatory before any testing.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border-dark/50 bg-surface-dark p-6 shadow-2xl sm:p-8">
          <ContactForm />
        </div>
      </main>
    </div>
  );
}
