import { mission as english } from "../en/mission";
import type { mission as EN } from "../en/mission";

/* NOT YET TRANSLATED: this file reads the English words until a translator replaces it
   (see LANGUAGES.md, step 4). `npm run lang:check` lists every file still in this state. */
export const mission: typeof EN = english;
