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
  applicationName: "AKIELANCE",
  keywords: [
    "AKIELANCE",
    "AKIELANCE Technology",
    "Software Engineering",
    "Product Engineering",
    "Full-Stack Development",
    "Artificial Intelligence",
    "Computer Vision",
    "Infrastructure Diagnostics",
    "VTU Result Analytics",
  ],
  authors: [{ name: "AKIELANCE", url: siteConfig.links.siteUrl }],
  creator: "AKIELANCE",
  publisher: "AKIELANCE",
  alternates: {
    canonical: "./",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.links.siteUrl,
    siteName: "AKIELANCE",
    title: "AKIELANCE — Beyond the Horizon.",
    description: siteConfig.brand.heroDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "AKIELANCE — Beyond the Horizon.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AKIELANCE — Beyond the Horizon.",
    description: siteConfig.brand.heroDescription,
    images: ["/opengraph-image"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.links.siteUrl}/#organization`,
      name: siteConfig.brand.name,
      url: siteConfig.links.siteUrl,
      logo: `${siteConfig.links.siteUrl}/icon.svg`,
      description: siteConfig.brand.heroDescription,
      email: siteConfig.links.email,
      sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.links.siteUrl}/#website`,
      url: siteConfig.links.siteUrl,
      name: siteConfig.brand.name,
      description: siteConfig.brand.heroDescription,
      publisher: {
        "@id": `${siteConfig.links.siteUrl}/#organization`,
      },
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
