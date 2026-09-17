import Link from "next/link";
import { getDictionary } from "@/lib/i18n/server";

export default async function Footer() {
  const { dict } = await getDictionary();

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {dict.footer.rights}</p>
        <nav className="flex items-center gap-4">
          <Link href="/privacy" className="hover:text-foreground transition-colors">
            {dict.footer.privacy}
          </Link>
          <Link href="/terms" className="hover:text-foreground transition-colors">
            {dict.footer.terms}
          </Link>
          <Link href="/support" className="hover:text-foreground transition-colors">
            {dict.footer.support}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
