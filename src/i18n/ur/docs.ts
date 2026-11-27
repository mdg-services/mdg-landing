import { docs as english } from "../en/docs";
import type { docs as EN } from "../en/docs";

/* NOT YET TRANSLATED: this file reads the English words until a translator replaces it
   (see LANGUAGES.md, step 4). `npm run lang:check` lists every file still in this state. */
export const docs: typeof EN = english;
