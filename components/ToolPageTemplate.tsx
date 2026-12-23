import Link from "next/link";
import { ToolRecord } from "@/types/tool";
import { getRelatedTools } from "@/data/tools";
import ToolInterface from "./ToolInterface";
import CategoryIcon from "./CategoryIcon";
import { getCategory } from "@/data/categories";
import { guides } from "@/data/guides";
import ToolUsedTracker from "@/components/analytics/ToolUsedTracker";
import AdSlot from "@/components/ads/AdSlot";

import FavoriteButton from "@/components/FavoriteButton";
import { absoluteUrl } from "@/lib/config/site";

export default function ToolPageTemplate({ tool }: { tool: ToolRecord }) {
  const studio = ["CatalogMaker", "CarouselMaker"].includes(tool.component);
  const category = getCategory(tool.category)?.name ?? tool.category;
  const reading = guides
    .filter(
      (g) => g.indexable && (tool.relatedGuides?.includes(g.slug) || g.relatedTools.includes(tool.slug)),
    )
    .slice(0, 3);
  const related = getRelatedTools(tool);

  const toolUrl = absoluteUrl(`/${tool.category}/${tool.slug}`);

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.toolName,
    url: toolUrl,
    description: tool.metaDescription,
    "@id": toolUrl + "#app",
    applicationCategory:
      tool.category === "students"
        ? "EducationalApplication"
        : tool.category === "developer"
          ? "DeveloperApplication"
          : "UtilitiesApplication",
    inLanguage: "en",
    dateModified: tool.lastUpdated,
    publisher: { "@id": absoluteUrl("/") + "/#organization" },
    isPartOf: { "@id": absoluteUrl("/") + "/#website" },
    image: absoluteUrl("/opengraph-image"),
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tool.faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: category, item: absoluteUrl(`/${tool.category}`) },
      { "@type": "ListItem", position: 3, name: tool.toolName, item: toolUrl },
    ],
  };

  return (
    <main className="workbench">
      <ToolUsedTracker
        slug={tool.slug}
        toolName={tool.toolName}
        category={tool.category}
        metaDescription={tool.metaDescription}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [webAppSchema, breadcrumbSchema, ...(tool.faq.length ? [faqSchema] : [])],
          }).replace(/</g, "\u003c"),
        }}
      />

      <div className="mx-auto max-w-6xl px-4 py-6 sm:py-9">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-2 text-sm text-slate-600"
        >
          <Link href="/" className="hover:underline">
            Home
          </Link>{" "}
          /
          <Link href={`/${tool.category}`} className="hover:underline">
            {category}
          </Link>{" "}
          /
          <span aria-current="page" className="text-slate-900">
            {tool.toolName}
          </span>
        </nav>
        <div className={studio ? "grid gap-6" : "grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_300px]"}>
          <div className="min-w-0">
            <header className="mb-5">
              <div className="flex items-center justify-between gap-3">
                <Link
                  href={`/${tool.category}`}
                  className="flex items-center gap-2 text-sm font-semibold text-blue-700"
                >
                  <span className="rounded-xl bg-blue-600 p-2 text-white shadow-sm">
                    <CategoryIcon category={tool.category} size={21} />
                  </span>
                  {category}
                </Link>
                <FavoriteButton
                  slug={tool.slug}
                  toolName={tool.toolName}
                  category={tool.category}
                  metaDescription={tool.metaDescription}
                  className="size-10 justify-center border border-slate-200 bg-white"
                />
              </div>
              <h1 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                {tool.h1}
              </h1>
              <p className="mt-2 max-w-2xl leading-relaxed text-slate-600">{tool.metaDescription}</p>
            </header>
            <div className="tool-panel">
              <ToolInterface name={tool.component} />
            </div>

            {/* Below the tool result, never overlapping its controls — spec §24 placement rule. */}
            <AdSlot position="below-tool-result" />

            <article className="tool-copy">
              <h2>About this tool</h2>
              <p className="mt-3 whitespace-pre-line leading-7 text-slate-700">{tool.intro}</p>
              {tool.howToUse && tool.howToUse.length > 0 && (
                <section id="instructions" className="mt-8 scroll-mt-24">
                  <h2>How to use</h2>
                  <ol className="mt-4 space-y-3">
                    {tool.howToUse.map((step, i) => (
                      <li key={i} className="flex items-start gap-3 leading-7 text-slate-700">
                        <span className="size-7 shrink-0 rounded-lg bg-blue-50 text-center text-sm leading-7 font-bold text-blue-700">
                          {i + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </section>
              )}
              {tool.formula && (
                <section className="mt-8">
                  <h2 className="text-xl font-semibold text-gray-900">Formula</h2>
                  <p className="mt-2 rounded-lg bg-gray-50 px-4 py-2 font-mono text-sm text-gray-800">
                    {tool.formula}
                  </p>
                </section>
              )}

              {tool.features && tool.features.length > 0 && (
                <section className="mt-8">
                  <h2 className="text-xl font-semibold text-gray-900">Features</h2>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-700">
                    {tool.features.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </section>
              )}

              {tool.useCases && tool.useCases.length > 0 && (
                <section className="mt-8">
                  <h2 className="text-xl font-semibold text-gray-900">Use cases</h2>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-700">
                    {tool.useCases.map((u, i) => (
                      <li key={i}>{u}</li>
                    ))}
                  </ul>
                </section>
              )}

              {tool.faq.length > 0 && (
                <section id="questions" className="mt-8 scroll-mt-24">
                  <h2 className="text-xl font-semibold text-gray-900">Frequently asked questions</h2>
                  <div className="mt-2 divide-y divide-gray-200">
                    {tool.faq.map((f, i) => (
                      <details key={i} className="py-4">
                        <summary className="cursor-pointer font-semibold text-slate-900 marker:text-blue-600">
                          {f.question}
                        </summary>
                        <p className="mt-1 text-gray-700">{f.answer}</p>
                      </details>
                    ))}
                  </div>
                </section>
              )}

              <p className="mt-8 border-t border-slate-100 pt-4 text-xs text-slate-500">
                Updated <time dateTime={tool.lastUpdated}>{tool.lastUpdated}</time>
                {tool.reviewer ? ` · Reviewed by ${tool.reviewer}` : ""}
                {tool.source ? ` · Source: ${tool.source}` : ""}
              </p>
            </article>
            <AdSlot position="in-content" />
          </div>
          <aside className={studio ? "grid min-w-0 gap-5 sm:grid-cols-3" : "grid min-w-0 gap-5"} aria-label="More resources">
            <div className="tool-links">
              <h2>On this page</h2>
              {tool.howToUse && tool.howToUse.length > 0 && <a href="#instructions">How to use</a>}
              {tool.faq.length > 0 && <a href="#questions">Frequently asked questions</a>}
              <Link href="/tools" prefetch={false}>
                Browse all tools →
              </Link>
            </div>
            {related.length > 0 && (
              <div className="tool-links">
                <h2>Related tools</h2>
                {related.map((r) => (
                  <Link key={r.slug} href={`/${r.category}/${r.slug}`} prefetch={false}>
                    <CategoryIcon category={r.category} size={18} />
                    {r.toolName}
                  </Link>
                ))}
              </div>
            )}
            {reading.length > 0 && (
              <div className="tool-links">
                <h2>Related guides</h2>
                {reading.map((g) => (
                  <Link key={g.slug} prefetch={false} href={`/guides/${g.slug}`}>
                    {g.title}
                  </Link>
                ))}
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
