import { Geist, Geist_Mono, Raleway } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import LayoutContent from "./layout-content";
import { auth } from "@/lib/auth";
import type { Metadata, Viewport } from "next";
import {
  APP_URL,
  DEFAULT_TITLE,
  SITE_DESCRIPTION,
  SITE_NAME,
} from "@/lib/metadata";

const raleway = Raleway({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export type ServerSession = typeof auth.$Infer.Session | null;

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: { default: DEFAULT_TITLE, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: SITE_DESCRIPTION,
  },
  verification: { google: "ze3TIUtX0yRpxLheDZ98occjvqsabFeaOXi86Tg2aOc" },
};

export const viewport: Viewport = {
  // Colors the browser UI (mobile address bar). Match your theme tokens.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={raleway.variable} suppressHydrationWarning>
      <head></head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LayoutContent>{children}</LayoutContent>
      </body>
    </html>
  );
}
