"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { initials } from "@/lib/utils";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { ConnectionWithProfile } from "@/types/database";

export default function ConnectionsList({
  connections,
}: {
  connections: ConnectionWithProfile[];
}) {
  const { dict } = useI18n();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return connections;
    return connections.filter((c) => {
      const haystack = [
        c.contact?.full_name,
        c.contact?.company,
        c.contact?.title,
        c.met_at,
        c.note,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [connections, query]);

  if (connections.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card p-8 text-center text-sm text-muted">
        {dict.connections.empty}{" "}
        <Link href="/scan" className="text-brand hover:underline">
          {dict.connections.emptyCta}
        </Link>{" "}
        {dict.connections.emptyCtaSuffix}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <input
        type="search"
        placeholder={dict.connections.searchPlaceholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full rounded-md border border-border bg-card px-3 py-2 outline-none focus:border-brand"
      />

      {filtered.length === 0 ? (
        <p className="text-sm text-muted text-center py-8">
          {dict.connections.noMatchPrefix} &quot;{query}&quot;.
        </p>
      ) : (
        <ul className="divide-y divide-border rounded-lg border border-border bg-card overflow-hidden">
          {filtered.map((connection) => (
            <li key={connection.id} className="flex items-center gap-3 p-4">
              {connection.contact?.avatar_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={connection.contact.avatar_url}
                  alt=""
                  className="h-10 w-10 shrink-0 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-brand-foreground">
                  {initials(connection.contact?.full_name)}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="font-medium truncate">
                  {connection.contact?.full_name || dict.connections.unnamed}
                </p>
                <p className="text-sm text-muted truncate">
                  {[connection.contact?.title, connection.contact?.company]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                {(connection.met_at || connection.note) && (
                  <p className="mt-0.5 text-xs text-muted truncate">
                    {[connection.met_at, connection.note]
                      .filter(Boolean)
                      .join(" — ")}
                  </p>
                )}
              </div>
              {connection.contact?.qr_slug && (
                <Link
                  href={`/c/${connection.contact.qr_slug}`}
                  className="shrink-0 text-sm text-brand hover:underline"
                >
                  {dict.connections.view}
                </Link>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
