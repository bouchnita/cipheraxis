"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Shield, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/pentesting", label: "Pentesting" },
  { href: "/red-team", label: "Red Team" },
  { href: "/methodology", label: "Methodology" },
  { href: "/deliverables", label: "Deliverables" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-slate-200 glass-nav dark:border-[#223f49]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-20 md:px-8">
        <Link href="/" className="flex items-center gap-3 text-slate-900 dark:text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <Shield className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tight">CipherAxis Security</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? "text-primary"
                    : "text-slate-700 hover:text-primary dark:text-slate-300"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/contact"
            className="rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-background-dark shadow-glow transition-all hover:bg-primary-dark hover:shadow-glow-strong"
          >
            Request Quote
          </Link>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-900 dark:border-surface-border/60 dark:text-white"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-slate-200 bg-white/95 px-6 py-6 md:hidden dark:border-[#223f49] dark:bg-[#101e22]/95">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`text-sm font-medium transition-colors ${
                    active
                      ? "text-primary"
                      : "text-slate-700 hover:text-primary dark:text-slate-200"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-primary px-4 py-3 text-center text-sm font-bold text-background-dark"
            >
              Request Quote
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
