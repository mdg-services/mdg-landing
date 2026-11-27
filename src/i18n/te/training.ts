import { training as english } from "../en/training";
import type { training as EN } from "../en/training";

/* NOT YET TRANSLATED: this file reads the English words until a translator replaces it
   (see LANGUAGES.md, step 4). `npm run lang:check` lists every file still in this state. */
export const training: typeof EN = english;
