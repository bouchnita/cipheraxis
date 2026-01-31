import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-background px-4 py-24 text-center text-slate-900 dark:text-white">
      <p className="text-sm uppercase tracking-widest text-primary">404</p>
      <h1 className="mt-3 text-4xl font-bold">Page not found</h1>
      <p className="mt-4 max-w-md text-sm text-slate-500 dark:text-text-dim">
        The page you are looking for doesn&apos;t exist or has moved.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-lg bg-primary px-6 py-3 text-sm font-bold text-background-dark"
      >
        Return Home
      </Link>
    </div>
  );
}
