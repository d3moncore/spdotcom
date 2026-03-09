import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { profile } from "../src/content";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.domain),
  title: {
    default: "Sabarish Padmakumar",
    template: "%s | Sabarish Padmakumar"
  },
  description: "Portfolio of Sabarish Padmakumar. Projects, writing, and software experiments.",
  applicationName: "Sabarish Padmakumar Portfolio",
  keywords: [
    "Sabarish Padmakumar",
    "software engineer portfolio",
    "full stack developer",
    "projects",
    "writing"
  ],
  alternates: {
    canonical: "/"
  },
  authors: [{ name: profile.name, url: profile.domain }],
  creator: profile.name,
  publisher: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: profile.domain,
    siteName: "Sabarish Padmakumar",
    title: "Sabarish Padmakumar",
    description: "Projects, writing, and software experiments."
  },
  twitter: {
    card: "summary",
    title: "Sabarish Padmakumar",
    description: "Projects, writing, and software experiments."
  },
  robots: {
    index: true,
    follow: true
  },
  manifest: "/manifest.webmanifest"
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fff8ef" },
    { media: "(prefers-color-scheme: dark)", color: "#16130f" }
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.variable} ${fraunces.variable}`}>{children}</body>
    </html>
  );
}
