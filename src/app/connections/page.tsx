import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import ConnectionsList from "@/components/ConnectionsList";
import type { ConnectionWithProfile } from "@/types/database";
import { getDictionary } from "@/lib/i18n/server";

export default async function ConnectionsPage() {
  if (!isSupabaseConfigured) {
    return (
      <div className="flex-1 flex items-center justify-center px-4 py-16 text-center text-sm text-muted">
        Connect Supabase to see your collected cards.
      </div>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: connections } = await supabase
    .from("connections")
    .select("*, contact:profiles!connections_contact_id_fkey(*)")
    .eq("owner_id", user.id)
    .order("created_at", { ascending: false })
    .returns<ConnectionWithProfile[]>();

  const { dict } = await getDictionary();

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold">{dict.connections.title}</h1>
      <p className="mt-1 text-sm text-muted">{dict.connections.subtitle}</p>
      <div className="mt-6">
        <ConnectionsList connections={connections ?? []} />
      </div>
    </div>
  );
}
