import type { Metadata, Viewport } from "next";
import { Montserrat, Newsreader, Source_Sans_3, Syne } from "next/font/google";

import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { isIndexable } from "@/config/indexing";
import { site, siteUrl } from "@/config/site";
import { siteGraphJsonLd } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

import "./globals.css";

const sans = Source_Sans_3({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-sans",
});

const heading = Montserrat({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  weight: ["500", "600", "700"],
  variable: "--font-heading",
});

const editorial = Newsreader({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  style: ["normal", "italic"],
  weight: ["400", "500"],
  variable: "--font-editorial",
});

const brandSubline = Syne({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  weight: ["400", "500"],
  variable: "--font-brand-subline",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
  },
  twitter: { card: "summary_large_image" },
  robots: isIndexable()
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      }
    : { index: false, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={site.language}
      className={cn(
        sans.variable,
        heading.variable,
        editorial.variable,
        brandSubline.variable,
      )}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:text-foreground focus:outline-2 focus:outline-offset-2 focus:outline-ring"
        >
          İçeriğe geç
        </a>
        <SiteHeader />
        <main id="content" className="w-full flex-1">
          {children}
        </main>
        <SiteFooter />
        <JsonLd data={siteGraphJsonLd()} />
      </body>
    </html>
  );
}
