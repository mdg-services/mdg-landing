import type { Metadata } from "next";
import DocPage from "@/views/DocPage";
import { siteMetadata } from "@/seo/site";
import { langParams, routeLang, type LangProps } from "@/i18n/route";

/** One page per language a reader can open (src/i18n/languages.ts); any other address is a 404 with no render. */
export const dynamicParams = false;
export function generateStaticParams() {
  return langParams();
}

export const revalidate = 86400;

export async function generateMetadata(props: LangProps): Promise<Metadata> {
  return siteMetadata(await routeLang(props), "/refund-policy");
}

export default async function Page(props: LangProps) {
  return <DocPage lang={await routeLang(props)} route="/refund-policy" />;
}
