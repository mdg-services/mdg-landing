import { hero as english } from "../en/hero";
import type { hero as EN } from "../en/hero";

/* NOT YET TRANSLATED: this file reads the English words until a translator replaces it
   (see LANGUAGES.md, step 4). `npm run lang:check` lists every file still in this state. */
export const hero: typeof EN = english;
