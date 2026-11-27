import { marquee as english } from "../en/marquee";
import type { marquee as EN } from "../en/marquee";

/* NOT YET TRANSLATED: this file reads the English words until a translator replaces it
   (see LANGUAGES.md, step 4). `npm run lang:check` lists every file still in this state. */
export const marquee: typeof EN = english;
