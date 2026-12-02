import { Noto_Sans_Kannada } from "next/font/google";
import { inter, spaceGrotesk, spaceMono, lateFontClassNames } from "./shared";

/**
 * The Kannada page's faces: Noto Sans Kannada is the page (`optional`,
 * so nothing in the body text moves when the file lands late), with Inter for the Latin
 * words and digits and the headings' and labels' faces from ./shared. The font is variable,
 * so one file holds every weight the page asks for, and only its own script's subset is
 * fetched.
 */
export const notoKannada = Noto_Sans_Kannada({
  subsets: ["kannada"],
  preload: false,
  display: "optional",
  variable: "--font-noto-kannada",
});

/** On <html> from the first byte: on the Kannada page Noto Sans Kannada is the page. */
export const fontClassNames = [inter, spaceGrotesk, spaceMono, notoKannada].map((f) => f.variable).join(" ");

export { lateFontClassNames };
