import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { LenisProvider } from "@/components/LenisProvider";
import { AuthProvider } from "@/components/AuthProvider";
import { CookieConsent } from "@/components/CookieConsent";
import { Analytics } from "@/components/Analytics";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ossvault.xyz"),
  applicationName: "OssVault",
  title: "OssVault — Kill the Student SaaS Tax",
  description:
    "License-aware, hardware-matched open-source discovery and China-West OSS vault for student developers. Calculate your annual savings, check 8GB RAM compatibility, and export a 1-click docker-compose.yml.",
  keywords: [
    "OssVault",
    "open source alternatives",
    "open source vault",
    "China OSS",
    "student developer tools",
    "docker-compose generator",
    "SaaS bill killer",
  ],
  authors: [{ name: "Muneer Ali" }],
  openGraph: {
    title: "OssVault — Kill the Student SaaS Tax",
    description:
      "Stop paying ₹4,000–₹10,000/mo for developer SaaS. Discover verified MIT/Apache swaps & China OSS Vault gems matched to your laptop RAM.",
    type: "website",
    siteName: "OssVault",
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
      className={`${GeistSans.variable} ${GeistMono.variable} dark`}
    >
      <body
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
          </AuthProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
