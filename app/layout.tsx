import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import VibeKanbanWrapper from "./VibeKanbanWrapper";
import { I18nProvider } from "@/lib/i18n";
import { ThemeSync } from "@/components/theme-sync";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fffbeb" },
    { media: "(prefers-color-scheme: dark)", color: "#2a1f05" },
  ],
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "JSON Shuttle",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Web",
  description: "Format, validate, fix and escape JSON — fast, safe, privacy-first.",
  url: "https://json.shuttlelab.org",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export const metadata: Metadata = {
  metadataBase: new URL("https://json.shuttlelab.org"),
  title: "JSON Shuttle — JSON Formatter, Validator & Repair Tool",
  description:
    "Format, validate, repair and escape JSON in your browser — fast, safe and privacy-first. Free, no signup, and your data never leaves your device.",
  alternates: {
    canonical: "/",
  },
  // verification: {
  //   google: "<paste-google-search-console-verification-code-here>",
  // },
  openGraph: {
    title: "JSON Shuttle — JSON Formatter, Validator & Repair Tool",
    description:
      "Format, validate, repair and escape JSON in your browser — fast, safe and privacy-first.",
    siteName: "JSON Shuttle",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    card: "summary_large_image",
    title: "JSON Shuttle — JSON Formatter, Validator & Repair Tool",
    description:
      "Format, validate, repair and escape JSON in your browser — fast, safe and privacy-first.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col font-sans antialiased`}
      >
        <ThemeSync />
        <VibeKanbanWrapper />
        <I18nProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </I18nProvider>
      </body>
    </html>
  );
}
