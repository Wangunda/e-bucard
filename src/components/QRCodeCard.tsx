"use client";

import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { useOrigin } from "@/lib/useOrigin";
import { useI18n } from "@/lib/i18n/I18nProvider";

export default function QRCodeCard({ slug }: { slug: string }) {
  const { dict } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copied, setCopied] = useState(false);
  // "" on the server and the first client render, then the real origin once
  // mounted in the browser — avoids a hydration mismatch.
  const origin = useOrigin();
  const url = origin ? `${origin}/c/${slug}` : "";

  useEffect(() => {
    if (!canvasRef.current || !url) return;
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
      <p className="text-xs text-muted break-all text-center min-h-[1em]">{url}</p>
      <button
        onClick={handleCopy}
        disabled={!url}
        className="text-sm rounded-md border border-border px-3 py-1.5 hover:bg-background transition-colors disabled:opacity-50"
      >
        {copied ? dict.dashboard.copied : dict.dashboard.copyLink}
      </button>
    </div>
  );
}
