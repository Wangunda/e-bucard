"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { useOrigin } from "@/lib/useOrigin";
import { useI18n } from "@/lib/i18n/I18nProvider";

export default function HeaderQRButton({ slug }: { slug: string }) {
  const { dict } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const origin = useOrigin();
  const url = origin ? `${origin}/c/${slug}` : "";

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!open || !canvasRef.current || !url) return;
    QRCode.toCanvas(canvasRef.current, url, {
      width: 180,
      margin: 1,
      color: { dark: "#14172b", light: "#ffffff" },
    }).catch(() => {});
  }, [open, url]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={dict.nav.showQr}
        aria-expanded={open}
        className="flex h-8 w-8 items-center justify-center rounded-md text-base text-muted hover:bg-background hover:text-foreground transition-colors"
      >
        <span aria-hidden>▦</span>
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-1 flex w-52 flex-col items-center gap-3 rounded-md border border-border bg-card p-4 shadow-lg">
          <canvas ref={canvasRef} className="rounded-md" />
          <Link
            href={`/c/${slug}`}
            onClick={() => setOpen(false)}
            className="text-sm text-brand hover:underline"
          >
            {dict.dashboard.viewPublicCard}
          </Link>
        </div>
      )}
    </div>
  );
}
