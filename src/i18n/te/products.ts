import { products as english } from "../en/products";
import type { products as EN } from "../en/products";

/* NOT YET TRANSLATED: this file reads the English words until a translator replaces it
   (see LANGUAGES.md, step 4). `npm run lang:check` lists every file still in this state. */
export const products: typeof EN = english;
