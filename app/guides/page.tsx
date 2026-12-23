import { pageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import GuidesList from "@/components/GuidesList";

export const metadata: Metadata = {
  ...pageMetadata(
    "/guides",
    "How-to Guides & Comparisons for Design, PDFs and More",
    "Practical, step-by-step guides covering calculators, student tools, image and PDF tips, and more.",
  ),
};

export default function GuidesIndexPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900">Guides</h1>
      <p className="mt-3 max-w-2xl text-gray-700">Build a catalogue, design a carousel or compare formats before you export.</p>
      <GuidesList />
    </main>
  );
}
