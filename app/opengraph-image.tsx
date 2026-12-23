import { ImageResponse } from "next/og";

export const alt = "ToolArena — Free online tools and calculators";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", padding: 80,
      background: "linear-gradient(120deg,#101c45,#304fe0)", color: "white" }}>
      <div style={{ fontSize: 46, color: "#9deaff" }}>ToolArena</div>
      <div style={{ fontSize: 94, fontWeight: 700, marginTop: 65, letterSpacing: -4 }}>Free online tools</div>
      <div style={{ fontSize: 94, fontWeight: 700, letterSpacing: -4 }}>&amp; calculators</div>
      <div style={{ fontSize: 34, marginTop: 55, color: "#c9e5ff" }}>PDFs · Images · Finance · Text · Code · SEO</div>
    </div>, size
  );
}
