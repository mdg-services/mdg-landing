import { numbers as english } from "../en/numbers";
import type { numbers as EN } from "../en/numbers";

/* NOT YET TRANSLATED: this file reads the English words until a translator replaces it
   (see LANGUAGES.md, step 4). `npm run lang:check` lists every file still in this state. */
export const numbers: typeof EN = english;
