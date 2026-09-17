import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import SignOutButton from "@/components/SignOutButton";

async function getUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

export default async function NavBar() {
  const user = isSupabaseConfigured ? await getUser() : null;

  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
          <span
            className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-brand text-brand-foreground text-sm font-bold"
            aria-hidden
          >
            eB
          </span>
          e-bucard
        </Link>

        <nav className="flex items-center gap-4 text-sm">
          {user ? (
            <>
              <Link href="/dashboard" className="text-muted hover:text-foreground transition-colors">
                My card
              </Link>
              <Link href="/scan" className="text-muted hover:text-foreground transition-colors">
                Scan
              </Link>
              <Link href="/connections" className="text-muted hover:text-foreground transition-colors">
                Connections
              </Link>
              <Link href="/support" className="text-muted hover:text-foreground transition-colors">
                Support
              </Link>
              <SignOutButton />
            </>
          ) : (
            <>
              <Link href="/support" className="text-muted hover:text-foreground transition-colors">
                Support
              </Link>
              <Link
                href="/login"
                className="rounded-md bg-brand px-3 py-1.5 font-medium text-brand-foreground hover:opacity-90 transition-opacity"
              >
                Sign in
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
