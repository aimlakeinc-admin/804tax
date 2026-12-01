import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/lib/seo/json-ld";
import { business } from "@/config/business";
import { siteMetadata } from "@/lib/seo/metadata";
import { AnalyticsScripts } from "@/components/layout/AnalyticsScripts";
import { GsapSiteEffects } from "@/components/motion/GsapSiteEffects";

const display = Manrope({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.domain),
  ...siteMetadata,
};

export const viewport: Viewport = {
  themeColor: "#006B3C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-CA" className={`${display.variable} ${body.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <OrganizationJsonLd />
        <WebSiteJsonLd />
        <AnalyticsScripts />
        <GsapSiteEffects />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}