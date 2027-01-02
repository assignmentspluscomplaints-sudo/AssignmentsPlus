import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import ClothStage from "@/components/ClothStage";
import MotionShell from "@/components/MotionShell";
import { SITE, SITE_URL } from "@/lib/config";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

const verification: Metadata["verification"] = {};
if (process.env.GOOGLE_SITE_VERIFICATION) {
  verification.google = process.env.GOOGLE_SITE_VERIFICATION;
}
if (process.env.BING_SITE_VERIFICATION) {
  verification.other = { "msvalidate.01": process.env.BING_SITE_VERIFICATION };
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AssignmentsPlus — Assignment Help & Tutoring (AU & UK)",
    template: "%s | AssignmentsPlus",
  },
  description: SITE.description,
  keywords: [
    "AssignmentsPlus",
    "assignment help Australia",
    "assignment help UK",
    "undergraduate assignment help Australia",
    "undergraduate assignment help UK",
    "coursework help UK",
    "essay feedback Australia",
    "essay proofreading Australia",
    "academic proofreading UK",
    "dissertation coaching UK",
    "2:1 to First-Class essay feedback",
    "High Distinction rubric Australia",
    "AGLC4 referencing help",
    "OSCOLA referencing help UK",
    "APA 7th referencing guide",
    "Cite Them Right Harvard",
    "Australian Harvard referencing",
    "university tutoring Australia UK",
    "Umesh Kumar",
  ],
  authors: [{ name: "Umesh Kumar", url: `${SITE_URL}/umesh-kumar/` }],
  creator: "Umesh Kumar",
  publisher: SITE.name,
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: {
      "en-AU": `${SITE_URL}/australia/`,
      "en-GB": `${SITE_URL}/uk/`,
      "x-default": `${SITE_URL}/`,
    },
    types: {
      "application/rss+xml": `${SITE_URL}/rss.xml`,
      "text/markdown": `${SITE_URL}/index.md`,
    },
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    url: `${SITE_URL}/`,
    title: "AssignmentsPlus — Assignment Help & Tutoring (AU & UK)",
    description: SITE.description,
    locale: "en_AU",
    alternateLocale: ["en_GB"],
    images: [
      {
        url: `${SITE_URL}/images/blog/campus.webp`,
        width: 1200,
        height: 675,
        alt: "AssignmentsPlus — Ethical undergraduate academic tutoring and draft feedback for Australia and UK",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AssignmentsPlus — Assignment Help & Tutoring (AU & UK)",
    description: SITE.description,
    images: [`${SITE_URL}/images/blog/campus.webp`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(Object.keys(verification).length > 0 ? { verification } : {}),
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "64x64" },
      { url: "/brand-mark.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.png",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  category: "education",
  applicationName: SITE.name,
  referrer: "origin-when-cross-origin",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${fraunces.variable} ${jetbrains.variable}`}
    >
      <head>
        <link rel="describedby" href="/llms.txt" type="text/plain" title="LLM Site Summary" />
        <link rel="alternate" href="/llms-full.txt" type="text/plain" title="Full LLM Context" />
        <link rel="alternate" href="/index.md" type="text/markdown" title="Markdown Representation" />
        <link rel="service-meta" href="/.well-known/mcp/server-card.json" type="application/json" title="MCP Server Card" />
      </head>
      <body>
        <ClothStage />
        <MotionShell />
        <a href="#main-content" className="srOnly">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <MobileBar />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments);};window.gtag('js',new Date());window.gtag('config','AW-17873267812');window.__apGtagReady=true;`}
        </Script>
        <Script
          id="gtag-loader"
          src="https://www.googletagmanager.com/gtag/js?id=AW-17873267812"
          strategy="afterInteractive"
        />
        <Script
          id="gtm-loader"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NSRX7FKR"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
