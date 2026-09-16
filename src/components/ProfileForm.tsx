"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { Profile } from "@/types/database";

type EditableField =
  | "full_name"
  | "title"
  | "company"
  | "phone"
  | "email"
  | "website"
  | "linkedin"
  | "twitter";

const FIELDS: Array<{
  name: EditableField;
  label: string;
  placeholder: string;
  type?: string;
}> = [
  { name: "full_name", label: "Full name", placeholder: "Jane Wanjiru" },
  { name: "title", label: "Title", placeholder: "Product Manager" },
  { name: "company", label: "Company", placeholder: "Acme Ltd" },
  { name: "phone", label: "Phone (WhatsApp / M-Pesa)", placeholder: "+254 7xx xxx xxx" },
  { name: "email", label: "Email", placeholder: "jane@acme.com", type: "email" },
  { name: "website", label: "Website", placeholder: "https://acme.com" },
  { name: "linkedin", label: "LinkedIn", placeholder: "https://linkedin.com/in/jane" },
  { name: "twitter", label: "Twitter / X", placeholder: "https://x.com/jane" },
];

export default function ProfileForm({ profile }: { profile: Profile }) {
  const router = useRouter();
  const [values, setValues] = useState<Record<EditableField, string>>(
    Object.fromEntries(
      FIELDS.map((f) => [f.name, profile[f.name] ?? ""])
    ) as Record<EditableField, string>
  );
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");
    setErrorMessage("");

    const supabase = createClient();
    const { error } = await supabase
      .from("profiles")
      .update(values)
      .eq("id", profile.id);

    if (error) {
      setStatus("error");
      setErrorMessage(error.message);
      return;
    }

    setStatus("saved");
    router.refresh();
    setTimeout(() => setStatus("idle"), 1500);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {FIELDS.map((field) => (
        <div key={field.name}>
          <label htmlFor={field.name} className="block text-sm font-medium mb-1">
            {field.label}
          </label>
          <input
            id={field.name}
            type={field.type ?? "text"}
            placeholder={field.placeholder}
            value={values[field.name]}
            onChange={(event) =>
              setValues((prev) => ({ ...prev, [field.name]: event.target.value }))
            }
            className="w-full rounded-md border border-border bg-card px-3 py-2 outline-none focus:border-brand"
          />
        </div>
      ))}

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={status === "saving"}
          className="rounded-md bg-brand px-4 py-2 font-medium text-brand-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {status === "saving" ? "Saving…" : "Save card"}
        </button>
        {status === "saved" && (
          <span className="text-sm text-green-600">Saved</span>
        )}
        {status === "error" && (
          <span className="text-sm text-red-600">{errorMessage}</span>
        )}
      </div>
    </form>
  );
}
