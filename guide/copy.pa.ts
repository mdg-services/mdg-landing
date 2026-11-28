/**
 * Every fixed word on a guide page, in Punjabi (Gurmukhi): the chrome around the content,
 * the notice, the disclaimer, the topic cards and the Dealer Kavach box.
 *
 * It says exactly what the English says (see copy.ts); the legal points are not
 * softened or added to. The Dealer Kavach app works in Hindi and English only
 * today, so the box says that and does not claim Punjabi.
 */
import type { MdgCopy } from "./copy-types.ts";
import { CIN, COMPANY, EMAIL, TOLL_FREE } from "./copy.js";

const ui: Record<string, string> = {
  locale: "pa_IN",
  brand: "MDG Services",
  guide: "ਗਾਈਡ",
  home: "ਹੋਮ",
  register: "Dealer Kavach app ਲਓ",
  call: `${TOLL_FREE.display} ’ਤੇ ਕਾਲ ਕਰੋ`,
  other: "ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਪੜ੍ਹੋ",
  shortAnswer: "ਛੋਟਾ ਜਵਾਬ",
  inSection: "ਇਸ ਹਿੱਸੇ ਦੇ ਪੰਨੇ",
  related: "ਇਸ ਨਾਲ ਜੁੜੇ ਪੰਨੇ",
  faq: "dealer ਵੱਲੋਂ ਪੁੱਛੇ ਜਾਂਦੇ ਸਵਾਲ",
  watch: "ਇੱਕ ਮਿੰਟ ਦੀ ਸਮਝਾਉਣ ਵਾਲੀ ਵੀਡੀਓ ਵੇਖੋ",
  video: "ਵੀਡੀਓ",
  topics: "ਵਿਸ਼ੇ",
  tools: "ਟੂਲ",
  toolsAndReference: "ਟੂਲ ਤੇ ਹਵਾਲਾ",
  pages: "ਪੰਨੇ",
  page: "ਪੰਨਾ",
  checked: "Marketing Discipline Guidelines 2024 (Ver. 1, 24.10.2024 ਤੋਂ ਲਾਗੂ) ਨਾਲ ਮਿਲਾ ਕੇ ਜਾਂਚਿਆ ਗਿਆ:",
  published: "MDG Services ਵੱਲੋਂ ਪ੍ਰਕਾਸ਼ਿਤ, ਤਾਰੀਖ਼:",
  officialTitle: "ਅਧਿਕਾਰਤ ਪਾਠ ਪੜ੍ਹੋ",
  officialBpcl: "Marketing Discipline Guidelines 2024 (Bharat Petroleum ਦੀ ਵੈੱਬਸਾਈਟ ’ਤੇ PDF)",
  officialAlso: "iocl.com ’ਤੇ ਵੀ ਪ੍ਰਕਾਸ਼ਿਤ ਹੈ",
  ctaTitle: "Dealer Kavach ਬਾਰੇ (ਇਸ਼ਤਿਹਾਰ)",
  cta: "Dealer Kavach, MDG Services ਦੀ ਇੱਕ app ਹੈ ਜੋ ਤੁਹਾਡੇ outlet ਦੇ ਦਸਤਾਵੇਜ਼ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ, ਨਵਿਆਉਣ, ਜਾਂਚ ਤੇ ਰੋਜ਼ ਦੀ report ਦਾ ਹਿਸਾਬ ਰੱਖਦੀ ਹੈ ਅਤੇ ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਤੋਂ ਪਹਿਲਾਂ ਯਾਦ ਕਰਵਾਉਂਦੀ ਹੈ, ਹਿੰਦੀ ਤੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ।",
  disclaimerLink: "ਪੂਰਾ ਡਿਸਕਲੇਮਰ",
  privacy: "ਪਰਦੇਦਾਰੀ",
  updates: "ਤਾਜ਼ਾ ਤਬਦੀਲੀਆਂ ਤੇ ਅਧਿਕਾਰਤ PDF",
  company: `MDG Services, ${COMPANY} ਦਾ ਇੱਕ ਬ੍ਰਾਂਡ ਹੈ, ਜੋ ਭਾਰਤ ਵਿੱਚ ਦਰਜ ਹੋਈ ਕੰਪਨੀ ਹੈ (CIN ${CIN})।`,
  report: "ਗ਼ਲਤੀ ਦੱਸੋ ਜਾਂ ਕਾਨੂੰਨੀ ਨੋਟਿਸ ਭੇਜੋ",
  english: "ਅੰਗਰੇਜ਼ੀ",
};

