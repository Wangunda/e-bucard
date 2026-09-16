import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default async function Home() {
  if (isSupabaseConfigured) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) redirect("/dashboard");
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-16 text-center">
      <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand text-brand-foreground text-2xl font-bold mb-6">
        eB
      </span>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight max-w-lg">
        Your business card, without the paper.
      </h1>
      <p className="mt-4 max-w-md text-muted">
        Free, open-source, QR-code virtual business cards — built for Africa.
        Create a digital card in minutes, scan anyone else&apos;s at an event,
        and keep your whole network forever, on any device.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/login"
          className="rounded-md bg-brand px-5 py-2.5 font-medium text-brand-foreground hover:opacity-90 transition-opacity"
        >
          Create your card
        </Link>
        <a
          href="https://github.com"
          className="rounded-md border border-border px-5 py-2.5 font-medium text-foreground hover:bg-card transition-colors"
        >
          View source (MIT)
        </a>
      </div>

      <dl className="mt-16 grid w-full max-w-2xl grid-cols-1 gap-4 text-left sm:grid-cols-3">
        <Feature
          title="No password"
          body="Sign in with a magic link sent to your email. Nothing to remember, nothing to leak."
        />
        <Feature
          title="Scan to collect"
          body="Point your camera at someone's QR code at an expo and their card is saved to your account forever."
        />
        <Feature
          title="Works everywhere"
          body="Installable as a PWA. No app store, no dollar pricing, works on any modern phone browser."
        />
      </dl>
    </div>
  );
}

function Feature({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted">{body}</p>
    </div>
  );
}
