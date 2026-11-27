import { shipping as english } from "../en/shipping";
import type { shipping as EN } from "../en/shipping";

/* NOT YET TRANSLATED: this file reads the English words until a translator replaces it
   (see LANGUAGES.md, step 4). `npm run lang:check` lists every file still in this state. */
export const shipping: typeof EN = english;
