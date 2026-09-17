"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useI18n } from "@/lib/i18n/I18nProvider";
import CountryPhoneInput from "@/components/CountryPhoneInput";
import AvatarUpload from "@/components/AvatarUpload";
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

const FIELD_ORDER: EditableField[] = [
  "full_name",
  "title",
  "company",
  "phone",
  "email",
  "website",
  "linkedin",
  "twitter",
];

const FIELD_DICT_KEY = {
  full_name: "fullName",
  title: "title",
  company: "company",
  phone: "phone",
  email: "email",
  website: "website",
  linkedin: "linkedin",
  twitter: "twitter",
} as const;

const FIELD_TYPE: Partial<Record<EditableField, string>> = {
  email: "email",
};

export default function ProfileForm({ profile }: { profile: Profile }) {
  const router = useRouter();
  const { dict } = useI18n();
  const [values, setValues] = useState<Record<EditableField, string>>(
    Object.fromEntries(
      FIELD_ORDER.map((f) => [f, profile[f] ?? ""])
    ) as Record<EditableField, string>
  );
  const [avatarUrl, setAvatarUrl] = useState<string | null>(profile.avatar_url);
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
      .update({ ...values, avatar_url: avatarUrl })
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
      <AvatarUpload
        userId={profile.id}
        fullName={values.full_name}
        avatarUrl={avatarUrl}
        onChange={setAvatarUrl}
      />

      {FIELD_ORDER.map((field) => {
        const fieldDict = dict.dashboard.fields[FIELD_DICT_KEY[field]];
        return (
          <div key={field}>
            <label htmlFor={field} className="block text-sm font-medium mb-1">
              {fieldDict.label}
            </label>
            {field === "phone" ? (
              <CountryPhoneInput
                value={values.phone}
                onChange={(value) =>
                  setValues((prev) => ({ ...prev, phone: value }))
                }
                placeholder={fieldDict.placeholder}
              />
            ) : (
              <input
                id={field}
                type={FIELD_TYPE[field] ?? "text"}
                placeholder={fieldDict.placeholder}
                value={values[field]}
                onChange={(event) =>
                  setValues((prev) => ({ ...prev, [field]: event.target.value }))
                }
                className="w-full rounded-md border border-border bg-card px-3 py-2 outline-none focus:border-brand"
              />
            )}
          </div>
        );
      })}

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={status === "saving"}
          className="rounded-md bg-brand px-4 py-2 font-medium text-brand-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {status === "saving" ? dict.dashboard.saving : dict.dashboard.save}
        </button>
        {status === "saved" && (
          <span className="text-sm text-green-600">{dict.dashboard.saved}</span>
        )}
        {status === "error" && (
          <span className="text-sm text-red-600">{errorMessage}</span>
        )}
      </div>
    </form>
  );
}