/** The notice at the top of every page. */
const notice =
  "Marketing Discipline Guidelines 2024 (MDG 2024) ਤੇਲ ਕੰਪਨੀਆਂ ਦੇ ਆਪਣੇ dealer ਲਈ ਨਿਯਮ ਹਨ, ਜੋ dealership ਇਕਰਾਰਨਾਮੇ ਰਾਹੀਂ dealer ’ਤੇ ਲਾਗੂ ਹੁੰਦੇ ਹਨ। ਇਹ ਪੰਨਾ MDG Services (VRUOOM Private Limited ਦਾ ਬ੍ਰਾਂਡ) ਵੱਲੋਂ ਸੌਖੀ ਭਾਸ਼ਾ ਵਿੱਚ ਦਿੱਤੀ ਗਈ ਵਿਆਖਿਆ ਹੈ। ਇਹ ਅਧਿਕਾਰਤ ਪਾਠ ਨਹੀਂ ਹੈ, ਅਤੇ IndianOil, BPCL, HPCL ਜਾਂ ਕਿਸੇ ਸਰਕਾਰੀ ਸੰਸਥਾ ਨਾਲ ਇਸ ਦਾ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ ਹੈ ਅਤੇ ਇਸ ਨੂੰ ਇਨ੍ਹਾਂ ਦੀ ਮਨਜ਼ੂਰੀ ਵੀ ਨਹੀਂ ਮਿਲੀ, ਇਸ ਲਈ ਕੋਈ ਵੀ ਕਦਮ ਚੁੱਕਣ ਤੋਂ ਪਹਿਲਾਂ ਤੇਲ ਕੰਪਨੀਆਂ ਦੀਆਂ ਆਪਣੀਆਂ ਵੈੱਬਸਾਈਟਾਂ ’ਤੇ ਤਾਜ਼ਾ ਹਦਾਇਤਾਂ ਤੇ ਸਰਕੂਲਰ ਵੇਖੋ ਅਤੇ ਆਪਣੀ ਤੇਲ ਕੰਪਨੀ ਦੇ ਅਫ਼ਸਰ ਤੋਂ ਪੁੱਛ ਲਓ।";

