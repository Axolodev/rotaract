/**
 * localStorage key for the "Desactivar animaciones" choice. When it is "off",
 * <html> gets data-animations="off", which the `animations-on:` Tailwind
 * variant (src/styles/global.css) checks.
 */
export const ANIMATIONS_STORAGE_KEY = "rtc:animations";

/**
 * Hero collage timing. Each time a photo finishes appearing, it stays for a
 * new random time between MIN and MAX, then crossfades into the next one.
 * HERO_FADE_MS must match the `duration-600` on the hero photos.
 */
export const HERO_HOLD_MIN_MS = 3000;
export const HERO_HOLD_MAX_MS = 5000;
export const HERO_FADE_MS = 600;
