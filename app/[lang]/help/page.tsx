import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HelpHub from "@/help/HelpHub";
import { helpHubMetadata } from "@/help/meta";
import { HELP_LANG } from "@/help/model";
import { routeLang, type LangProps } from "@/i18n/route";

/** The help pages are written in Hindi only: any other language's address is a 404 with no render. */
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ lang: HELP_LANG }];
}

async function hindiOnly(props: LangProps): Promise<void> {
  if ((await routeLang(props)) !== HELP_LANG) notFound();
}

export async function generateMetadata(props: LangProps): Promise<Metadata> {
  await hindiOnly(props);
  return helpHubMetadata();
}

export default async function Page(props: LangProps) {
  await hindiOnly(props);
  return <HelpHub />;
}
