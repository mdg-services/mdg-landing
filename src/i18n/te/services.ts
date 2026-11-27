import { services as english } from "../en/services";
import type { services as EN } from "../en/services";

/* NOT YET TRANSLATED: this file reads the English words until a translator replaces it
   (see LANGUAGES.md, step 4). `npm run lang:check` lists every file still in this state. */
export const services: typeof EN = english;
