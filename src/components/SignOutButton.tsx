"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useI18n } from "@/lib/i18n/I18nProvider";

export default function SignOutButton() {
  const router = useRouter();
  const { dict } = useI18n();
  const [loading, setLoading] = useState(false);

  async function handleSignOut() {
    setLoading(true);
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <button
      onClick={handleSignOut}
      disabled={loading}
      className="text-sm text-muted hover:text-foreground transition-colors disabled:opacity-50"
    >
      {loading ? dict.nav.signingOut : dict.nav.signOut}
    </button>
  );
}
