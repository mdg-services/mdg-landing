import { assist as enAssist } from "../../i18n/en/assist";
import { assist as hiAssist } from "../../i18n/hi/assist";
import { assist as bnAssist } from "../../i18n/bn/assist";
import { assist as mrAssist } from "../../i18n/mr/assist";
import { assist as teAssist } from "../../i18n/te/assist";
import { assist as taAssist } from "../../i18n/ta/assist";
import { assist as guAssist } from "../../i18n/gu/assist";
import { assist as knAssist } from "../../i18n/kn/assist";
import { assist as orAssist } from "../../i18n/or/assist";
import { assist as mlAssist } from "../../i18n/ml/assist";
import { assist as paAssist } from "../../i18n/pa/assist";
import { assist as urAssist } from "../../i18n/ur/assist";
import { grievance as enGrievance } from "../../i18n/en/grievance";
import { grievance as hiGrievance } from "../../i18n/hi/grievance";
import { grievance as bnGrievance } from "../../i18n/bn/grievance";
import { grievance as mrGrievance } from "../../i18n/mr/grievance";
import { grievance as teGrievance } from "../../i18n/te/grievance";
import { grievance as taGrievance } from "../../i18n/ta/grievance";
import { grievance as guGrievance } from "../../i18n/gu/grievance";
import { grievance as knGrievance } from "../../i18n/kn/grievance";
import { grievance as orGrievance } from "../../i18n/or/grievance";
import { grievance as mlGrievance } from "../../i18n/ml/grievance";
import { grievance as paGrievance } from "../../i18n/pa/grievance";
import { grievance as urGrievance } from "../../i18n/ur/grievance";
import type { GrievanceCategory } from "../../data/content";
import type { AssistLang } from "../../types/assist";
import type { CallPhase } from "./useAssistCall";

export type AssistDict = typeof enAssist;

const ASSIST_WORDS: Record<AssistLang, AssistDict> = {
  en: enAssist,
  hi: hiAssist,
  bn: bnAssist,
  mr: mrAssist,
  te: teAssist,
  ta: taAssist,
  gu: guAssist,
  kn: knAssist,
  or: orAssist,
  ml: mlAssist,
  pa: paAssist,
  ur: urAssist,
};

const GRIEVANCE_WORDS: Record<AssistLang, typeof enGrievance> = {
  en: enGrievance,
  hi: hiGrievance,
  bn: bnGrievance,
  mr: mrGrievance,
  te: teGrievance,
  ta: taGrievance,
  gu: guGrievance,
  kn: knGrievance,
  or: orGrievance,
  ml: mlGrievance,
  pa: paGrievance,
  ur: urGrievance,
};

export function assistDict(lang: AssistLang): AssistDict {
  return ASSIST_WORDS[lang];
}

export function grievanceCategoryLabels(lang: AssistLang): Record<GrievanceCategory, string> {
  return GRIEVANCE_WORDS[lang].categories;
}

/**
 * What the call is doing, in words.
 *
 * Lives here rather than in the call strip because two places say it: the
 * strip a visitor reads, and the panel's `aria-live` region a screen reader
 * hears. They must never drift apart.
 */
export function callPhaseLabel(d: AssistDict, phase: CallPhase): string {
  switch (phase) {
    case "connecting":
      return d.call.connecting;
    case "thinking":
      return d.call.thinking;
    case "speaking":
      return d.call.speaking;
    case "ended":
      return d.call.ended;
    default:
      return d.call.listening;
  }
}
