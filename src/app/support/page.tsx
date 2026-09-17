import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Support — e-bucard",
};

export default function SupportPage() {
  return (
    <div className="mx-auto w-full max-w-lg px-4 py-16 text-center">
      <h1 className="text-2xl font-bold">Support</h1>
      <p className="mt-2 text-sm text-muted">
        Have a question, found a bug, or need help with your account? Reach
        out and we&apos;ll get back to you.
      </p>

      <div className="mt-8 space-y-3">
        <a
          href="mailto:beicodeltd@gmail.com"
          className="flex items-center justify-between rounded-md border border-border bg-card px-4 py-3 hover:bg-background transition-colors"
        >
          <span className="text-muted">Email</span>
          <span className="font-medium">beicodeltd@gmail.com</span>
        </a>
        <a
          href="tel:+254799832276"
          className="flex items-center justify-between rounded-md border border-border bg-card px-4 py-3 hover:bg-background transition-colors"
        >
          <span className="text-muted">Phone</span>
          <span className="font-medium">+254 799 832 276</span>
        </a>
      </div>
    </div>
  );
}
