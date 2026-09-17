"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { initials } from "@/lib/utils";

const MAX_SIZE = 5 * 1024 * 1024;

export default function AvatarUpload({
  userId,
  fullName,
  avatarUrl,
  onChange,
}: {
  userId: string;
  fullName: string;
  avatarUrl: string | null;
  onChange: (url: string | null) => void;
}) {
  const { dict } = useI18n();
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError(dict.dashboard.avatarInvalidType);
      return;
    }
    if (file.size > MAX_SIZE) {
      setError(dict.dashboard.avatarTooLarge);
      return;
    }

    setError("");
    setUploading(true);

    const supabase = createClient();
    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const path = `${userId}/avatar.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(path, file, { upsert: true, contentType: file.type });

    if (uploadError) {
      setError(uploadError.message);
      setUploading(false);
      return;
    }

    const { data } = supabase.storage.from("avatars").getPublicUrl(path);
    onChange(`${data.publicUrl}?t=${Date.now()}`);
    setUploading(false);
  }

  return (
    <div className="flex items-center gap-4">
      <div className="h-16 w-16 shrink-0">
        {avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={avatarUrl}
            alt=""
            className="h-16 w-16 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-lg font-bold text-brand-foreground">
            {initials(fullName)}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-background transition-colors disabled:opacity-50"
        >
          {uploading ? dict.dashboard.avatarUploading : dict.dashboard.avatarChange}
        </button>
        {avatarUrl && !uploading && (
          <button
            type="button"
            onClick={() => onChange(null)}
            className="text-left text-xs text-muted hover:text-foreground transition-colors"
          >
            {dict.dashboard.avatarRemove}
          </button>
        )}
        {error && <p className="text-xs text-red-600">{error}</p>}
      </div>
    </div>
  );
}
