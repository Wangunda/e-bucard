import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import ScanFlow from "@/components/ScanFlow";
import { getDictionary } from "@/lib/i18n/server";

export default async function ScanPage() {
  if (!isSupabaseConfigured) {
    return (
      <div className="flex-1 flex items-center justify-center px-4 py-16 text-center text-sm text-muted">
        Connect Supabase to enable scanning.
      </div>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { dict } = await getDictionary();

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold text-center">{dict.scan.heading}</h1>
      <div className="mt-8 flex justify-center">
        <ScanFlow userId={user.id} />
      </div>
    </div>
  );
}
