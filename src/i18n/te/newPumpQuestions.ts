import { newPumpQuestions as english } from "../en/newPumpQuestions";
import type { newPumpQuestions as EN } from "../en/newPumpQuestions";

/* NOT YET TRANSLATED: this file reads the English words until a translator replaces it
   (see LANGUAGES.md, step 4). `npm run lang:check` lists every file still in this state. */
export const newPumpQuestions: typeof EN = english;
