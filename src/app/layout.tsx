import type { Metadata } from "next";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://domain.tld";

export const metadata: Metadata = {
  title: {
    default: "CipherAxis Security",
    template: "%s | CipherAxis Security",
  },
  description:
    "Authorized penetration testing and red teaming services for modern engineering organizations.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "CipherAxis Security",
    description:
      "Authorized penetration testing and red teaming services for modern engineering organizations.",
    url: siteUrl,
    siteName: "CipherAxis Security",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CipherAxis Security",
    description:
      "Authorized penetration testing and red teaming services for modern engineering organizations.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background text-foreground antialiased">
        <div className="relative flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1 pt-16 md:pt-20">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
