import { films as english } from "../en/films";
import type { films as EN } from "../en/films";

/* NOT YET TRANSLATED: this file reads the English words until a translator replaces it
   (see LANGUAGES.md, step 4). `npm run lang:check` lists every file still in this state. */
export const films: typeof EN = english;
