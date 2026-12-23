export type Page = {
  heading: string;
  description: string;
  label: string;
  price: string;
  photo: string;
  x: number;
  y: number;
  zoom: number;
  scale: number;
  layout: "Classic" | "Split" | "Poster" | "Text";
};
export type Project = {
  brand: string;
  contact: string;
  accent: string;
  logo: string;
  font: "Serif" | "Modern" | "Mono";
  pages: Page[];
  height: number;
};
export const blank: Page = {
  heading: "",
  description: "",
  label: "",
  price: "",
  photo: "",
  x: 0,
  y: 0,
  zoom: 1,
  scale: 1,
  layout: "Classic",
};
export function initial(social: boolean): Project {
  const content = social
    ? [
        [
          "A better product photo",
          "Three small changes you can make with a phone and a window.",
          "FIELD NOTES   /   01",
          "Swipe to start",
        ],
        [
          "Find soft light",
          "Move next to a window. Hang a thin white curtain to soften harsh afternoon shadows.",
          "01   /   LIGHT",
          "",
        ],
        [
          "Clear the edges",
          "Remove the props, then bring back one object that shows the scale of your product.",
          "02   /   STYLING",
          "",
        ],
        [
          "Keep a little space",
          "Leave room for a headline and crop a copy for each channel. Keep the full image for your catalogue.",
          "03   /   FRAMING",
          "Save this guide",
        ],
      ]
    : [
        [
          "The day tote",
          "Heavy cotton canvas with a boxed base, reinforced handles and an inside pocket. Natural finish, 38 × 42 cm.",
          "CANVAS    /    CT–01",
          "₹ 1,250",
        ],
        [
          "The market bag",
          "A compact carryall in clay cotton. Short handles and a wide opening for easy packing. 32 × 30 cm.",
          "CANVAS    /    CT–02",
          "₹ 980",
        ],
      ];
  return {
    logo: "",
    brand: social ? "STUDIO NOTES" : "FORM & FIELD",
    contact: social ? "@yourstudio" : "Orders   /   hello@example.com",
    accent: social ? "#3c42cb" : "#85452c",
    font: social ? "Modern" : "Serif",
    height: social ? 1350 : 1527,
    pages: content.map(([heading, description, label, price], i) => ({
      ...blank,
      heading,
      description,
      label,
      price,
      layout: social ? (i % 2 ? "Split" : "Poster") : "Classic",
    })),
  };
}
export function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Image could not be opened. Use a JPG, PNG or WebP."));
    image.src = src;
  });
}
export async function readPhoto(file: File, logo = false) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 20000000)
    throw new Error("Choose a JPG, PNG or WebP under 20 MB.");
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImage(url);
    const scale = Math.min(1, (logo ? 500 : 2048) / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(img.width * scale));
    c.height = Math.max(1, Math.round(img.height * scale));
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL(logo ? "image/png" : "image/webp", 0.92);
  } finally {
    URL.revokeObjectURL(url);
  }
}
export function ink(hex: string) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? "#101521" : "#ffffff";
}
type C = CanvasRenderingContext2D;
function sample(c: C, accent: string, i: number, social: boolean, brand: string) {
  const grad = c.createLinearGradient(0, 0, 640, 680);
  grad.addColorStop(0, social ? "#d6fc82" : "#f0dfca");
  grad.addColorStop(1, social ? "#9cd0ff" : "#c6a485");
  c.fillStyle = grad;
  c.fillRect(-5000, -5000, 10000, 10000);
  c.fillStyle = "#ffffff38";
  c.beginPath();
  c.arc(560, 70, 360, 0, Math.PI * 2);
  c.fill();
  c.translate(350, 350);
  if (social) {
    for (let j = 0; j < 14; j++) {
      c.rotate(0.14 + (i % 4) * 0.047);
      c.strokeStyle = j % 2 ? accent : "#151733";
      c.lineWidth = 14;
      c.beginPath();
      c.roundRect(-210, -145 + 5 * j, 420, 290 - 10 * j, 35 + (i % 3) * 24);
      c.stroke();
    }
    return;
  }
  c.rotate(i % 2 ? 0.12 : -0.1);
  c.shadowColor = "#4a301856";
  c.shadowBlur = 35;
  c.shadowOffsetY = 28;
  c.strokeStyle = i % 2 ? accent : "#fff5e1";
  c.lineWidth = 28;
  c.beginPath();
  c.moveTo(-95, -72);
  c.bezierCurveTo(-95, -355, 95, -355, 95, -72);
  c.stroke();
  const fabric = c.createLinearGradient(-200, 0, 190, 50);
  fabric.addColorStop(0, i % 2 ? accent : "#d6bea0");
  fabric.addColorStop(0.35, i % 2 ? "#be7653" : "#fff9ed");
  fabric.addColorStop(1, i % 2 ? accent : "#edd9be");
  c.fillStyle = fabric;
  c.beginPath();
  c.roundRect(-185, -96, 370, 355, [6, 6, 32, 32]);
  c.fill();
  c.shadowColor = "transparent";
  c.strokeStyle = "#35251b44";
  c.lineWidth = 1.6;
  c.setLineDash([5, 5]);
  c.strokeRect(-174, -81, 348, 324);
  c.setLineDash([]);
  c.fillStyle = i % 2 ? "white" : accent;
  c.font = "bold 46px Georgia,serif";
  c.textAlign = "center";
  c.fillText(brand === "FORM & FIELD" ? "F & F" : brand.slice(0, 12), 0, 93, 290);
}
function lines(c: C, text: string, width: number) {
  const rows: string[] = [];
  for (const line of text.split("\n")) {
    let row = "";
    for (const word of line.split(/\s+/)) {
      if (c.measureText(row + " " + word).width > width && row) {
        rows.push(row);
        row = "";
      }
      if (row) row += " ";
      for (const ch of word) {
        if (c.measureText(row + ch).width > width && row) {
          rows.push(row);
          row = "";
        }
        row += ch;
      }
    }
    rows.push(row);
  }
  return rows;
}
export async function render(project: Project, index: number, social: boolean) {
  const p = project.pages[index],
    h = project.height;
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = h;
  const c = canvas.getContext("2d")!;
  const [photo, logo] = await Promise.all([
    p.photo ? loadImage(p.photo) : null,
    project.logo ? loadImage(project.logo) : null,
  ]);
  const plain = p.layout === "Text",
    poster = p.layout === "Poster",
    split = p.layout === "Split";
  const bg = poster || plain ? project.accent : "#faf8f3",
    fg = poster || plain ? ink(bg) : "#181a20";
  const highlight = poster || plain ? fg : ink(project.accent) === "#ffffff" ? project.accent : "#242633";
  c.fillStyle = bg;
  c.fillRect(0, 0, 1080, h);
  c.fillStyle = fg;
  c.font = "bold 32px Arial,sans-serif";
  if (logo) {
    const f = Math.min(105 / logo.width, 70 / logo.height);
    c.drawImage(logo, 60, 68 - (logo.height * f) / 2, logo.width * f, logo.height * f);
  }
  c.fillText(project.brand, logo ? 182 : 60, 80, 670);
  c.textAlign = "right";
  c.font = "26px monospace";
  c.fillText(
    String(index + 1).padStart(2, "0") + "   /   " + String(project.pages.length).padStart(2, "0"),
    1020,
    79,
  );
  c.textAlign = "left";
  c.fillStyle = fg;
  c.globalAlpha = 0.28;
  c.fillRect(60, 118, 960, 2);
  c.fillRect(60, h - 115, 960, 2);
  c.globalAlpha = 1;
  let imageBottom = 0;
  let imageTop = 0;
  if (!plain) {
    const x = split ? 575 : 60,
      y = poster ? h * 0.61 : 152,
      w = split ? 445 : 960,
      ph = split ? h - 302 : poster ? h * 0.39 - 148 : h * 0.55 - 152;
    c.save();
    c.beginPath();
    c.roundRect(x, y, w, ph, poster ? Math.min(ph / 2, 130) : 10);
    c.clip();
    c.fillStyle = "#eee8de";
    c.fillRect(x, y, w, ph);
    const iw = photo?.width || 700,
      ih = photo?.height || 700;
    const ratio = (photo ? Math.max(w / iw, ph / ih) : Math.min(w / iw, ph / ih)) * p.zoom;
    if (!photo) {
      c.fillStyle = social ? "#c3e8b2" : "#e6d3ba";
      c.fillRect(x, y, w, ph);
    }
    c.translate(x + w / 2 - (iw * ratio) / 2 + p.x * w, y + ph / 2 - (ih * ratio) / 2 + p.y * ph);
    c.scale(ratio, ratio);
    if (photo) c.drawImage(photo, 0, 0);
    else sample(c, project.accent, index, social, project.brand);
    c.restore();
    imageBottom = y + ph;
    imageTop = y;
  }
  const left = 60,
    width = split ? 467 : 960;
  const start = plain ? h * 0.22 : poster ? 164 : split ? h * 0.24 : imageBottom + 40,
    end = poster ? imageTop - 24 : h - 145;
  const family =
    project.font === "Serif" ? "Georgia,serif" : project.font === "Mono" ? "monospace" : "Arial,sans-serif";
  let size = Math.round((plain ? 120 : split ? 67 : poster ? 93 : 78) * p.scale),
    body = split ? 32 : 35;
  let heading: string[] = [],
    copy: string[] = [];
  const available = end - start - (p.label ? 56 : 0) - (p.price ? 74 : 0);
  for (;;) {
    c.font = "bold " + size + "px " + family;
    heading = lines(c, p.heading, width);
    c.font = body + "px Arial,sans-serif";
    copy = lines(c, p.description, width);
    if (heading.length * size * 1.09 + copy.length * body * 1.32 + 20 <= available) break;
    if (size <= 31 && body <= 22)
      throw new Error(
        "Page " + (index + 1) + " has too much text. Shorten the copy or choose a taller format.",
      );
    size = Math.max(31, size - 3);
    body = Math.max(22, body - 1);
  }
  let top = start;
  c.textBaseline = "top";
  if (p.label) {
    c.fillStyle = highlight;
    c.font = "bold 26px monospace";
    c.fillText(p.label, left, top, width);
    top += 56;
  }
  c.fillStyle = fg;
  c.font = "bold " + size + "px " + family;
  for (const row of heading) {
    c.fillText(row, left, top, width);
    top += size * 1.09;
  }
  top += 18;
  c.font = body + "px Arial,sans-serif";
  for (const row of copy) {
    c.fillText(row, left, top, width);
    top += body * 1.32;
  }
  if (p.price) {
    c.fillStyle = highlight;
    c.font = "bold 39px Arial,sans-serif";
    c.fillText(p.price, left, top + 14, width);
  }
  c.fillStyle = fg;
  c.font = "28px Arial,sans-serif";
  c.fillText(project.contact, 60, h - 74, 835);
  c.fillRect(933, h - 61, 84, 6);
  return canvas;
}
