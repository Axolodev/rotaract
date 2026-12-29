## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Architecture

Astro 7 + Tailwind CSS v4 (via `@tailwindcss/vite`) + daisyUI 5. Theme config (the `rtc` daisyUI theme) lives in `src/styles/global.css`; there is no Tailwind config file.

### Layout hierarchy

```
src/pages/*.astro
  → src/layouts/HomeLayout.astro  (Navbar + <main> + Footer; takes title/description)
    → src/layouts/BaseLayout.astro  (<html lang>, global.css, metadata)
```

### Path aliases

`@/*` maps to `src/*`. Use it for all internal imports.

### Strings / i18n

The site is Spanish-only for now, but no copy is hardcoded in components:

- All UI text lives in `src/i18n/es.json`. Read it with `getMessages(Astro.currentLocale)` from `src/i18n/config.ts`.
- To add a language: create `<locale>.json` with the same shape, add it to `LOCALES`/`MESSAGES` in `src/i18n/config.ts` and to `i18n.locales` in `astro.config.mjs`.

### Navigation

Pages: `/` (home) and `/nosotros` (sections in `src/components/sections/about/`).

`src/consts/navLinks.ts` holds `SECTIONS`, the single source for the linked sections: anchor id and the page each lives on. Navbar and Footer render `getNavLinks(locale, pathname)`, which gives a bare `#anchor` on the section's own page and the full URL elsewhere; use `getSectionHref` for a single link. Each section component uses its `SECTIONS.<key>.id` as its `id`. Edit `SECTIONS` to change links.

The navbar marks the link of the `main > section` in view as current. A section without its own link names one with `data-nav-section`.

Below `md` the sticky link bar collapses into a "Menú" hamburger button (`Navbar.astro`) that opens the links as a vertical list, followed by the language selector (hidden from the white header row below `md`; the join button stays in the header at every size); it closes on link click, Escape or a click outside. It opens without animation.

`CTA_LINKS` in the same file holds where the "Únete a nosotros" / "Toma acción con nosotros" buttons point.

### CMS (Sveltia)

The site uses **Sveltia CMS** through `astro-loader-sveltia-cms`, set up as in the Scoren website. The integration in `astro.config.mjs` serves the editor at `/admin` and commits to `Axolodev/rotaract` (`main`); uploads go to `public/content`.

- CMS definitions are built in code under `src/content/`: `index.ts` re-exports `collections` (`collections.ts`, folder collections, one `src/content/<name>/definition.ts` each) and `singletons` (`singletons.ts`, one `src/content/singletons/<name>.ts` next to its YAML).
- Both lists are still empty: no content has been moved into the CMS yet, so `/admin` shows "At least one collection must be visible" until the first definition is added. To read CMS data in Astro, add a `src/content.config.ts` (`sveltiaLoader("<name>")` for collections, `file(...)` for singleton YAML).
- All CMS field definitions must include a `label`.
- GitHub sign-in in production needs an OAuth proxy (`backend.base_url`, a TODO in `astro.config.mjs`); locally use "Work with Local Repository" in a Chromium browser.

### Components

- `src/components/Clipping.astro`: the scrapbook photo (rotated colored paper + photo + tape, optionally a polaroid frame with a caption). Every section builds its photos from it; rotation/color classes are passed in.
- `src/components/CroppedPhoto.astro`: a photo zoomed into one area (Figma image crop); `Clipping` uses it through its `crop` prop.
- `src/components/SectionIntro.astro`: eyebrow + heading + body block that opens a section (`display` for the larger /nosotros headings).
- `src/components/Postcard.astro` / `PartnerCard.astro`: sister clubs and partners on `/nosotros`; their data is in `src/consts/sisterClubs.ts` and `partners.ts` (still design placeholders).
- `src/components/LanguageSelector.astro`: renders every locale in `LOCALES` (flags in `src/i18n/flags.ts`).
- Images live in `src/assets/` and go through `astro:assets` (`<Image>`), never `public/`.

### Style conventions

Prefer Tailwind utility classes (and daisyUI theme colors) over `style=` attributes; use `style=` only for genuinely dynamic values. Brand colors are `brand-*` and hero paper tints `paper-*` (both in `@theme` in `global.css`). The `wide:` breakpoint (1200px) switches `/nosotros` to its desktop design. Font: Open Sans via the Astro Fonts API (`astro.config.mjs`).

### Animations

Only the hero photos and the navbar links' hover underline (`NavItem` with `animated`, 0.3s, as in Figma) are animated. Each of the 7 collage slots stacks all 7 photos (`src/consts/heroCollage.ts`) and a script in `Hero.astro` moves `data-active` to the next photo after a random 3–5s hold, drawn each time a photo appears (timing in `src/consts/animations.ts`); the crossfade is a CSS opacity transition. Slots run independently, and the script stops while animations are off. Gate any animation behind the `animations-on:` variant: it only applies without `prefers-reduced-motion` and while the visitor hasn't checked "Desactivar animaciones" (stored in localStorage, applied as `data-animations="off"` on `<html>` before first paint by `BaseLayout`).
