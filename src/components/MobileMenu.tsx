"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/I18nProvider";
import SignOutButton from "@/components/SignOutButton";

export default function MobileMenu({ loggedIn }: { loggedIn: boolean }) {
  const { dict } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div ref={ref} className="relative sm:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={dict.nav.menu}
        aria-expanded={open}
        className="flex h-8 w-8 items-center justify-center rounded-md text-lg text-muted hover:bg-background hover:text-foreground transition-colors"
      >
        ☰
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-1 w-44 rounded-md border border-border bg-card py-1 text-sm shadow-lg">
          {loggedIn ? (
            <>
              <MenuLink href="/dashboard" onClick={() => setOpen(false)}>
                {dict.nav.myCard}
              </MenuLink>
              <MenuLink href="/scan" onClick={() => setOpen(false)}>
                {dict.nav.scan}
              </MenuLink>
              <MenuLink href="/connections" onClick={() => setOpen(false)}>
                {dict.nav.connections}
              </MenuLink>
              <div className="px-3 py-1.5">
                <SignOutButton />
              </div>
            </>
          ) : (
            <MenuLink href="/support" onClick={() => setOpen(false)}>
              {dict.nav.support}
            </MenuLink>
          )}
        </div>
      )}
    </div>
  );
}

function MenuLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block px-3 py-1.5 hover:bg-background transition-colors"
    >
      {children}
    </Link>
  );
}
