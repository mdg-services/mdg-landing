import { register as english } from "../en/register";
import type { register as EN } from "../en/register";

/* NOT YET TRANSLATED: this file reads the English words until a translator replaces it
   (see LANGUAGES.md, step 4). `npm run lang:check` lists every file still in this state. */
export const register: typeof EN = english;
