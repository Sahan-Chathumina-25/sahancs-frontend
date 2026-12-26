import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Manrope, Playfair_Display } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Preloader } from "@/components/layout/Preloader";
import { ContactFab } from "@/components/layout/ContactFab";
import { siteConfig } from "@/data/site";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bebas",
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

const playfair = Playfair_Display({
  style: ["italic"],
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
});

const title = `${siteConfig.fullName} — ${siteConfig.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s — ${siteConfig.fullName}`,
  },
  description: siteConfig.description,
  keywords: [
    "Sahan Chathumina",
    "Full-Stack Web Developer",
    "Web Developer Sri Lanka",
    "WordPress Developer",
    "WooCommerce",
    "Elementor",
    "UI UX Designer",
    "Figma",
    "Portfolio",
  ],
  authors: [{ name: siteConfig.fullName, url: siteConfig.url }],
  creator: siteConfig.fullName,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
    images: [
      {
        url: "/images/og.png",
        width: 1200,
        height: 630,
        alt: `${siteConfig.fullName} — ${siteConfig.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description,
    images: ["/images/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f4f8",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.fullName,
  alternateName: siteConfig.name,
  jobTitle: siteConfig.title,
  url: siteConfig.url,
  email: `mailto:${siteConfig.email}`,
  image: `${siteConfig.url}/images/portrait-960.webp`,
  sameAs: [siteConfig.github, siteConfig.linkedin],
  knowsAbout: [
    "Full-Stack Web Development",
    "WordPress",
    "WooCommerce",
    "Elementor",
    "UI/UX Design",
    "Networking",
    "Linux",
    "Cybersecurity Research",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  alternateName: siteConfig.fullName,
  url: siteConfig.url,
  description: siteConfig.description,
  publisher: personJsonLd,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bebas.variable} ${manrope.variable} ${playfair.variable}`}
    >
      <body>
        <Preloader />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <ContactFab />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </body>
    </html>
  );
}
