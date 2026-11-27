import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/config/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.links.siteUrl),
  title: {
    default: "AKIELANCE — Beyond the Horizon.",
    template: "%s | AKIELANCE",
  },
  description: siteConfig.brand.heroDescription,
  keywords: [
    "AKIELANCE",
    "Akash Patil",
    "Technology Brand",
    "Software Engineering",
    "Full-Stack Development",
    "Artificial Intelligence",
    "Computer Vision",
  ],
  authors: [{ name: siteConfig.founder.name }],
  creator: siteConfig.founder.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "AKIELANCE",
    title: "AKIELANCE — Beyond the Horizon.",
    description: siteConfig.brand.heroDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: "AKIELANCE — Beyond the Horizon.",
    description: siteConfig.brand.heroDescription,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-obsidian text-ink-light antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-sky-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-obsidian"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
