import { guides as english } from "../en/guides";
import type { guides as EN } from "../en/guides";

/* NOT YET TRANSLATED: this file reads the English words until a translator replaces it
   (see LANGUAGES.md, step 4). `npm run lang:check` lists every file still in this state. */
export const guides: typeof EN = english;
