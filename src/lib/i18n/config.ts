export const locales = ["en", "fr", "ar", "sw", "pt"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  fr: "Français",
  ar: "العربية",
  sw: "Kiswahili",
  pt: "Português",
};

export const rtlLocales: Locale[] = ["ar"];

export const LOCALE_COOKIE = "e-bucard-locale";

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}
