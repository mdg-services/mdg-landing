import { faq as english } from "../en/faq";
import type { faq as EN } from "../en/faq";

/* NOT YET TRANSLATED: this file reads the English words until a translator replaces it
   (see LANGUAGES.md, step 4). `npm run lang:check` lists every file still in this state. */
export const faq: typeof EN = english;
