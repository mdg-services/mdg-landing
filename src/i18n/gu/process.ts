import { process as english } from "../en/process";
import type { process as EN } from "../en/process";

/* NOT YET TRANSLATED: this file reads the English words until a translator replaces it
   (see LANGUAGES.md, step 4). `npm run lang:check` lists every file still in this state. */
export const process: typeof EN = english;
