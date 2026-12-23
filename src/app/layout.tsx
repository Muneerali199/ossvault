import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { LenisProvider } from "@/components/LenisProvider";
import { AuthProvider } from "@/components/AuthProvider";
import { CookieConsent } from "@/components/CookieConsent";
import { Analytics } from "@/components/Analytics";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ossvault.xyz"),
  applicationName: "OssVault",
  title: "OssVault — Kill the Student SaaS Tax",
  description:
    "License-aware, hardware-matched open-source discovery for students: 309 tools across dev, AI, agents, automation and daily life — smart home, finance, recipes, media servers, privacy apps and utilities. Calculate savings, check 8GB RAM compatibility, and export a 1-click docker-compose.yml.",
  keywords: [
    "OssVault",
    "open source alternatives",
    "open source vault",
    "China OSS",
    "student developer tools",
    "docker-compose generator",
    "SaaS bill killer",
    "open source automation tools",
    "self-hosted daily life apps",
    "open source self-hosted apps",
    "agent skills",
    "trending open source tools",
  ],
  openGraph: {
    title: "OssVault — Kill the Student SaaS Tax",
    description:
      "Stop paying ₹4,000–₹10,000/mo for developer SaaS. Discover 309 verified open-source swaps for dev, AI, automation & daily life — matched to your laptop RAM.",
    type: "website",
    siteName: "OssVault",
    url: "https://ossvault.xyz",
  },
  twitter: {
    card: "summary_large_image",
    title: "OssVault — Kill the Student SaaS Tax",
    description:
      "309 verified open-source tools, 70 Docker snippets, hardware match and 1-click stack export. Free forever.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} dark`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#0A0A0A] text-white antialiased selection:bg-[#FACC15] selection:text-[#0A0A0A]"
        style={
          {
            "--font-jetbrains-mono": "var(--font-geist-mono)",
          } as React.CSSProperties
        }
      >
        <LenisProvider>
          <AuthProvider>
            {children}
            <CookieConsent />
            <Analytics />
            <VercelAnalytics />
          </AuthProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
