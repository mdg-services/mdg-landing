import { membership as english } from "../en/membership";
import type { membership as EN } from "../en/membership";

/* NOT YET TRANSLATED: this file reads the English words until a translator replaces it
   (see LANGUAGES.md, step 4). `npm run lang:check` lists every file still in this state. */
export const membership: typeof EN = english;
