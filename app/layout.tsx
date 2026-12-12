// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const siteUrl = new URL("https://solankineeraj03.github.io/neeraj-portfolio/");
const portrait = new URL("me.png", siteUrl).href;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Neeraj Solanki — Portfolio",
    template: "%s • Neeraj Solanki",
  },
  description: "Machine Learning Engineer • Applied ML & Edge AI",
  alternates: { canonical: siteUrl },
  openGraph: {
    url: siteUrl,
    siteName: "Neeraj Solanki",
    title: "Neeraj Solanki — Portfolio",
    description: "Machine Learning Engineer • Applied ML & Edge AI",
    images: [portrait],
  },
  twitter: {
    card: "summary_large_image",
    images: [portrait],
  },
};

// ✅ Default export is REQUIRED
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
