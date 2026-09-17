"use client";

import { initials } from "@/lib/utils";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { Profile } from "@/types/database";

type LinkKey = "phone" | "email" | "website" | "linkedin" | "twitter";

const LINK_ORDER: Array<{
  key: LinkKey;
  dictKey: "call" | "email" | "website" | "linkedin" | "twitter";
  href: (v: string) => string;
}> = [
  { key: "phone", dictKey: "call", href: (v) => `tel:${v.replace(/\s+/g, "")}` },
  { key: "email", dictKey: "email", href: (v) => `mailto:${v}` },
  { key: "website", dictKey: "website", href: (v) => v },
  { key: "linkedin", dictKey: "linkedin", href: (v) => v },
  { key: "twitter", dictKey: "twitter", href: (v) => v },
];

export default function CardPreview({ profile }: { profile: Profile }) {
  const { dict } = useI18n();
  const name = profile.full_name || dict.card.unnamed;

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex items-center gap-4">
        {profile.avatar_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={profile.avatar_url}
            alt=""
            className="h-14 w-14 shrink-0 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand text-lg font-bold text-brand-foreground">
            {initials(profile.full_name)}
          </div>
        )}
        <div>
          <h2 className="text-lg font-semibold leading-tight">{name}</h2>
          {(profile.title || profile.company) && (
            <p className="text-sm text-muted">
              {[profile.title, profile.company].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
      </div>

      <ul className="mt-5 space-y-2 text-sm">
        {LINK_ORDER.filter((link) => profile[link.key]).map((link) => {
          const value = profile[link.key] as string;
          return (
            <li key={link.key}>
              <a
                href={link.href(value)}
                target={link.key === "phone" || link.key === "email" ? undefined : "_blank"}
                rel="noreferrer"
                className="flex items-center justify-between rounded-md border border-border px-3 py-2 hover:bg-background transition-colors"
              >
                <span className="text-muted">{dict.card[link.dictKey]}</span>
                <span className="truncate max-w-[60%] text-right">{value}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
