import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getDictionary } from "@/lib/i18n/server";

export default async function Home() {
  if (isSupabaseConfigured) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) redirect("/dashboard");
  }

  const { dict } = await getDictionary();

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-16 text-center">
      <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand text-brand-foreground text-2xl font-bold mb-6">
        eB
      </span>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight max-w-lg">
        {dict.home.title}
      </h1>
      <p className="mt-4 max-w-md text-muted">{dict.home.subtitle}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/login"
          className="rounded-md bg-brand px-5 py-2.5 font-medium text-brand-foreground hover:opacity-90 transition-opacity"
        >
          {dict.home.cta}
        </Link>
      </div>

      <dl className="mt-16 grid w-full max-w-2xl grid-cols-1 gap-4 text-left sm:grid-cols-3">
        {dict.home.features.map((feature) => (
          <Feature key={feature.title} title={feature.title} body={feature.body} />
        ))}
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
