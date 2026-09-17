import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions — e-bucard",
};

export default function TermsPage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-12">
      <h1 className="text-2xl font-bold">Terms and Conditions</h1>
      <p className="mt-2 text-sm text-muted">Last updated: 2026</p>

      <div className="mt-6 space-y-6 text-sm leading-6">
        <section>
          <h2 className="font-semibold text-base">Using e-bucard</h2>
          <p className="mt-1 text-muted">
            e-bucard is a free, open-source virtual business card service. By
            creating an account, you agree to these terms and to our{" "}
            <a href="/privacy" className="text-brand hover:underline">
              Privacy Policy
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-base">Your consent</h2>
          <p className="mt-1 text-muted">
            By checking the consent box when signing in, you confirm that you
            are voluntarily providing the information on your card and that
            you consent to e-bucard capturing, storing, and using that
            information as described in the Privacy Policy — namely, to
            display your card publicly and to let other users save it to
            their connections.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-base">Your responsibilities</h2>
          <p className="mt-1 text-muted">
            You&apos;re responsible for the accuracy of the information on
            your card. Don&apos;t impersonate someone else, and don&apos;t
            use e-bucard for spam, harassment, or unlawful purposes.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-base">Public cards</h2>
          <p className="mt-1 text-muted">
            Anything you put on your card is visible to anyone who has your
            card&apos;s link or QR code. Don&apos;t put information on your
            card that you don&apos;t want shared publicly.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-base">No warranty</h2>
          <p className="mt-1 text-muted">
            e-bucard is provided free of charge, on an &quot;as is&quot;
            basis, with no guarantee of uptime, data retention, or fitness
            for a particular purpose. The source code is MIT licensed and
            available for anyone to inspect, self-host, or fork.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-base">Changes</h2>
          <p className="mt-1 text-muted">
            We may update these terms as the product evolves. Continued use
            of e-bucard after a change means you accept the updated terms.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-base">Contact</h2>
          <p className="mt-1 text-muted">
            Questions about these terms? Email{" "}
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
