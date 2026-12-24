import type { Metadata } from "next";
import { siteName } from "./site";

const shareImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "Clare on the front steps of an ivy-covered brownstone",
};

type PageMetadata = {
  /** Omit on the home page, which uses the site name alone. */
  title?: string;
  description: string;
  path: string;
};

/** Next.js replaces `openGraph` wholesale per page, so every page needs the full set. */
export function pageMetadata({ title, description, path }: PageMetadata): Metadata {
  const fullTitle = title ? `${title} | ${siteName}` : siteName;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName,
      locale: "en_US",
      type: "website",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareImage],
    },
  };
}
