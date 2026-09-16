"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

const REGION_ID = "e-bucard-qr-region";

export default function Scanner({
  onDecoded,
  paused,
}: {
  onDecoded: (text: string) => void;
  paused: boolean;
}) {
  const onDecodedRef = useRef(onDecoded);
  useLayoutEffect(() => {
    onDecodedRef.current = onDecoded;
  }, [onDecoded]);
  const containerRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<string | null>(null);

  useEffect(() => {
    if (paused) return;

    let cancelled = false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let scanner: any;

    import("html5-qrcode").then(({ Html5Qrcode }) => {
      if (cancelled || !containerRef.current) return;

      scanner = new Html5Qrcode(REGION_ID);

      scanner
        .start(
          { facingMode: "environment" },
          { fps: 10, qrbox: { width: 240, height: 240 } },
          (decodedText: string) => {
            onDecodedRef.current(decodedText);
          },
          () => {
            // Per-frame "no QR found" noise; intentionally ignored.
          }
        )
        .catch((err: unknown) => {
          errorRef.current =
            err instanceof Error ? err.message : "Could not access camera.";
        });
    });

    return () => {
      cancelled = true;
      if (scanner) {
        scanner
          .stop()
          .then(() => scanner.clear())
          .catch(() => {});
      }
    };
  }, [paused]);

  if (paused) {
    return (
      <div className="aspect-square w-full max-w-sm rounded-lg border border-border bg-card flex items-center justify-center text-sm text-muted">
        Camera paused
      </div>
    );
  }

  return (
    <div
      id={REGION_ID}
      ref={containerRef}
      className="w-full max-w-sm overflow-hidden rounded-lg border border-border bg-card [&_video]:rounded-lg"
    />
  );
}
