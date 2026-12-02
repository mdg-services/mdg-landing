import { Noto_Naskh_Arabic } from "next/font/google";
import { inter, spaceGrotesk, spaceMono, lateFontClassNames } from "./shared";

/**
 * The Urdu page's faces: Noto Naskh Arabic is the page (`optional`), with
 * Inter for the Latin words and digits and the headings' and labels' faces from ./shared.
 * Naskh, not Nastaliq: Nastaliq's slanted, very tall lines read well in a poem but make a
 * dealer's phone screen of short lines and tables hard to scan, and its font file is far
 * larger. The font is variable (weights 400-700 in one file) and only the Arabic subset is
 * fetched. Urdu runs right to left: <html dir="rtl"> is set by RootShell from
 * `LANGUAGES.ur.dir`.
 */
export const notoNaskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  preload: false,
  display: "optional",
  variable: "--font-noto-naskh",
});

/** On <html> from the first byte: on the Urdu page Noto Naskh Arabic is the page. */
export const fontClassNames = [inter, spaceGrotesk, spaceMono, notoNaskh].map((f) => f.variable).join(" ");

export { lateFontClassNames };
