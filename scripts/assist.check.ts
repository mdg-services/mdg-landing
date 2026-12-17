import assert from "node:assert/strict";
import { it } from "node:test";

import { LANGS } from "../src/i18n/languages";
import { assist as englishAssist } from "../src/i18n/en/assist";
import { grievance as englishGrievance } from "../src/i18n/en/grievance";

const digitZeroes = [
  0x30, 0x660, 0x6f0, 0x966, 0x9e6, 0xa66, 0xae6, 0xb66, 0xbe6, 0xc66, 0xce6, 0xd66, 0xff10,
];

function figures(text: string): string[] {
  const western = text.replace(/\p{Nd}/gu, (digit) => {
    const cp = digit.codePointAt(0) ?? 0;
    const zero = digitZeroes.find((value) => cp >= value && cp < value + 10);
    return zero === undefined ? digit : String(cp - zero);
  });
  return (western.match(/\p{Nd}+(?:[.,،٫٬]\p{Nd}+)*/gu) ?? []).map((number) =>
    number.replace(/[,،٬]/g, "").replace("٫", "."),
  ).sort();
}

function figuresByKey(words: unknown, key = ""): Record<string, string[]> {
  if (typeof words === "string") {
    const numbers = figures(words);
    return numbers.length > 0 ? { [key]: numbers } : {};
  }
  if (!words || typeof words !== "object") return {};
  return Object.assign({}, ...Object.entries(words).map(([name, value]) =>
    figuresByKey(value, key ? key + "." + name : name),
  ));
}

for (const lang of LANGS) {
  it(lang + " has the assistant and grievance words with matching figures", async () => {
    const [{ assist }, { grievance }] = await Promise.all([
      import("../src/i18n/" + lang + "/assist.ts"),
      import("../src/i18n/" + lang + "/grievance.ts"),
    ]);
    assert.ok(assist?.panel.greeting);
    assert.ok(grievance?.categories.other);
    assert.deepEqual(figuresByKey(assist), figuresByKey(englishAssist), lang + " assistant figures");
    assert.deepEqual(figuresByKey(grievance), figuresByKey(englishGrievance), lang + " grievance figures");
  });
}
