import type { ImageMetadata } from "astro";

import jornadaVoluntariado from "@/assets/photos/jornada-voluntariado.png";
import retratoCampo from "@/assets/photos/retrato-campo.png";

export interface SisterClub {
  name: string;
  /** Year the clubs were twinned; also shown on the postmark. */
  since: number;
  photo: ImageMetadata;
  /**
   * Crop of the photo (see CroppedPhoto) on the vertical postcard and, from
   * `@lg:`, on the horizontal one. Written out in full for Tailwind.
   */
  photoCrop: string;
  stamp: ImageMetadata;
  stampCrop: string;
}

const siegen: SisterClub = {
  name: "Rotaract Siegen",
  since: 2023,
  photo: jornadaVoluntariado,
  photoCrop:
    "w-[129.46%] left-[-20.97%] top-[-14.82%] @lg:w-[214.23%] @lg:left-[-100%] @lg:top-[-13.43%]",
  stamp: retratoCampo,
  stampCrop: "w-[167.95%] left-[-45.21%] top-[-6.92%]",
};

/**
 * Postcards in "Hermanamientos".
 * TODO: placeholders from the design (the same club three times); replace
 * with the real sister clubs.
 */
export const SISTER_CLUBS: SisterClub[] = [siegen, siegen, siegen];
