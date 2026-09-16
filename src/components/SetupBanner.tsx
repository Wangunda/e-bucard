import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function SetupBanner() {
  if (isSupabaseConfigured) return null;

  return (
    <div className="bg-amber-100 text-amber-900 text-sm px-4 py-2 text-center border-b border-amber-200">
      Supabase isn&apos;t connected yet. Copy{" "}
      <code className="font-mono">.env.local.example</code> to{" "}
      <code className="font-mono">.env.local</code> and add your project URL
      and anon key to enable sign-in and cards.
    </div>
  );
}
