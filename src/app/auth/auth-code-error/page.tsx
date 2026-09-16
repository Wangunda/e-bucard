import Link from "next/link";

export default function AuthCodeErrorPage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="text-xl font-semibold">That sign-in link didn&apos;t work</h1>
      <p className="mt-2 max-w-sm text-sm text-muted">
        The link may have expired or already been used. Request a new one to
        continue.
      </p>
      <Link
        href="/login"
        className="mt-6 rounded-md bg-brand px-4 py-2 font-medium text-brand-foreground hover:opacity-90 transition-opacity"
      >
        Back to sign in
      </Link>
    </div>
  );
}
