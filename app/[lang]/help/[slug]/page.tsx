import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HelpPage from "@/help/HelpPage";
import { helpMetadata } from "@/help/meta";
import { HELP_LANG, helpBySlug, helpSlugs } from "@/help/model";
import { routeLang, type LangProps } from "@/i18n/route";

/** One page per video in src/help/videos.json, in Hindi only: any other address is a 404 with no render. */
export const dynamicParams = false;
export function generateStaticParams() {
  return helpSlugs().map((slug) => ({ lang: HELP_LANG, slug }));
}

type Props = LangProps & { params: Promise<{ lang: string; slug: string }> };

async function videoFor(props: Props) {
  if ((await routeLang(props)) !== HELP_LANG) notFound();
  const v = helpBySlug((await props.params).slug);
  if (!v) notFound();
  return v;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return helpMetadata(await videoFor(props));
}

export default async function Page(props: Props) {
  return <HelpPage video={await videoFor(props)} />;
}
