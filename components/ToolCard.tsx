import React from "react";
import CategoryIcon from "./CategoryIcon";
import Link from "next/link";
import FavoriteButton from "./FavoriteButton";

interface ToolCardProps {
  slug: string;
  toolName: string;
  category: string;
  description: string;
  className?: string;
}

const CATEGORY_STYLES: Record<string, { label: string; bg: string; text: string }> = {
  calculators: { label: "Calculator", bg: "bg-blue-50", text: "text-blue-700" },
  students: { label: "Student", bg: "bg-indigo-50", text: "text-indigo-700" },
  developer: { label: "Developer", bg: "bg-violet-50", text: "text-violet-700" },
  text: { label: "Text", bg: "bg-sky-50", text: "text-sky-700" },
  converters: { label: "Converter", bg: "bg-teal-50", text: "text-teal-700" },
  image: { label: "Image", bg: "bg-amber-50", text: "text-amber-700" },
  pdf: { label: "PDF", bg: "bg-rose-50", text: "text-rose-700" },
  seo: { label: "SEO", bg: "bg-emerald-50", text: "text-emerald-700" },
  ai: { label: "AI Tool", bg: "bg-purple-50", text: "text-purple-700" },
};

export default function ToolCard({
  slug,
  toolName,
  category,
  description,
  className = "",
}: ToolCardProps) {
  const catStyle = CATEGORY_STYLES[category] || {
    label: category,
    bg: "bg-gray-100",
    text: "text-gray-700",
  };

  return (
    <div
      className={`group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md ${className}`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold ${catStyle.bg} ${catStyle.text}`}
          >
            <CategoryIcon category={category} size={18} />
            <span>{catStyle.label}</span>
          </span>
          <FavoriteButton
            slug={slug}
            toolName={toolName}
            category={category}
            metaDescription={description}
            size="md"
            className="relative z-10"
          />
        </div>

        <Link href={`/${category}/${slug}`} className="mt-4 block after:absolute after:inset-0 after:rounded-2xl">
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
            {toolName}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm text-slate-600 leading-relaxed">
            {description}
          </p>
        </Link>
      </div>

      <span aria-hidden="true" className="mt-5 flex items-center gap-2 text-sm font-semibold text-blue-700">
        Open tool <span className="transition-transform group-hover:translate-x-1">→</span>
      </span>
    </div>
  );
}
