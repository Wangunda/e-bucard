import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import CardPreview from "@/components/CardPreview";
import type { Profile } from "@/types/database";
import { getDictionary } from "@/lib/i18n/server";

export default async function PublicCardPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!isSupabaseConfigured) notFound();

  const supabase = await createClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("qr_slug", slug)
    .single<Profile>();

  if (!profile) notFound();

  const { dict } = await getDictionary();

  return (
    <div className="flex-1 flex flex-col items-center px-4 py-10">
      <div className="w-full max-w-sm">
        <CardPreview profile={profile} />
        <p className="mt-6 text-center text-xs text-muted">
          {dict.card.wantCardPrefix}{" "}
          <Link href="/login" className="text-brand hover:underline">
            {dict.card.cta}
          </Link>
        </p>
      </div>
    </div>
  );
}
