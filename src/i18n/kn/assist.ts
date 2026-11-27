import { assist as english } from "../en/assist";
import type { assist as EN } from "../en/assist";

/* NOT YET TRANSLATED: this file reads the English words until a translator replaces it
   (see LANGUAGES.md, step 4). `npm run lang:check` lists every file still in this state. */
export const assist: typeof EN = english;
