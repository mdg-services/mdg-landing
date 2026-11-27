import { pricing as english } from "../en/pricing";
import type { pricing as EN } from "../en/pricing";

/* NOT YET TRANSLATED: this file reads the English words until a translator replaces it
   (see LANGUAGES.md, step 4). `npm run lang:check` lists every file still in this state. */
export const pricing: typeof EN = english;
