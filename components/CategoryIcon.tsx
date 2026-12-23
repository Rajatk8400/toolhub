const paths: Record<string, string> = {
  calculators: "M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2M8 6h8M8 11h.1M12 11h.1M16 11h.1M8 15h.1M12 15h.1M16 15v3M8 18h.1M12 18h.1",
  students: "M2 9l10-5 10 5-10 5L2 9Zm4 3v5q6 5 12 0v-5m4-3v8",
  developer: "m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
  text: "M4 7V4h16v3M12 4v16M8 20h8",
  converters: "M3 7h18l-4-4M21 17H3l4 4",
  image: "M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l5-5 4 4 4-5 5 6M9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0",
  pdf: "M14 2H5v20h14V7l-5-5v6h5M9 12h6m-6 4h4",
  seo: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6M7 12l3-4 2 2 2-2",
  ai: "m10 3 2.5 7L19 13l-6.5 2.5L10 22l-2.5-6.5L1 13l6.5-3L10 3Zm9-1v6m-3-3h6",
};

export default function CategoryIcon({ category, size = 24 }: { category: string; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[category] ?? paths.developer} />
    </svg>
  );
}
