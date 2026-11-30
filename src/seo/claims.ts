/**
 * What the apps and the support desk really speak. One place, because search engines and AI assistants read these
 * lines as facts, and they must stay true: the WEBSITE is written in every live language of src/i18n/languages.ts,
 * but the apps (Dealer's Kavach, Khata Kavach) and the help desk answer in the languages below only.
 * Change a list here only when the apps or the desk gain a language (and then also the sentences that say
 * "in Hindi and English" in src/i18n/en/ and the languages' copies: grep for them).
 */

/** BCP-47 tags of the languages the apps' screens are in. */
export const APP_LANGUAGE_TAGS = ["en-IN", "hi-IN"] as const;

/** The languages the support desk and the assistant answer in, as schema.org `availableLanguage` names. */
export const SUPPORT_DESK_LANGUAGES = ["English", "Hindi"] as const;

/** The same, as a phrase for plain text: "Hindi and English". */
export const APP_LANGUAGES_TEXT = "Hindi and English";
