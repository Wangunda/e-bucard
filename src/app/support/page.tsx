import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "Support — e-bucard",
};

export default async function SupportPage() {
  const { dict } = await getDictionary();

  return (
    <div className="mx-auto w-full max-w-lg px-4 py-16 text-center">
      <h1 className="text-2xl font-bold">{dict.support.heading}</h1>
      <p className="mt-2 text-sm text-muted">{dict.support.body}</p>

      <div className="mt-8 space-y-3">
        <a
          href="mailto:beicodeltd@gmail.com"
          className="flex items-center justify-between rounded-md border border-border bg-card px-4 py-3 hover:bg-background transition-colors"
        >
          <span className="text-muted">{dict.support.email}</span>
          <span className="font-medium">beicodeltd@gmail.com</span>
        </a>
        <a
          href="tel:+254799832276"
          className="flex items-center justify-between rounded-md border border-border bg-card px-4 py-3 hover:bg-background transition-colors"
        >
          <span className="text-muted">{dict.support.phone}</span>
          <span className="font-medium">+254 799 832 276</span>
        </a>
      </div>
    </div>
  );
}
