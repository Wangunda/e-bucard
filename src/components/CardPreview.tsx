import { initials } from "@/lib/utils";
import type { Profile } from "@/types/database";

const LINKS: Array<{ key: keyof Profile; label: string; href: (v: string) => string }> = [
  { key: "phone", label: "Call", href: (v) => `tel:${v.replace(/\s+/g, "")}` },
  { key: "email", label: "Email", href: (v) => `mailto:${v}` },
  { key: "website", label: "Website", href: (v) => v },
  { key: "linkedin", label: "LinkedIn", href: (v) => v },
  { key: "twitter", label: "Twitter / X", href: (v) => v },
];

export default function CardPreview({ profile }: { profile: Profile }) {
  const name = profile.full_name || "Unnamed contact";

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand text-lg font-bold text-brand-foreground">
          {initials(profile.full_name)}
        </div>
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
        {LINKS.filter((link) => profile[link.key]).map((link) => {
          const value = profile[link.key] as string;
          return (
            <li key={link.key}>
              <a
                href={link.href(value)}
                target={link.key === "phone" || link.key === "email" ? undefined : "_blank"}
                rel="noreferrer"
                className="flex items-center justify-between rounded-md border border-border px-3 py-2 hover:bg-background transition-colors"
              >
                <span className="text-muted">{link.label}</span>
                <span className="truncate max-w-[60%] text-right">{value}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
