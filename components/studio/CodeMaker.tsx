"use client";
import { useState, useEffect, useRef } from "react";
import QRCode from "qrcode";
import { analytics } from "@/lib/analytics/track";
export function CodeMaker({ chat = false }: { chat?: boolean }) {
  const [input, setInput] = useState(""),
    [body, setBody] = useState(""),
    [ready, setReady] = useState<string | null>(null),
    [copied, copy] = useState(false);
  const ref = useRef<HTMLCanvasElement>(null);
  const number = input.replace(/[\s()+-]/g, "");
  const data = chat
    ? /^[1-9]\d{6,14}$/.test(number) && /^\+?[\d ()-]+$/.test(input.trim())
      ? "https://wa.me/" + number + (body.trim() ? "?text=" + encodeURIComponent(body.trim()) : "")
      : ""
    : input.trim();
  useEffect(() => {
    if (!data || !ref.current) return;
    let active = true;
    const canvas = ref.current;
    QRCode.toCanvas(canvas, data, {
      width: 1080,
      margin: 4,
      errorCorrectionLevel: "M",
      color: { dark: "#11182b", light: "#ffffff" },
    })
      .then(() => {
        if (active) setReady(data);
      })
      .catch(() => {
        if (active) setReady(null);
      });
    return () => {
      active = false;
    };
  }, [data]);
  const field = "mt-2 block w-full rounded-xl border border-slate-300 p-3 text-base font-normal";
  return (
    <div className="grid gap-6 md:grid-cols-[1fr_240px]">
      <div className="min-w-0 space-y-4">
        <label className="block font-semibold">
          {chat ? "WhatsApp number with country code" : "Website URL or text"}
          <input
            type="text"
            inputMode={chat ? "tel" : "text"}
            autoComplete="off"
            className={field}
            maxLength={chat ? 24 : 950}
            placeholder={chat ? "+91 98765 43210" : "https://example.com"}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              copy(false);
            }}
          />
        </label>
        {chat && (
          <label className="block font-semibold">
            Prefilled message
            <textarea
              className={field}
              value={body}
              rows={3}
              maxLength={180}
              placeholder="Please share your latest product catalogue."
              onChange={(e) => {
                setBody(e.target.value);
                copy(false);
              }}
            />
          </label>
        )}
        {chat && input && !data && (
          <p role="alert">Use 7 to 15 digits including country code, without an initial zero.</p>
        )}
        {chat && data && (
          <>
            <p className="break-all rounded-xl bg-blue-50 p-3 text-sm">{data}</p>
            <div className="flex flex-wrap gap-3">
              <button
                className="rounded-xl bg-blue-600 px-4 py-2 text-white"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(data);
                    copy(true);
                  } catch {
                    window.prompt("Copy this link", data);
                  }
                }}
              >
                {copied ? "Copied" : "Copy link"}
              </button>
              <a rel="noreferrer" target="_blank" className="p-2 text-blue-700 underline" href={data}>
                Test link ↗
              </a>
            </div>
          </>
        )}
        <p className="text-sm text-slate-600">
          {chat
            ? "Use a business number you can share publicly. The customer chooses whether to send the message."
            : "Include https:// for a web address. Test the QR code on another device before printing."}
        </p>
      </div>
      <div className="grid justify-items-center gap-2 rounded-xl bg-slate-100 p-4">
        <canvas
          ref={ref}
          width={1080}
          height={1080}
          className={data && ready === data ? "w-48" : "hidden"}
          aria-label="QR preview"
        />
        {(!data || ready !== data) && (
          <div className="grid size-44 place-items-center border-2 border-dashed border-slate-300 p-2 text-center text-sm">
            {data && ready === null
              ? "Shorten the text to fit this QR code."
              : "Your QR code will appear here"}
          </div>
        )}
        <button
          disabled={!data || data !== ready}
          className="rounded-xl bg-slate-900 px-4 py-2 text-sm text-white disabled:opacity-50"
          onClick={() => {
            if (!ref.current) return;
            const a = document.createElement("a");
            a.href = ref.current.toDataURL();
            a.download = "qr-code.png";
            a.click();
            analytics.downloadClicked(chat ? "whatsapp-link-generator" : "qr-code-generator", "png");
          }}
        >
          Download QR PNG
        </button>
      </div>
    </div>
  );
}