/** The full disclaimer. [heading, text] pairs, in the same order as the English. */
const disclaimer: [string, string][] = [
  ["ਇਸ ਪੰਨੇ ਬਾਰੇ", `ਇਹ ਪੰਨਾ MDG Services (${COMPANY} ਦਾ ਇੱਕ ਬ੍ਰਾਂਡ; CIN: ${CIN}) ਵੱਲੋਂ ਸੌਖੀ ਭਾਸ਼ਾ ਵਿੱਚ ਪ੍ਰਕਾਸ਼ਿਤ ਕੀਤੀ ਗਈ ਵਿਆਖਿਆ ਹੈ। ਇਹ ਆਮ ਜਾਣਕਾਰੀ ਹੈ, ਜੋ ਮੁਫ਼ਤ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ। ਇਹ ਕਿਸੇ ਵੀ ਨਿਯਮ ਦਾ ਅਧਿਕਾਰਤ ਪਾਠ ਨਹੀਂ ਹੈ।`],
  ["ਤੇਲ ਕੰਪਨੀਆਂ ਜਾਂ ਸਰਕਾਰ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ", `MDG Services ਇੱਕ ਨਿੱਜੀ ਕੰਪਨੀ ਹੈ। ਇਸ ਦਾ Indian Oil Corporation Limited (IndianOil), Bharat Petroleum Corporation Limited (BPCL), Hindustan Petroleum Corporation Limited (HPCL) ਜਾਂ ਕਿਸੇ ਸਰਕਾਰੀ ਸੰਸਥਾ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ ਹੈ, ਨਾ ਹੀ ਇਸ ਨੂੰ ਇਨ੍ਹਾਂ ਦੀ ਮਨਜ਼ੂਰੀ ਜਾਂ ਹਮਾਇਤ ਮਿਲੀ ਹੈ, ਅਤੇ ਨਾ ਹੀ ਇਹ ਇਨ੍ਹਾਂ ਵੱਲੋਂ ਕੰਮ ਕਰਦੀ ਹੈ। ਸਾਡੇ ਨਾਮ ਦੇ ਅੱਖਰ “MDG” ਉਹੀ ਹਨ ਜੋ ਤੇਲ ਕੰਪਨੀਆਂ ਆਪਣੀਆਂ Marketing Discipline Guidelines ਲਈ ਵਰਤਦੀਆਂ ਹਨ। ਇਸ ਦਾ ਮਤਲਬ ਇਨ੍ਹਾਂ ਨਾਲ ਕਿਸੇ ਤਰ੍ਹਾਂ ਦਾ ਜੋੜ ਨਹੀਂ ਹੈ।`],
  ["ਨਾਮ ਤੇ ਨਿਸ਼ਾਨ", "IndianOil, BPCL, HPCL ਅਤੇ ਇਨ੍ਹਾਂ ਦੇ ਦਸਤਾਵੇਜ਼ਾਂ ਦੇ ਨਾਮ ਇਨ੍ਹਾਂ ਦੇ ਆਪਣੇ ਮਾਲਕਾਂ ਦੇ ਹਨ। ਅਸੀਂ ਇਨ੍ਹਾਂ ਨੂੰ ਸਿਰਫ਼ ਇਹ ਦੱਸਣ ਲਈ ਲਿਖਦੇ ਹਾਂ ਕਿ ਅਸੀਂ ਕਿਸ ਦੇ ਨਿਯਮ ਸਮਝਾ ਰਹੇ ਹਾਂ।"],
  ["ਅਧਿਕਾਰਤ ਸਰੋਤ ਵੇਖੋ", "Marketing Discipline Guidelines 2024 (Ver. 1, 24.10.2024 ਤੋਂ ਲਾਗੂ) ਅਤੇ ਇਨ੍ਹਾਂ ਨਾਲ ਜੁੜੇ ਸਰਕੂਲਰ ਤੇਲ ਕੰਪਨੀਆਂ ਜਾਰੀ ਕਰਦੀਆਂ ਹਨ। ਨਿਯਮ, ਰਕਮਾਂ ਅਤੇ ਤਾਰੀਖ਼ਾਂ ਬਦਲ ਸਕਦੀਆਂ ਹਨ, ਅਤੇ ਸੋਧਾਂ ਕਈ ਵਾਰ ਸਿੱਧੀਆਂ dealer ਨੂੰ ਭੇਜੀਆਂ ਜਾਂਦੀਆਂ ਹਨ, ਜਨਤਕ ਨਹੀਂ ਹੁੰਦੀਆਂ। ਕੋਈ ਵੀ ਕਦਮ ਚੁੱਕਣ ਤੋਂ ਪਹਿਲਾਂ ਤੇਲ ਕੰਪਨੀਆਂ ਦੀਆਂ ਆਪਣੀਆਂ ਵੈੱਬਸਾਈਟਾਂ (iocl.com, bharatpetroleum.in, hindustanpetroleum.com) ’ਤੇ ਤਾਜ਼ਾ ਦਸਤਾਵੇਜ਼ ਪੜ੍ਹੋ ਅਤੇ ਆਪਣੀ ਤੇਲ ਕੰਪਨੀ ਦੇ ਅਫ਼ਸਰ ਤੋਂ ਪੁੱਛੋ। ਜੇ ਇਸ ਪੰਨੇ ਅਤੇ ਅਧਿਕਾਰਤ ਦਸਤਾਵੇਜ਼ ਵਿੱਚ ਫ਼ਰਕ ਹੋਵੇ, ਤਾਂ ਅਧਿਕਾਰਤ ਦਸਤਾਵੇਜ਼ ਦੀ ਗੱਲ ਹੀ ਮੰਨੋ।"],
  ["ਰਕਮਾਂ ਦਾ ਮਤਲਬ", "ਹਦਾਇਤਾਂ ਵਿੱਚ ਦਿੱਤੀਆਂ ਰਕਮਾਂ ਘੱਟੋ-ਘੱਟ ਕਾਰਵਾਈ ਹਨ। ਤੇਲ ਕੰਪਨੀ ਇਸ ਤੋਂ ਵੱਧ ਕਾਰਵਾਈ ਵੀ ਕਰ ਸਕਦੀ ਹੈ, ਇੱਥੋਂ ਤੱਕ ਕਿ dealership ਰੱਦ ਕਰ ਸਕਦੀ ਹੈ। ਇਸ ਲਈ ਇੱਥੇ ਦਿਖਾਈ ਗਈ ਕਿਸੇ ਵੀ ਰਕਮ ਨੂੰ ਆਪਣਾ ਪੂਰਾ ਜੋਖ਼ਮ ਨਾ ਸਮਝੋ।"],
  ["ਅਦਾਲਤ ਤੇ ਸੰਸਦ ਦੀਆਂ ਗੱਲਾਂ", "ਜਿੱਥੇ ਅਸੀਂ ਕਿਸੇ ਅਦਾਲਤ ਦੇ ਹੁਕਮ ਜਾਂ ਸੰਸਦ ਵਿੱਚ ਕਹੀ ਗਈ ਗੱਲ ਦਾ ਜ਼ਿਕਰ ਕੀਤਾ ਹੈ, ਉੱਥੇ ਅਸੀਂ ਸਿਰਫ਼ ਇਹ ਦੱਸਦੇ ਹਾਂ ਕਿ ਦਿੱਤੀ ਗਈ ਤਾਰੀਖ਼ ’ਤੇ ਕੀ ਕਿਹਾ ਗਿਆ ਸੀ। ਇਹ ਤੁਹਾਡੇ outlet ਦਾ ਨਿਯਮ ਨਹੀਂ ਹੈ, ਅਤੇ ਉਦੋਂ ਤੋਂ ਸਥਿਤੀ ਬਦਲ ਵੀ ਸਕਦੀ ਹੈ। ਤੁਹਾਡਾ dealership ਇਕਰਾਰਨਾਮਾ ਅਤੇ ਤੇਲ ਕੰਪਨੀ ਦੀਆਂ ਤਾਜ਼ਾ ਹਦਾਇਤਾਂ ਹੀ ਫ਼ੈਸਲਾ ਕਰਦੀਆਂ ਹਨ।"],
  ["ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ", "ਇਹ ਆਮ ਜਾਣਕਾਰੀ ਹੈ, ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ। ਆਪਣੇ ਨੋਟਿਸ, ਜਵਾਬ ਜਾਂ ਅਪੀਲ ਲਈ ਕਿਸੇ ਵਕੀਲ ਜਾਂ ਆਪਣੀ ਤੇਲ ਕੰਪਨੀ ਨਾਲ ਗੱਲ ਕਰੋ। ਉਦਾਹਰਣਾਂ ਵਿੱਚ outlet ਕਾਲਪਨਿਕ ਹਨ।"],
  ["ਆਖ਼ਰੀ ਜਾਂਚ", `ਪੰਨੇ ’ਤੇ “ਜਾਂਚਿਆ ਗਿਆ” ਨਾਲ ਲਿਖੀ ਤਾਰੀਖ਼ ਉਹ ਦਿਨ ਹੈ ਜਦੋਂ ਅਸੀਂ ਇਸ ਪੰਨੇ ਨੂੰ ਅਧਿਕਾਰਤ ਦਸਤਾਵੇਜ਼ਾਂ ਨਾਲ ਆਖ਼ਰੀ ਵਾਰ ਮਿਲਾਇਆ ਸੀ। ਇਹ ਇਸ ਗੱਲ ਦਾ ਵਾਅਦਾ ਨਹੀਂ ਹੈ ਕਿ ਉਸ ਤੋਂ ਬਾਅਦ ਕੁਝ ਨਹੀਂ ਬਦਲਿਆ।`],
  ["ਗ਼ਲਤੀ ਦੱਸੋ ਜਾਂ ਕਾਨੂੰਨੀ ਨੋਟਿਸ ਭੇਜੋ", `ਜੇ ਤੁਹਾਨੂੰ ਕੋਈ ਗ਼ਲਤੀ ਦਿਸੇ, ਜਾਂ ਸਾਨੂੰ ਕੋਈ ਨੋਟਿਸ ਭੇਜਣਾ ਹੋਵੇ, ਤਾਂ ${EMAIL} ’ਤੇ ਲਿਖੋ। ਅਸੀਂ ਹਰ ਸੁਨੇਹਾ ਪੜ੍ਹਦੇ ਹਾਂ, ਉਸ ਦੀ ਜਾਂਚ ਕਰਦੇ ਹਾਂ, ਅਤੇ ਪੰਨੇ ਨੂੰ ਠੀਕ ਕਰ ਦਿੰਦੇ ਹਾਂ ਜਾਂ ਹਟਾ ਦਿੰਦੇ ਹਾਂ।`],
  ["ਸਾਡੀ ਜ਼ਿੰਮੇਵਾਰੀ ਦੀ ਹੱਦ", `ਅਸੀਂ ਇਸ ਪੰਨੇ ਨੂੰ ਸਹੀ ਰੱਖਣ ਲਈ ਵਾਜਬ ਸਾਵਧਾਨੀ ਵਰਤਦੇ ਹਾਂ। ਕਾਨੂੰਨ ਜਿੰਨੀ ਇਜਾਜ਼ਤ ਦਿੰਦਾ ਹੈ, ਉਸ ਹੱਦ ਤੱਕ MDG Services ਅਤੇ ${COMPANY} ਅਧਿਕਾਰਤ ਦਸਤਾਵੇਜ਼ ਵੇਖਣ ਦੀ ਥਾਂ ਸਿਰਫ਼ ਇਸ ਪੰਨੇ ’ਤੇ ਭਰੋਸਾ ਕਰਨ ਨਾਲ ਹੋਏ ਨੁਕਸਾਨ ਲਈ ਜ਼ਿੰਮੇਵਾਰ ਨਹੀਂ ਹਨ। ਇਹ ਉਨ੍ਹਾਂ ਗੱਲਾਂ ਨੂੰ ਸੀਮਤ ਨਹੀਂ ਕਰਦਾ ਜਿਨ੍ਹਾਂ ਨੂੰ ਸੀਮਤ ਕਰਨ ਦੀ ਕਾਨੂੰਨ ਸਾਨੂੰ ਇਜਾਜ਼ਤ ਨਹੀਂ ਦਿੰਦਾ, ਜਿਵੇਂ ਧੋਖਾਧੜੀ ਲਈ ਜ਼ਿੰਮੇਵਾਰੀ, ਜਾਂ ਅਜਿਹੀ ਗ਼ਲਤੀ ਲਈ ਜ਼ਿੰਮੇਵਾਰੀ ਜਿਸ ਬਾਰੇ ਸਾਨੂੰ ਪਤਾ ਸੀ ਅਤੇ ਅਸੀਂ ਉਸ ਨੂੰ ਠੀਕ ਨਹੀਂ ਕੀਤਾ। ਤੁਹਾਡੇ ਕਾਨੂੰਨੀ ਹੱਕਾਂ ’ਤੇ ਇਸ ਦਾ ਕੋਈ ਅਸਰ ਨਹੀਂ ਪੈਂਦਾ।`],
  ["ਇਸ਼ਤਿਹਾਰ", `“Dealer Kavach ਬਾਰੇ” ਸਿਰਲੇਖ ਵਾਲਾ ਡੱਬਾ ਅਤੇ Kavach Shuruaat ਬਾਰੇ “ਇਸ਼ਤਿਹਾਰ” ਲਿਖਿਆ ਹਿੱਸਾ MDG Services ਦੀਆਂ ਪੈਸੇ ਲੈ ਕੇ ਦਿੱਤੀਆਂ ਜਾਂਦੀਆਂ ਸੇਵਾਵਾਂ ਦੇ ਇਸ਼ਤਿਹਾਰ ਹਨ। ਇਹ ਵਿਆਖਿਆ ਮੁਫ਼ਤ ਹੈ ਅਤੇ ਇਸ ਨੂੰ ਪੜ੍ਹਨ ਲਈ ਸਾਈਨ-ਅੱਪ ਜਾਂ ਕੁਝ ਖ਼ਰੀਦਣ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।`],
  ["ਪੰਜਾਬੀ ਪੰਨੇ", "ਪੰਜਾਬੀ ਪੰਨੇ ਸੌਖੇ ਪੜ੍ਹਨ ਲਈ ਲਿਖੇ ਗਏ ਹਨ। ਜੇ ਕਿਸੇ ਪੰਜਾਬੀ ਪੰਨੇ ਅਤੇ ਅਧਿਕਾਰਤ ਅੰਗਰੇਜ਼ੀ ਦਸਤਾਵੇਜ਼ ਵਿੱਚ ਫ਼ਰਕ ਹੋਵੇ, ਤਾਂ ਅਧਿਕਾਰਤ ਅੰਗਰੇਜ਼ੀ ਦਸਤਾਵੇਜ਼ ਦੀ ਗੱਲ ਹੀ ਮੰਨੋ।"],
];

