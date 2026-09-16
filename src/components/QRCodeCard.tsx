"use client";

import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { cardUrl } from "@/lib/utils";

export default function QRCodeCard({ slug }: { slug: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copied, setCopied] = useState(false);
  const url = cardUrl(slug);

  useEffect(() => {
    if (!canvasRef.current) return;
    QRCode.toCanvas(canvasRef.current, url, {
      width: 220,
      margin: 1,
      color: { dark: "#14172b", light: "#ffffff" },
    }).catch(() => {});
  }, [url]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API unavailable; user can still select the text manually.
    }
  }

  return (
    <div className="rounded-lg border border-border bg-card p-6 flex flex-col items-center gap-4">
      <canvas ref={canvasRef} className="rounded-md" />
      <p className="text-xs text-muted break-all text-center">{url}</p>
      <button
        onClick={handleCopy}
        className="text-sm rounded-md border border-border px-3 py-1.5 hover:bg-background transition-colors"
      >
        {copied ? "Copied!" : "Copy link"}
      </button>
    </div>
  );
}
