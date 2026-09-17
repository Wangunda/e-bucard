import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import ProfileForm from "@/components/ProfileForm";
import QRCodeCard from "@/components/QRCodeCard";
import type { Profile } from "@/types/database";
import { getDictionary } from "@/lib/i18n/server";

export default async function DashboardPage() {
  if (!isSupabaseConfigured) {
    return (
      <div className="flex-1 flex items-center justify-center px-4 py-16 text-center text-sm text-muted">
        Connect Supabase to start building your card.
      </div>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  let { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single<Profile>();

  if (!profile) {
    const { data: created } = await supabase
      .from("profiles")
      .insert({ id: user.id, email: user.email })
      .select("*")
      .single<Profile>();
    profile = created ?? null;
  }

  if (!profile) {
    return (
      <div className="flex-1 flex items-center justify-center px-4 py-16 text-center text-sm text-red-600">
        Couldn&apos;t load your card. Try refreshing the page.
      </div>
    );
  }

  const { dict } = await getDictionary();

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{dict.dashboard.title}</h1>
        <Link
          href={`/c/${profile.qr_slug}`}
          className="text-sm text-brand hover:underline"
        >
          {dict.dashboard.viewPublicCard}
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-[1fr_260px]">
        <ProfileForm profile={profile} />
        <QRCodeCard slug={profile.qr_slug} />
      </div>
    </div>
  );
}