/** One short line for each topic's card on the guides hub. */
const blurb: Record<string, string> = {
  penalties: "ਬਹੁਤ ਗੰਭੀਰ, ਵੱਡੀਆਂ ਤੇ ਛੋਟੀਆਂ ਬੇਨਿਯਮੀਆਂ, ਅਤੇ ਵਿਕਰੀ ਬੰਦ ਹੋਣ ਦੇ ਮੁੱਖ ਤਰੀਕੇ।",
  inspection: "ਪੰਪ ਦੀ ਜਾਂਚ ਕੌਣ ਕਰ ਸਕਦਾ ਹੈ, ਦੌਰੇ ਵਿੱਚ ਕੀ ਕੁਝ ਆਉਂਦਾ ਹੈ, ਅਤੇ ਜਾਂਚ ਦੇ ਨਤੀਜੇ ਤੋਂ ਬਾਅਦ ਕੀ ਹੁੰਦਾ ਹੈ।",
  density: "15°C ’ਤੇ density: ਕਦੋਂ ਮਾਪਣੀ ਹੈ, density register ਅਤੇ density ਬੋਰਡ।",
  stock: "tank stock ਦੀ 4% ਹੱਦ, ਬਾਕੀ ਮਨਜ਼ੂਰ ਘਾਟਾਂ, ਅਤੇ ਹੱਦ ਤੋਂ ਪਾਰ ਹੋਣ ’ਤੇ ਕਾਰਵਾਈ।",
  quantity: "seal, nozzle ਦੀ ਜਾਂਚ, 5 litre ਦਾ ਮਾਪ ਅਤੇ ਤੇਲ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਜ਼ੀਰੋ।",
  tanker: "invoice ਮਿਲਾਉਣ ਤੋਂ ਲੈ ਕੇ density ਲਿਖਣ ਤੱਕ 14 ਕਦਮ।",
  sampling: "ਤਿੰਨ sample, ਹਰ ਇੱਕ ਕੌਣ ਲੈਂਦਾ ਤੇ ਰੱਖਦਾ ਹੈ, ਅਤੇ ਕਿੰਨੇ ਦਿਨ।",
  service: "ਹਵਾ, ਟਾਇਲਟ, ਫ਼ੋਨ, ਫਸਟ ਏਡ ਬਾਕਸ, ਪੀਣ ਵਾਲਾ ਪਾਣੀ ਅਤੇ ਸ਼ਿਕਾਇਤ ਕਿਤਾਬ।",
  automation: "ਆਟੋਮੇਸ਼ਨ ਵਾਲੇ outlet ’ਤੇ ਖ਼ਰਾਬੀ ਦੀ report ਦੇਣਾ ਅਤੇ ਹੱਥੀਂ ਚਲਾਉਣ ਦੇ ਢੰਗ ਲਈ ਲਿਖਤੀ ਮਨਜ਼ੂਰੀ।",
  company: "MDG 2024 ਤੇਲ ਕੰਪਨੀ ਲਈ ਕੀ ਲਾਜ਼ਮੀ ਕਰਦਾ ਹੈ: ਡਿਪੂ ਦੀ ਜਾਂਚ ਤੋਂ ਲੈ ਕੇ ਸਿਖਲਾਈ ਤੱਕ।",
  sko: "PDS ਮਿੱਟੀ ਦੇ ਤੇਲ (SKO) ਦੇ ਥੋਕ dealer ਦੇ ਫ਼ਰਜ਼, ਬੇਨਿਯਮੀਆਂ ਅਤੇ ਕਾਰਵਾਈ।",
};

