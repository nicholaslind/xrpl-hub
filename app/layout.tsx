import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { pitch } from "@/data/home";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "xrpldev",
    template: "%s · xrpldev",
  },
  description: `Everything a builder needs to ship on XRPL, in one place. ${pitch}`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="pt-14 font-sans antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-signal focus:px-3 focus:py-2 focus:text-ink-950"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" className="mx-auto min-w-0 max-w-6xl px-5 py-10 sm:py-14">
          {children}
        </main>
        <SiteFooter />
        <SpeedInsights />
      </body>
    </html>
  );
}
