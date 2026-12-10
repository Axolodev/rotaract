import type { ImageMetadata } from "astro";

import mexicoFlag from "@/assets/icons/mexico.svg";
import type { Locale } from "./config";

/** Flag shown for each locale in the language selector. */
export const LOCALE_FLAGS: Record<Locale, ImageMetadata> = {
  es: mexicoFlag,
};
