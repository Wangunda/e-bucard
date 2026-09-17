import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getDictionary } from "@/lib/i18n/server";
import SignOutButton from "@/components/SignOutButton";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import HeaderQRButton from "@/components/HeaderQRButton";
import MobileMenu from "@/components/MobileMenu";

async function getUserAndSlug() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { user: null, qrSlug: null };

  const { data: profile } = await supabase
    .from("profiles")
    .select("qr_slug")
    .eq("id", user.id)
    .maybeSingle();

  return { user, qrSlug: profile?.qr_slug ?? null };
}

export default async function NavBar() {
  const { user, qrSlug } = isSupabaseConfigured
    ? await getUserAndSlug()
    : { user: null, qrSlug: null };
  const { dict } = await getDictionary();

  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
        <Link
          href="/"
          className={`flex font-semibold ${
            user
              ? "flex-col items-center gap-0.5 text-center sm:flex-row sm:gap-2 sm:text-left"
              : "flex-row items-center gap-2"
          }`}
        >
          <span
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-brand text-brand-foreground text-sm font-bold"
            aria-hidden
          >
            eB
          </span>
          <span className={user ? "text-[10px] leading-none sm:text-lg" : "text-lg"}>
            e-bucard
          </span>
        </Link>

        <div className="flex items-center gap-1">
          {user && (
            <nav className="mr-1 flex items-center gap-4 text-sm">
              <Link href="/dashboard" className="text-muted hover:text-foreground transition-colors">
                {dict.nav.myCard}
              </Link>
              <Link href="/scan" className="text-muted hover:text-foreground transition-colors">
                {dict.nav.scan}
              </Link>
            </nav>
          )}

          <nav className="hidden items-center gap-4 text-sm sm:flex">
            {user ? (
              <>
                <Link href="/connections" className="text-muted hover:text-foreground transition-colors">
                  {dict.nav.connections}
                </Link>
                <SignOutButton />
              </>
            ) : (
              <>
                <Link href="/support" className="text-muted hover:text-foreground transition-colors">
                  {dict.nav.support}
                </Link>
                <Link
                  href="/login"
                  className="rounded-md bg-brand px-3 py-1.5 font-medium text-brand-foreground hover:opacity-90 transition-opacity"
                >
                  {dict.nav.signIn}
                </Link>
              </>
            )}
          </nav>

          {!user && (
            <Link
              href="/login"
              className="rounded-md bg-brand px-3 py-1.5 text-sm font-medium text-brand-foreground hover:opacity-90 transition-opacity sm:hidden"
            >
              {dict.nav.signIn}
            </Link>
          )}

          <div className="ml-1 flex items-center gap-1">
            {user && qrSlug && <HeaderQRButton slug={qrSlug} />}
            <LanguageSwitcher />
          </div>

          <MobileMenu loggedIn={Boolean(user)} />
        </div>
      </div>
    </header>
  );
}
