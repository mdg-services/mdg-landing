import { about as english } from "../en/about";
import type { about as EN } from "../en/about";

/* NOT YET TRANSLATED: this file reads the English words until a translator replaces it
   (see LANGUAGES.md, step 4). `npm run lang:check` lists every file still in this state. */
export const about: typeof EN = english;
