import es from "./es.json";

/**
 * Supported languages. To add one:
 * 1. Create `<locale>.json` with the same shape as `es.json`.
 * 2. Add the locale here and to MESSAGES.
 * 3. Add it to `i18n.locales` in astro.config.mjs.
 * 4. Move the pages under `src/pages/[locale]/` (or add per-locale pages).
 */
export const LOCALES = ["es"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "es";

export type Messages = typeof es;
export const MESSAGES: Record<Locale, Messages> = { es };

export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === "string" && (LOCALES as readonly string[]).includes(value)
  );
}

/** Strings for a locale; falls back to the default for unknown values. */
export function getMessages(locale: string | undefined): Messages {
  return MESSAGES[isLocale(locale) ? locale : DEFAULT_LOCALE];
}

/** Home page URL for a locale (the default locale has no prefix). */
export function getLocaleHomeUrl(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? "/" : `/${locale}/`;
}
