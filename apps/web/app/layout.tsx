import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import "./globals.css";
import "./themes/built/undugu-theme.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "./components/shell";
import site from "../content/site.json";
import { isPubliclyPublishable } from "../lib/publication";

const publishable = isPubliclyPublishable();

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: { default: "Undugu Vero — Growing stronger, together", template: "%s — Undugu Vero" },
  description: "A community platform supporting growth, financial inclusion, empowerment, self-reliance and education.",
  robots: { index: publishable, follow: publishable },
  openGraph: {
    type: "website", locale: "en_KE", siteName: "Undugu Vero",
    title: "Undugu Vero — Growing stronger, together",
    description: "Community, capability and shared possibility.", url: "https://unduguvero.com",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-theme="light" data-astryx-theme="undugu-vero" data-astryx-scheme="light">
      <head>
        <link rel="preload" href="/fonts/ibm-plex-sans-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/inter-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
