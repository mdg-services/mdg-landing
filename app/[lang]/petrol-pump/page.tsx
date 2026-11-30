import type { Metadata } from "next";
import { GuideRoute, guideMetadata, releaseFor } from "@/guides/route";
import { PUMP } from "@/guides/collections";
import { langParams, routeLang, type LangProps } from "@/i18n/route";

/** One page per language a reader can open (src/i18n/languages.ts); any other address is a 404 with no render. */
export const dynamicParams = false;
export function generateStaticParams() {
  return langParams();
}

/** The Petrol pump guide's front door. Live from the first day; what it lists grows by the day. */
export const revalidate = 3600;

export async function generateMetadata(props: LangProps): Promise<Metadata> {
  return guideMetadata(PUMP, releaseFor(PUMP, await routeLang(props), "petrol-pump"));
}

export default async function Page(props: LangProps) {
  return <GuideRoute col={PUMP} release={releaseFor(PUMP, await routeLang(props), "petrol-pump")} />;
}
