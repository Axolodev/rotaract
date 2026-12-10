import type { ImageMetadata } from "astro";

import colaboracion from "@/assets/photos/colaboracion.png";
import cuidadoEntorno from "@/assets/photos/cuidado-entorno.png";
import jornadaVoluntariado from "@/assets/photos/jornada-voluntariado.png";
import manosALaObra from "@/assets/photos/manos-a-la-obra.png";
import retratoCampo from "@/assets/photos/retrato-campo.png";
import trabajoComunitario from "@/assets/photos/trabajo-comunitario.png";
import trabajoEnEquipo from "@/assets/photos/trabajo-en-equipo.png";

/**
 * The hero collage: 7 slots, each cycling through the 7 photos.
 * Slot `n` starts on photo `n` and moves to the next one every 6.9s,
 * so all photos are always on screen, each in a different slot.
 *
 * Classes are written out in full so Tailwind can find them.
 */

export interface HeroPhoto {
  image: ImageMetadata;
  /** Photo aspect ratio. */
  aspect: string;
  /** Width relative to its slot. */
  width: string;
  paper: string;
  tilt: string;
  tape: string;
  imageClass?: string;
}

export const HERO_PHOTOS: HeroPhoto[] = [
  {
    image: jornadaVoluntariado,
    aspect: "aspect-317/300",
    width: "w-[95%]",
    paper: "bg-paper-coral -rotate-3",
    tilt: "rotate-3",
    tape: "bg-brand-cardinal -rotate-8 aspect-100/18 w-[32%]",
  },
  {
    image: retratoCampo,
    aspect: "aspect-283/263",
    width: "w-[85%]",
    paper: "bg-paper-aqua -rotate-5",
    tilt: "rotate-2",
    tape: "bg-primary rotate-8 aspect-100/18 w-[35%]",
  },
  {
    image: cuidadoEntorno,
    aspect: "aspect-336/223",
    width: "w-full",
    paper: "bg-paper-peach rotate-7",
    tilt: "-rotate-2",
    tape: "bg-brand-violet -rotate-6 aspect-100/18 w-[30%]",
    imageClass: "object-bottom",
  },
  {
    image: manosALaObra,
    aspect: "aspect-317/300",
    width: "w-[95%]",
    paper: "bg-paper-amber -rotate-1",
    tilt: "-rotate-5",
    tape: "bg-brand-turquoise rotate-8 aspect-100/18 w-[32%]",
  },
  {
    image: trabajoComunitario,
    aspect: "aspect-204/269",
    width: "w-[61%]",
    paper: "bg-paper-mint rotate-5",
    tilt: "-rotate-5",
    tape: "bg-brand-sky-blue rotate-8 aspect-100/18 w-[49%]",
    imageClass: "object-left",
  },
  {
    image: colaboracion,
    aspect: "aspect-201/303",
    width: "w-[60%]",
    paper: "bg-paper-orchid -rotate-8",
    tilt: "rotate-9",
    tape: "bg-brand-rotary-gold rotate-5 aspect-100/18 w-1/2",
  },
  {
    image: trabajoEnEquipo,
    aspect: "aspect-228/331",
    width: "w-[68%]",
    paper: "bg-paper-sky rotate-7",
    tilt: "-rotate-2",
    tape: "bg-brand-grass -rotate-3 aspect-100/18 w-[44%]",
  },
];

/** Center of each slot, as % of the collage, for mobile / tablet / desktop. */
export const HERO_SLOTS: string[] = [
  "left-[18%] top-[45%] md:left-[18%] md:top-[28%] lg:top-[28%]",
  "left-[24%] top-[13%] md:left-1/2 md:top-[25%]",
  "left-[77%] top-[14%] md:left-[82%] md:top-[27%] lg:top-[28%]",
  "left-[20%] top-[79%] md:left-[17%] md:top-[72%] lg:top-[74%]",
  "left-[53%] top-[85%] md:left-[42%] md:top-[74%] lg:top-[75%]",
  "left-[84%] top-[82%] md:left-[63%] md:top-[72%] lg:top-[71%]",
  "left-[86%] top-[47%] md:left-[85%] md:top-[72%] lg:top-[74%]",
];

/**
 * Delay for a photo that is shown `step` steps after page load, read by
 * --animate-hero-cycle. Negative delays start the shared 48.3s cycle
 * part-way through.
 */
export const HERO_STEP_DELAYS: string[] = [
  "[--hero-delay:0s]",
  "[--hero-delay:-41.4s]",
  "[--hero-delay:-34.5s]",
  "[--hero-delay:-27.6s]",
  "[--hero-delay:-20.7s]",
  "[--hero-delay:-13.8s]",
  "[--hero-delay:-6.9s]",
];
