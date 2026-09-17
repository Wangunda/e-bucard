import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — e-bucard",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-12 prose-sm">
      <h1 className="text-2xl font-bold">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted">Last updated: 2026</p>

      <div className="mt-6 space-y-6 text-sm leading-6">
        <section>
          <h2 className="font-semibold text-base">What we collect</h2>
          <p className="mt-1 text-muted">
            When you create an e-bucard, you choose what to put on your card:
            your name, job title, company, phone number, email, website, and
            social links. We also store your sign-in email address and the
            list of cards you&apos;ve scanned and saved (who, when, and any
            note you add).
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-base">Why we collect it</h2>
          <p className="mt-1 text-muted">
            To create your virtual business card, let you share it as a QR
            code or link, and let you keep a permanent record of the cards
            you collect from other people. We don&apos;t use your data for
            advertising, and we don&apos;t sell it to anyone.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-base">Who can see your card</h2>
          <p className="mt-1 text-muted">
            Your card is public by design — that&apos;s the point of a
            business card. Anyone with your card&apos;s link or QR code can
            view what you&apos;ve put on it. Your list of collected
            connections, on the other hand, is private and visible only to
            you.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-base">Where it&apos;s stored</h2>
          <p className="mt-1 text-muted">
            Your data is stored in a Supabase (PostgreSQL) database.
            e-bucard is open-source, and access to your own data is
            protected by database-level Row-Level Security rules — only you
            can edit or delete your own profile and connections.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-base">Cookies</h2>
          <p className="mt-1 text-muted">
            We use one essential cookie to keep you signed in. We don&apos;t
            use tracking, analytics, or advertising cookies.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-base">Your choices</h2>
          <p className="mt-1 text-muted">
            You can edit or remove anything on your card at any time from
            your dashboard. To permanently delete your account and all
            associated data, contact us using the details on the{" "}
            <a href="/support" className="text-brand hover:underline">
              Support page
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-base">Contact</h2>
          <p className="mt-1 text-muted">
            Questions about this policy or your data? Email{" "}
            <a href="mailto:beicodeltd@gmail.com" className="text-brand hover:underline">
              beicodeltd@gmail.com
            </a>
            .
          </p>
        </section>

        <p className="text-xs text-muted italic">
          This is a plain-language summary for an early-stage product, not a
          substitute for formal legal advice.
        </p>
      </div>
    </div>
  );
}
