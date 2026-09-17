"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/I18nProvider";

const STORAGE_KEY = "e-bucard-cookie-consent";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

function getSnapshot() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return "unavailable";
  }
}

function getServerSnapshot() {
  return "unavailable";
}

export default function CookieConsent() {
  const { dict } = useI18n();
  // "unavailable" on the server and the first client render (so nothing
  // flashes before hydration); the real stored choice once mounted.
  const consent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function choose(value: "accepted" | "declined") {
    try {
      localStorage.setItem(STORAGE_KEY, value);
      window.dispatchEvent(new Event("storage"));
    } catch {
      // Nothing to persist to; the banner still needs to hide for this visit.
    }
  }

  if (consent !== null) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card px-4 py-4 shadow-lg">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <p className="text-sm text-muted text-center sm:text-left">
          {dict.cookie.messagePrefix}{" "}
          <Link href="/privacy" className="text-brand hover:underline">
            {dict.footer.privacy}
          </Link>{" "}
          {dict.cookie.messageSuffix}
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            onClick={() => choose("declined")}
            className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-background transition-colors"
          >
            {dict.cookie.decline}
          </button>
          <button
            onClick={() => choose("accepted")}
            className="rounded-md bg-brand px-3 py-1.5 text-sm font-medium text-brand-foreground hover:opacity-90 transition-opacity"
          >
            {dict.cookie.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
