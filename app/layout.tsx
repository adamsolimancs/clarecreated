import type { Metadata } from "next";
import { Figtree, Goudy_Bookletter_1911 } from "next/font/google";
import { pageMetadata } from "@/app/lib/metadata";
import { siteDescription, siteName, siteUrl, socials } from "@/app/lib/site";
import "./globals.css";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });
const goudy = Goudy_Bookletter_1911({ variable: "--font-goudy", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  ...pageMetadata({ description: siteDescription, path: "/" }),
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: `%s | ${siteName}` },
  robots: { index: true, follow: true },
  keywords: [
    "ClareCreated",
    "clarecreated",
    "claredodo",
    "cooking",
    "recipes",
    "food",
    "social media",
    "TikTok recipes",
    "Instagram food",
    "cooking tips",
    "food creator",
    "home cooking",
  ],
  authors: [{ name: siteName }],
};

const socialUrls = socials.map(({ href }) => href);

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      description: siteDescription,
      inLanguage: "en-US",
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "ClareCreated",
      url: siteUrl,
      logo: `${siteUrl}/logo.png`,
      sameAs: socialUrls,
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/about#person`,
      name: "Clare",
      alternateName: siteName,
      url: `${siteUrl}/about`,
      image: `${siteUrl}/clare.jpeg`,
      sameAs: socialUrls,
      worksFor: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${figtree.variable} ${goudy.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        {children}
      </body>
    </html>
  );
}
