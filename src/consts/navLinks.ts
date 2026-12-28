import {
  DEFAULT_LOCALE,
  getLocaleHomeUrl,
  getMessages,
  isLocale,
} from "@/i18n/config";

/** Pages of the site: path after the locale's home URL. */
const PAGES = {
  home: "",
  about: "nosotros",
} as const;

type PageKey = keyof typeof PAGES;

/**
 * Sections the navbar and footer link to, in order. Each section component
 * uses `id` as its anchor. `page` is where the link goes when the visitor is
 * on another page; sections without it (Contacto) are on every page.
 * Edit here to rename, reorder, or remove links.
 *
 * The home page also has a "nosotros" section (a summary of /nosotros): it
 * marks the Nosotros link as current, but the link opens the full page.
 */
export const SECTIONS = {
  home: { id: "", page: "home" },
  projects: { id: "proyectos", page: "home" },
  about: { id: "nosotros", page: "about" },
  partners: { id: "partners", page: "about" },
  contact: { id: "contacto", page: undefined },
} as const satisfies Record<string, { id: string; page?: PageKey }>;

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

export const ROTARY_URL = "https://rotary.org/";

export interface NavLink {
  /** Id of the section the link points to. */
  id: string;
  label: string;
  href: string;
}

const trimSlash = (path: string) => path.replace(/\/+$/, "");

/**
 * Link to a section from the page at `pathname` (`Astro.url.pathname`): just
 * the anchor when the section is on that page, otherwise the page's URL.
 */
export function getSectionHref(
  key: SectionKey,
  locale: string | undefined,
  pathname: string,
): string {
  const { id, page } = SECTIONS[key];
  if (page === undefined) return `#${id}`;

  const home = getLocaleHomeUrl(isLocale(locale) ? locale : DEFAULT_LOCALE);
  const path = `${home}${PAGES[page]}`;
  if (trimSlash(path) === trimSlash(pathname)) return `#${id}`;
  // A page's own opening section needs no anchor.
  return id === PAGES[page] ? path : `${path}#${id}`;
}

/** Links with labels for the given locale and current page. */
export function getNavLinks(
  locale: string | undefined,
  pathname: string,
): NavLink[] {
  const { nav } = getMessages(locale);
  return (Object.keys(SECTIONS) as SectionKey[]).map((key) => ({
    id: SECTIONS[key].id,
    label: nav[key],
    href: getSectionHref(key, locale, pathname),
  }));
}
