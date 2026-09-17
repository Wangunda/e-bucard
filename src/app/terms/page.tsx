import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "Terms and Conditions — e-bucard",
};

export default async function TermsPage() {
  const { dict } = await getDictionary();

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-12">
      <h1 className="text-2xl font-bold">{dict.terms.title}</h1>
      <p className="mt-2 text-sm text-muted">{dict.terms.updated}</p>

      <div className="mt-6 space-y-6 text-sm leading-6">
        <section>
          <h2 className="font-semibold text-base">{dict.terms.introTitle}</h2>
          <p className="mt-1 text-muted">
            {dict.terms.introPrefix}{" "}
            <a href="/privacy" className="text-brand hover:underline">
              {dict.footer.privacy}
            </a>
            .
          </p>
        </section>

        {dict.terms.sections.map((section) => (
          <section key={section.title}>
            <h2 className="font-semibold text-base">{section.title}</h2>
            <p className="mt-1 text-muted">{section.body}</p>
          </section>
        ))}

        <section>
          <h2 className="font-semibold text-base">{dict.terms.contactTitle}</h2>
          <p className="mt-1 text-muted">
            {dict.terms.contactPrefix}{" "}
            <a href="mailto:beicodeltd@gmail.com" className="text-brand hover:underline">
              beicodeltd@gmail.com
            </a>
            .
          </p>
        </section>

        <p className="text-xs text-muted italic">{dict.terms.disclaimer}</p>
      </div>
    </div>
  );
}
