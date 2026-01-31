import Link from "next/link";
import { Shield } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-surface-dark px-4 py-12 text-slate-600 dark:border-[#223f49] dark:bg-background-dark dark:text-slate-400 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-3 text-slate-900 dark:text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <Shield className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold">CipherAxis Security</span>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-sm">
          <Link className="transition-colors hover:text-primary" href="/privacy">
            Privacy
          </Link>
          <Link className="transition-colors hover:text-primary" href="/terms">
            Terms
          </Link>
          <Link className="transition-colors hover:text-primary" href="/contact">
            Contact
          </Link>
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-500">
          Copyright {new Date().getFullYear()} CipherAxis Security. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
