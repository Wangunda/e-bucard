"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useI18n } from "@/lib/i18n/I18nProvider";

type Step = "email" | "code";

export default function LoginPage() {
  const router = useRouter();
  const { dict } = useI18n();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSendCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({ email });

    if (error) {
      setStatus("error");
      setErrorMessage(error.message);
      return;
    }

    setStatus("idle");
    setStep("code");
  }

  async function handleVerifyCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const supabase = createClient();
    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token: code,
      type: "email",
    });

    if (error) {
      setStatus("error");
      setErrorMessage(error.message);
      return;
    }

    if (data.user) {
      await supabase
        .from("profiles")
        .update({ consented_at: new Date().toISOString() })
        .eq("id", data.user.id);
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="relative flex-1 flex items-center justify-center px-4 py-16">
      <Link
        href="/"
        className="absolute left-4 top-4 flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors"
      >
        ← {dict.login.back}
      </Link>

      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-bold text-center">{dict.login.heading}</h1>
        <p className="mt-2 text-center text-sm text-muted">
          {step === "email"
            ? dict.login.subEmail
            : `${dict.login.subCodePrefix} ${email}.`}
        </p>

        {step === "email" ? (
          <form onSubmit={handleSendCode} className="mt-8 space-y-3">
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              placeholder={dict.login.emailPlaceholder}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-md border border-border bg-card px-3 py-2.5 outline-none focus:border-brand"
            />

            <label className="flex items-start gap-2 text-sm text-muted">
              <input
                type="checkbox"
                required
                checked={agreed}
                onChange={(event) => setAgreed(event.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-border accent-brand"
              />
              <span>
                {dict.login.consentPrefix}{" "}
                <Link href="/terms" className="text-brand hover:underline">
                  {dict.login.termsLabel}
                </Link>{" "}
                {dict.login.consentAnd}{" "}
                <Link href="/privacy" className="text-brand hover:underline">
                  {dict.login.privacyLabel}
                </Link>
                , {dict.login.consentSuffix}
              </span>
            </label>

            <button
              type="submit"
              disabled={status === "loading" || !agreed}
              className="w-full rounded-md bg-brand px-3 py-2.5 font-medium text-brand-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {status === "loading" ? dict.login.sendingCode : dict.login.sendCode}
            </button>
            {status === "error" && (
              <p className="text-sm text-red-600">{errorMessage}</p>
            )}
          </form>
        ) : (
          <form onSubmit={handleVerifyCode} className="mt-8 space-y-3">
            <label htmlFor="code" className="sr-only">
              6-digit code
            </label>
            <input
              id="code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              required
              placeholder={dict.login.codePlaceholder}
              value={code}
              onChange={(event) => setCode(event.target.value)}
              className="w-full rounded-md border border-border bg-card px-3 py-2.5 text-center text-lg tracking-widest outline-none focus:border-brand"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full rounded-md bg-brand px-3 py-2.5 font-medium text-brand-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {status === "loading" ? dict.login.verifying : dict.login.verify}
            </button>
            {status === "error" && (
              <p className="text-sm text-red-600">{errorMessage}</p>
            )}
            <button
              type="button"
              onClick={() => {
                setStep("email");
                setCode("");
                setStatus("idle");
                setErrorMessage("");
              }}
              className="w-full text-sm text-muted hover:text-foreground transition-colors"
            >
              {dict.login.useDifferentEmail}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
