import type { Metadata } from "next";

export function pageMetadata(path: string, name: string, description: string, article = false): Metadata {
  const title = name.includes("ToolArena") ? name : `${name} | ToolArena`;
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ToolArena – Free online tools and calculators" }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      siteName: "ToolArena",
      type: article ? "article" : "website",
      url: path,
      images,
      title,
      description,
    },
    twitter: { card: "summary_large_image", images, title, description },
  };
}