/** The name of each topic (pillar of guide/inventory.ts) in Punjabi. */
const pillarNames: Record<string, string> = {
  hub: "ਗਾਈਡ",
  penalties: "ਕਾਰਵਾਈ",
  inspection: "ਜਾਂਚ ਤੇ ਨੋਟਿਸ",
  density: "density ਤੇ ਗੁਣਵੱਤਾ",
  stock: "stock ਦਾ ਫ਼ਰਕ",
  quantity: "meter ਤੇ seal",
  tanker: "tanker ਦਾ ਤੇਲ ਲੈਣਾ",
  sampling: "sample ਤੇ lab",
  service: "ਗਾਹਕਾਂ ਦੀਆਂ ਸਹੂਲਤਾਂ",
  automation: "ਆਟੋਮੇਸ਼ਨ ਵਾਲੇ outlet",
  company: "ਤੇਲ ਕੰਪਨੀ ਦੇ ਫ਼ਰਜ਼",
  sko: "ਮਿੱਟੀ ਦੇ ਤੇਲ ਦੇ dealer",
  tools: "ਟੂਲ",
};

/** The block of links to the petrol pump guide (same four paths as PUMP_CROSS). */
const pumpCross: MdgCopy["pumpCross"] = {
  heading: "MDG Services ਵੱਲੋਂ ਹੋਰ: ਪੈਟਰੋਲ ਪੰਪ ਗਾਈਡ",
  cards: [
    { path: "/petrol-pump/", title: "ਭਾਰਤ ਲਈ ਪੈਟਰੋਲ ਪੰਪ ਗਾਈਡ", description: "ਪੰਪ ਖੋਲ੍ਹਣਾ, ਲਾਇਸੈਂਸ ਲੈਣਾ ਅਤੇ ਚਲਾਉਣਾ: ਨੌਂ ਵਿਸ਼ੇ, ਹਰ ਤੱਥ ਨਾਲ ਅਧਿਕਾਰਤ ਸਰੋਤ ਅਤੇ ਤਾਰੀਖ਼।" },
    { path: "/petrol-pump/dealership/", title: "ਭਾਰਤ ਵਿੱਚ ਪੈਟਰੋਲ ਪੰਪ ਕਿਵੇਂ ਖੋਲ੍ਹਿਆ ਜਾਵੇ", description: "ਤੇਲ ਕੰਪਨੀਆਂ ਰਾਹੀਂ ਰਸਤਾ: ਅਰਜ਼ੀ ਕੌਣ ਦੇ ਸਕਦਾ ਹੈ ਅਤੇ dealer ਕਿਵੇਂ ਚੁਣਿਆ ਜਾਂਦਾ ਹੈ।" },
    { path: "/petrol-pump/licences/", title: "ਪੈਟਰੋਲ ਪੰਪ ਲਈ ਲੋੜੀਂਦੇ ਲਾਇਸੈਂਸ ਤੇ NOC", description: "PESO, ਪ੍ਰਦੂਸ਼ਣ ਦੀ ਮਨਜ਼ੂਰੀ, ਫਾਇਰ ਬ੍ਰਿਗੇਡ ਵਿਭਾਗ ਦੀ ਮਨਜ਼ੂਰੀ ਤੇ ਹੋਰ, ਅਤੇ ਹਰ ਇੱਕ ਕੌਣ ਦਿੰਦਾ ਹੈ।" },
    { path: "/petrol-pump/equipment/", title: "ਪੈਟਰੋਲ ਪੰਪ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ: tank ਤੇ dispenser", description: "tank, dispenser, nozzle ਅਤੇ ਭਾਫ਼ ਮੁੜ ਹਾਸਲ ਕਰਨ ਵਾਲਾ ਸਿਸਟਮ, ਅਤੇ ਹਰ ਇੱਕ ਦੀ ਜਾਂਚ ਕਿਵੇਂ ਹੁੰਦੀ ਹੈ।" },
  ],
};

