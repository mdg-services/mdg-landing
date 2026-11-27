import { newPump as english } from "../en/newPump";
import type { newPump as EN } from "../en/newPump";

/* NOT YET TRANSLATED: this file reads the English words until a translator replaces it
   (see LANGUAGES.md, step 4). `npm run lang:check` lists every file still in this state. */
export const newPump: typeof EN = english;
