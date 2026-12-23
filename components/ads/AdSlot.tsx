"use client";

import { useEffect, useRef } from "react";

export type AdPosition =
  | "in-content"
  | "below-tool-result"
  | "sidebar"
  | "in-guide"
  | "homepage-bottom"
  | "category-bottom";

// Next inlines only literal NEXT_PUBLIC_* accesses in browser bundles.
function getSlot(position: AdPosition) {
  const slots: Record<AdPosition, string | undefined> = {
    "in-content": process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_CONTENT,
    "below-tool-result": process.env.NEXT_PUBLIC_ADSENSE_SLOT_BELOW_TOOL,
    sidebar: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR,
    "in-guide": process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_GUIDE,
    "homepage-bottom": process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOMEPAGE,
    "category-bottom": process.env.NEXT_PUBLIC_ADSENSE_SLOT_CATEGORY,
  };
  return slots[position] || slots["in-content"];
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * AdSlot component prepared for Google AdSense integration:
 * - Positioned safely away from critical tool action buttons
 * - Renders nothing in production when no AdSense client is configured
 * - Never shows broken layout or intrusive fake placeholders to users
 * - Debug mode available via NEXT_PUBLIC_SHOW_AD_PLACEHOLDERS=true
 */
export default function AdSlot({
  position,
  className = "",
}: {
  position: AdPosition;
  className?: string;
}) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const slot = getSlot(position);
  const showPlaceholders = process.env.NEXT_PUBLIC_SHOW_AD_PLACEHOLDERS === "true";
  const insRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    if (!client || !slot || !insRef.current || insRef.current.dataset.requested) return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      insRef.current.dataset.requested = "true";
    } catch {
      // AdSense blocked or not loaded yet — fail silently, never break the page
    }
  }, [client, slot]);

  if (!client || !slot) {
    if (!showPlaceholders) return null;
    return (
      <div
        aria-hidden="true"
        className={`my-6 flex h-24 items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 text-xs text-gray-500 ${className}`}
      >
        Ad slot: {position} (set NEXT_PUBLIC_ADSENSE_CLIENT + matching slot ID to activate)
      </div>
    );
  }

  return (
    <div className={`my-8 min-h-[280px] rounded-xl bg-gray-50/50 p-2 text-center ${className}`}>
      <span className="mb-2 block text-xs text-slate-500">Advertisements</span>
      <ins
        ref={insRef}
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