/** The title of each explainer video card, keyed like VIDEOS in inventory.ts. */
const videos: Record<string, string> = {
  "gen-daily-books": "ਸਵੇਰੇ 10 ਵਜੇ ਤੱਕ ਤਿੰਨ ਕਿਤਾਬਾਂ",
  "gen-density-15": "invoice ਵਾਲੀ density",
  "gen-stock-variation": "ਦੋ ਮਨਜ਼ੂਰ ਘਾਟਾਂ, ਇੱਕ ਨਹੀਂ",
  "gen-plus-vs-minus": "ਵਾਧਾ ਤੇ ਘਾਟਾ",
  "gen-inspection-window": "ਗਿਣਤੀ ਫਿਰ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ",
  "gen-cumulative-column": "ਇਸ ਮਹੀਨੇ ਦੀ ਵਿਕਰੀ",
  "gen-tanker-day": "tanker ਕਿਸ ਦਿਨ ਵਿੱਚ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ?",
  "gen-testing-litres": "ਟੈਸਟ ਦੇ litre",
  "gen-du-seals": "seal ਤੇ ਸਰਟੀਫਿਕੇਟ",
  "gen-prove-the-meter": "ਪਰਚੀ ਨਾਲ ਸਾਬਤ ਕਰੋ",
  "gen-decantation": "tanker ਤੋਂ ਤੇਲ ਠੀਕ ਤਰ੍ਹਾਂ ਉਤਾਰੋ",
  "gen-dip-settle": "tank ਨੂੰ ਟਿਕਣ ਦਿਓ",
  "gen-invoice-vs-decant": "invoice ਵਾਲੇ litre, dip ਵਾਲੇ litre",
  "gen-water-dip": "ਪਾਣੀ ਦੀ dip",
  "gen-wall-papers": "ਕਿਤਾਬਾਂ ਤੋਂ ਪਹਿਲਾਂ ਕੰਧ",
};

export const COPY_MDG: MdgCopy = { ui, notice, disclaimer, blurb, pillarNames, pumpCross, videos };
