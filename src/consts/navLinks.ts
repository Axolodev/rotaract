import { getMessages } from "@/i18n/config";

/**
 * Sections of the home page, in order. Navbar and Footer both render
 * links from this list, and each section uses `id` as its anchor.
 * Edit here to rename, reorder, or remove links.
 */
export const SECTIONS = {
  home: { id: "inicio" },
  about: { id: "nosotros" },
  projects: { id: "proyectos" },
  contact: { id: "contacto" },
} as const;

export type SectionKey = keyof typeof SECTIONS;

/**
 * Where the call-to-action buttons point. `join` is used by the navbar and
 * hero buttons; `signUp` by the button inside the Contacto section.
 * Replace `signUp` with the real sign-up URL (form, WhatsApp, etc.) once it exists.
 */
export const CTA_LINKS = {
  join: `#${SECTIONS.contact.id}`,
  signUp: `#${SECTIONS.contact.id}`,
} as const;

export interface NavLink {
  /** Id of the section the link points to. */
  id: string;
  label: string;
  href: string;
}

/** Links with labels for the given locale (`Astro.currentLocale`). */
export function getNavLinks(locale: string | undefined): NavLink[] {
  const { nav } = getMessages(locale);
  return (Object.keys(SECTIONS) as SectionKey[]).map((key) => ({
    id: SECTIONS[key].id,
    label: nav[key],
    href: `#${SECTIONS[key].id}`,
  }));
}
