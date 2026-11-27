import { Noto_Sans_Gujarati } from "next/font/google";
import { inter, spaceGrotesk, spaceMono, lateFontClassNames } from "./shared";

/**
 * The Gujarati page's faces: Noto Sans Gujarati is the page (preloaded, `optional`,
 * so nothing in the body text moves when the file lands late), with Inter for the Latin
 * words and digits and the headings' and labels' faces from ./shared. The font is variable,
 * so one file holds every weight the page asks for, and only its own script's subset is
 * fetched. Loaded on Gujarati pages only: this file is imported by src/fonts/index.ts and
 * reached only from app/[lang]/layout.tsx for this language.
 */
export const notoGujarati = Noto_Sans_Gujarati({
  subsets: ["gujarati"],
  display: "optional",
  variable: "--font-noto-gujarati",
});

/** On <html> from the first byte: on the Gujarati page Noto Sans Gujarati is the page. */
export const fontClassNames = [inter, spaceGrotesk, spaceMono, notoGujarati].map((f) => f.variable).join(" ");

export { lateFontClassNames };
