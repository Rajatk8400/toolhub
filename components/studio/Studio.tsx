"use client";
import { useEffect, useRef, useState } from "react";
import { blank, initial, readPhoto, render, type Project, type Page } from "./render";
import { analytics } from "@/lib/analytics/track";
import styles from "./studio.module.css";

function download(file: Blob, name: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(file);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
function png(canvas: HTMLCanvasElement) {
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Image export failed."))), "image/png"),
  );
}
const message = (e: unknown) => (e instanceof Error ? e.message : "Unable to complete that action.");
const clamp = (x: number) => Math.min(0.8, Math.max(-0.8, x));
export default function Studio({ social = false }: { social?: boolean }) {
  const [doc, setDoc] = useState(() => initial(social)),
    [idx, index] = useState(0);
  const [busy, status] = useState(""),
    [error, alert] = useState(""),
    [problem, warn] = useState("");
  const [undo, remember] = useState<{ doc: Project; idx: number }[]>([]);
  const preview = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);
  const p = doc.pages[idx],
    count = doc.pages.length,
    name = social ? "carousel" : "catalogue";
  const key = "toolarena-studio-" + name;
  useEffect(() => {
    let cancelled = false;
    render(doc, idx, social)
      .then((image) => {
        if (cancelled || !preview.current) return;
        const canvas = preview.current;
        canvas.width = image.width;
        canvas.height = image.height;
        canvas.getContext("2d")!.drawImage(image, 0, 0);
        warn("");
      })
      .catch((e) => {
        if (!cancelled) warn(message(e));
      });
    return () => {
      cancelled = true;
    };
  }, [doc, idx, social]);
  function snapshot() {
    remember((u) => [...u.slice(-19), { doc, idx }]);
  }
  function change(values: Partial<Project>, save = true) {
    if (save) snapshot();
    setDoc({ ...doc, ...values });
    alert("");
  }
  function edit(values: Partial<Page>, save = true) {
    change({ pages: doc.pages.map((item, i) => (i === idx ? { ...item, ...values } : item)) }, save);
  }
  function add(duplicate: boolean) {
    const pages = doc.pages.slice();
    pages.splice(idx + 1, 0, duplicate ? { ...p } : { ...blank, layout: p.layout });
    change({ pages });
    index(idx + 1);
  }
  function move(to: number) {
    const pages = doc.pages.slice();
    pages.splice(idx, 1);
    pages.splice(to, 0, p);
    change({ pages });
    index(to);
  }
  async function upload(input: HTMLInputElement, logo = false) {
    const list = Array.from(input.files || []);
    input.value = "";
    if (!list.length) return;
    if (!logo && list.length + count - 1 > 24) {
      alert("Use up to 24 pages per project.");
      return;
    }
    status("Processing images…");
    try {
      if (logo) {
        change({ logo: await readPhoto(list[0], true) });
        return;
      }
      const items: Page[] = [];
      for (const file of list)
        items.push({
          ...(!items.length ? p : blank),
          layout: p.layout,
          photo: await readPhoto(file),
          x: 0,
          y: 0,
          zoom: 1,
        });
      const pages = doc.pages.slice();
      pages.splice(idx, 1, ...items);
      change({ pages });
    } catch (e) {
      alert(message(e));
    } finally {
      status("");
    }
  }
  async function output(kind: "pdf" | "zip" | "png") {
    status("Preparing download…");
    alert("");
    try {
      if (kind === "png") {
        download(await png(await render(doc, idx, social)), name + "-" + (idx + 1) + ".png");
      } else if (kind === "pdf") {
        const { jsPDF } = await import("jspdf");
        const format: [number, number] = [595.28, (595.28 * doc.height) / 1080];
        const pdf = new jsPDF({ unit: "pt", format });
        for (let i = 0; i < count; i++) {
          status("Rendering " + (i + 1) + " / " + count);
          const image = await render(doc, i, social);
          if (i) pdf.addPage(format);
          pdf.addImage(image.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, ...format);
        }
        pdf.save(name + ".pdf");
      } else {
        const { zipSync } = await import("fflate");
        const files: Record<string, Uint8Array> = {};
        for (let i = 0; i < count; i++) {
          status("Rendering " + (i + 1) + " / " + count);
          const file = await png(await render(doc, i, social));
          files[String(i + 1).padStart(2, "0") + ".png"] = new Uint8Array(await file.arrayBuffer());
        }
        download(
          new Blob([new Uint8Array(zipSync(files, { level: 0 }))], { type: "application/zip" }),
          name + ".zip",
        );
      }
      analytics.downloadClicked(social ? "carousel-maker" : "catalogue-maker", kind);
    } catch (e) {
      alert(message(e));
    } finally {
      status("");
    }
  }
  function draft(save: boolean) {
    try {
      if (save) {
        localStorage.setItem(key, JSON.stringify(doc));
        alert("Draft saved in this browser. Saving again replaces this draft.");
      } else {
        const raw = localStorage.getItem(key);
        if (!raw) {
          alert("No saved draft in this browser.");
          return;
        }
        const data = JSON.parse(raw) as Project;
        if (
          !Array.isArray(data.pages) ||
          !data.pages.length ||
          data.pages.length > 24 ||
          ![1350, 1080, 1527].includes(data.height) ||
          [data.logo, ...data.pages.map((v) => v.photo)].some(
            (src) => src && !/^data:image\/(png|webp|jpeg);base64,/.test(src),
          )
        )
          throw Error();
        change(data);
        index(0);
      }
    } catch {
      alert("Draft unavailable. Browser storage may be full. Download your work before leaving.");
    }
  }
  return (
    <div className={styles.studio}>
      <div className={styles.bar}>
        <strong>{social ? "Carousel" : "Catalogue"} studio</strong>
        <button
          disabled={!undo.length || !!busy}
          onClick={() => {
            const last = undo.at(-1)!;
            setDoc(last.doc);
            index(last.idx);
            remember(undo.slice(0, -1));
            alert("");
          }}
        >
          ↶ Undo
        </button>
        <button disabled={!!busy} onClick={() => draft(true)}>
          Save draft
        </button>
        <button disabled={!!busy} onClick={() => draft(false)}>
          Load draft
        </button>
      </div>
      <div className={styles.grid}>
        <fieldset disabled={!!busy} className={styles.form}>
          <div className={styles.row}>
            <label>
              Brand
              <input value={doc.brand} maxLength={40} onChange={(e) => change({ brand: e.target.value })} />
            </label>
            <label>
              Accent
              <input type="color" value={doc.accent} onChange={(e) => change({ accent: e.target.value })} />
            </label>
          </div>
          <label>
            Contact or handle
            <input
              value={doc.contact}
              maxLength={75}
              onChange={(e) => change({ contact: e.target.value })}
            />
          </label>
          <div className={styles.row}>
            <label>
              Page format
              <select value={doc.height} onChange={(e) => change({ height: Number(e.target.value) })}>
                <option value={1527}>A4 portrait</option>
                <option value={1350}>4:5 portrait</option>
                <option value={1080}>1:1 square</option>
              </select>
            </label>
            <label>
              Typeface
              <select
                value={doc.font}
                onChange={(e) => change({ font: e.target.value as Project["font"] })}
              >
                {["Serif", "Modern", "Mono"].map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>
            </label>
          </div>
          <div className={styles.row}>
            <label className={styles.upload}>
              + Logo
              <input
                aria-label="Upload logo"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) => upload(e.target, true)}
              />
            </label>
            {doc.logo && <button onClick={() => change({ logo: "" })}>Remove logo</button>}
          </div>
          <hr />
          <strong>Page {idx + 1} · Layout</strong>
          <div className={styles.row}>
            {(["Classic", "Split", "Poster", "Text"] as const).map((l) => (
              <button key={l} aria-pressed={l === p.layout} onClick={() => edit({ layout: l })}>
                {l}
              </button>
            ))}
          </div>
          <div className={styles.row}>
            <label className={styles.upload}>
              + Add photos
              <input
                aria-label="Upload photos"
                type="file"
                multiple
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) => upload(e.target)}
              />
            </label>
            {p.photo && (
              <button onClick={() => edit({ photo: "", zoom: 1, x: 0, y: 0 })}>Reset photo</button>
            )}
          </div>
          {p.layout === "Text" && <small>Text layout hides the photo. Switch layouts to show it.</small>}
          <small>
            First photo replaces the current image. Extra photos create pages. Use your own images before
            publishing.
          </small>
          <div className={styles.row}>
            <label>
              Image zoom
              <input
                type="range"
                min=".5"
                max="3"
                step=".05"
                value={p.zoom}
                onChange={(e) => edit({ zoom: +e.target.value })}
              />
            </label>
            <label>
              Title size
              <input
                type="range"
                min=".7"
                max="1.5"
                step=".05"
                value={p.scale}
                onChange={(e) => edit({ scale: +e.target.value })}
              />
            </label>
          </div>
          <label>
            {social ? "Section" : "Category / SKU"}
            <input value={p.label} maxLength={50} onChange={(e) => edit({ label: e.target.value })} />
          </label>
          <label>
            {social ? "Headline" : "Product name"}
            <input value={p.heading} maxLength={95} onChange={(e) => edit({ heading: e.target.value })} />
          </label>
          <label>
            Description
            <textarea
              rows={3}
              value={p.description}
              maxLength={390}
              onChange={(e) => edit({ description: e.target.value })}
            />
          </label>
          <label>
            {social ? "Call to action" : "Price / Minimum order"}
            <input value={p.price} maxLength={55} onChange={(e) => edit({ price: e.target.value })} />
          </label>
          <button
            className="md:hidden"
            onClick={() => preview.current?.scrollIntoView({ block: "center" })}
          >
            See preview ↑
          </button>
        </fieldset>
        <div className={styles.board}>
          <div className={styles.sticky}>
            <div className={styles.pages}>
              {doc.pages.map((item, i) => (
                <button
                  disabled={!!busy}
                  aria-pressed={i === idx}
                  key={i}
                  title={item.heading}
                  onClick={() => {
                    index(i);
                    alert("");
                  }}
                >
                  {i + 1}
                </button>
              ))}
              <button disabled={count >= 24 || !!busy} onClick={() => add(false)}>
                + Page
              </button>
            </div>
            <canvas
              ref={preview}
              width="1080"
              height={doc.height}
              aria-label="Page preview. Drag or use arrow keys to reposition image"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key.startsWith("Arrow") && !busy) {
                  e.preventDefault();
                  edit({
                    x: clamp(p.x + (e.key === "ArrowRight" ? 0.03 : e.key === "ArrowLeft" ? -0.03 : 0)),
                    y: clamp(p.y + (e.key === "ArrowDown" ? 0.03 : e.key === "ArrowUp" ? -0.03 : 0)),
                  });
                }
              }}
              onPointerDown={(e) => {
                if (busy) return;
                e.currentTarget.setPointerCapture(e.pointerId);
                snapshot();
                drag.current = { x: e.clientX, y: e.clientY, px: p.x, py: p.y };
              }}
              onPointerMove={(e) => {
                const d = drag.current;
                if (!d || busy) return;
                const width = e.currentTarget.clientWidth;
                edit(
                  {
                    x: clamp(d.px + ((e.clientX - d.x) / width) * (p.layout === "Split" ? 2.4 : 1.125)),
                    y: clamp(d.py + ((e.clientY - d.y) / width) * (p.layout === "Split" ? 1 : 2)),
                  },
                  false,
                );
              }}
              onLostPointerCapture={() => (drag.current = null)}
            />
            <small>Drag to position the image · 1080 × {doc.height} px</small>
            <div className={styles.pages}>
              <button disabled={!idx || !!busy} onClick={() => move(idx - 1)}>
                ← Move
              </button>
              <button disabled={idx === count - 1 || !!busy} onClick={() => move(idx + 1)}>
                Move →
              </button>
              <button disabled={count >= 24 || !!busy} onClick={() => add(true)}>
                Duplicate
              </button>
              <button
                disabled={count === 1 || !!busy}
                onClick={() => {
                  change({ pages: doc.pages.filter((_, i) => i !== idx) });
                  index(Math.min(idx, count - 2));
                }}
              >
                Delete
              </button>
            </div>
            <div className={styles.pages}>
              <button
                disabled={!!busy || !!problem}
                className={styles.primary}
                onClick={() => output("pdf")}
              >
                Download PDF
              </button>
              <button disabled={!!busy || !!problem} onClick={() => output("zip")}>
                All PNGs · ZIP
              </button>
              <button disabled={!!busy || !!problem} onClick={() => output("png")}>
                Page PNG
              </button>
            </div>
            <div role="status">{busy || problem || error}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
