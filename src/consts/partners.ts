import type { ImageMetadata } from "astro";

import clubrunner from "@/assets/partners/clubrunner.png";

export interface Partner {
  name: string;
  logo: ImageMetadata;
}

/**
 * Logos in "Nuestros partners".
 * TODO: placeholders from the design (ClubRunner repeated); replace with the
 * real partners.
 */
export const PARTNERS: Partner[] = [
  { name: "ClubRunner", logo: clubrunner },
  { name: "ClubRunner", logo: clubrunner },
  { name: "ClubRunner", logo: clubrunner },
  { name: "ClubRunner", logo: clubrunner },
  { name: "ClubRunner", logo: clubrunner },
];
