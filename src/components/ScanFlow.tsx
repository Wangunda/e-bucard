"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { extractSlug } from "@/lib/utils";
import Scanner from "@/components/Scanner";
import CardPreview from "@/components/CardPreview";
import type { Profile } from "@/types/database";

type FlowState =
  | "scanning"
  | "loading"
  | "not-found"
  | "own-card"
  | "already-saved"
  | "ready-to-save"
  | "saved"
  | "error";

export default function ScanFlow({ userId }: { userId: string }) {
  const [state, setState] = useState<FlowState>("scanning");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [note, setNote] = useState("");
  const [metAt, setMetAt] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const busy = useRef(false);

  const supabase = createClient();

  const handleDecoded = useCallback(
    async (text: string) => {
      if (busy.current) return;
      busy.current = true;
      setState("loading");

      const slug = extractSlug(text);
      const { data: found } = await supabase
        .from("profiles")
        .select("*")
        .eq("qr_slug", slug)
        .single<Profile>();

      if (!found) {
        setState("not-found");
        busy.current = false;
        return;
      }

      if (found.id === userId) {
        setProfile(found);
        setState("own-card");
        busy.current = false;
        return;
      }

      const { data: existing } = await supabase
        .from("connections")
        .select("id")
        .eq("owner_id", userId)
        .eq("contact_id", found.id)
        .maybeSingle();

      setProfile(found);
      setState(existing ? "already-saved" : "ready-to-save");
      busy.current = false;
    },
    [supabase, userId]
  );

  async function handleSave() {
    if (!profile) return;
    setState("loading");

    const { error } = await supabase.from("connections").insert({
      owner_id: userId,
      contact_id: profile.id,
      note: note || null,
      met_at: metAt || null,
    });

    if (error) {
      if (error.code === "23505") {
        setState("already-saved");
      } else {
        setErrorMessage(error.message);
        setState("error");
      }
      return;
    }

    setState("saved");
  }

  function reset() {
    setProfile(null);
    setNote("");
    setMetAt("");
    setErrorMessage("");
    setState("scanning");
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <Scanner onDecoded={handleDecoded} paused={state !== "scanning"} />

      {state === "scanning" && (
        <p className="text-sm text-muted text-center max-w-sm">
          Point your camera at someone&apos;s e-bucard QR code to save their
          card.
        </p>
      )}

      {state === "loading" && (
        <p className="text-sm text-muted">Looking up card…</p>
      )}

      {state === "not-found" && (
        <StatusCard
          tone="error"
          title="Invalid or expired code"
          body="That doesn't look like an e-bucard QR code."
          action={<RetryButton onClick={reset} />}
        />
      )}

      {state === "error" && (
        <StatusCard
          tone="error"
          title="Couldn't save that card"
          body={errorMessage}
          action={<RetryButton onClick={reset} />}
        />
      )}

      {state === "own-card" && profile && (
        <StatusCard
          tone="neutral"
          title="That's your own card"
          body="Ask the other person to scan yours, or scan someone else's code."
          action={<RetryButton onClick={reset} />}
        />
      )}

      {state === "already-saved" && profile && (
        <div className="w-full max-w-sm space-y-4">
          <CardPreview profile={profile} />
          <StatusCard
            tone="neutral"
            title="Already saved"
            body="This card is already in your connections."
            action={
              <div className="flex gap-2">
                <Link
                  href="/connections"
                  className="rounded-md bg-brand px-3 py-1.5 text-sm font-medium text-brand-foreground hover:opacity-90"
                >
                  View connections
                </Link>
                <RetryButton onClick={reset} label="Scan another" />
              </div>
            }
          />
        </div>
      )}

      {state === "ready-to-save" && profile && (
        <div className="w-full max-w-sm space-y-4">
          <CardPreview profile={profile} />
          <div className="rounded-lg border border-border bg-card p-4 space-y-3">
            <div>
              <label htmlFor="met_at" className="block text-sm font-medium mb-1">
                Where did you meet? (optional)
              </label>
              <input
                id="met_at"
                value={metAt}
                onChange={(e) => setMetAt(e.target.value)}
                placeholder="World Health Expo 2026"
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
              />
            </div>
            <div>
              <label htmlFor="note" className="block text-sm font-medium mb-1">
                Note (optional)
              </label>
              <input
                id="note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Follow up about partnership"
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
              />
            </div>
            <div className="flex gap-2 pt-1">
              <button
                onClick={handleSave}
                className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-brand-foreground hover:opacity-90"
              >
                Save contact
              </button>
              <RetryButton onClick={reset} label="Cancel" />
            </div>
          </div>
        </div>
      )}

      {state === "saved" && profile && (
        <div className="w-full max-w-sm space-y-4">
          <CardPreview profile={profile} />
          <StatusCard
            tone="success"
            title="Card saved"
            body="Visible forever in your collected cards."
            action={
              <div className="flex gap-2">
                <Link
                  href="/connections"
                  className="rounded-md bg-brand px-3 py-1.5 text-sm font-medium text-brand-foreground hover:opacity-90"
                >
                  View connections
                </Link>
                <RetryButton onClick={reset} label="Scan another" />
              </div>
            }
          />
        </div>
      )}
    </div>
  );
}

function StatusCard({
  tone,
  title,
  body,
  action,
}: {
  tone: "error" | "neutral" | "success";
  title: string;
  body: string;
  action: React.ReactNode;
}) {
  const toneClass =
    tone === "error"
      ? "border-red-200 bg-red-50 text-red-900"
      : tone === "success"
      ? "border-green-200 bg-green-50 text-green-900"
      : "border-border bg-card";

  return (
    <div className={`w-full max-w-sm rounded-lg border p-4 text-center ${toneClass}`}>
      <p className="font-medium">{title}</p>
      <p className="mt-1 text-sm opacity-80">{body}</p>
      <div className="mt-3 flex justify-center">{action}</div>
    </div>
  );
}

function RetryButton({
  onClick,
  label = "Scan again",
}: {
  onClick: () => void;
  label?: string;
}) {
  return (
    <button
      onClick={onClick}
      className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-background transition-colors"
    >
      {label}
    </button>
  );
}
