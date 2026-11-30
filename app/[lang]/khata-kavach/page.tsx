import type { Metadata } from "next";
import KhataKavachPage from "@/views/KhataKavachPage";
import JsonLd from "@/seo/JsonLd";
import { kkJsonLd } from "@/seo/graph";
import { siteMetadata } from "@/seo/site";
import { langParams, routeLang, type LangProps } from "@/i18n/route";

/** One page per language a reader can open (src/i18n/languages.ts); any other address is a 404 with no render. */
export const dynamicParams = false;
export function generateStaticParams() {
  return langParams();
}

/** Static, refreshed hourly: its guides list grows as pages go live (and the footer's year turns over on its own). */
export const revalidate = 3600;

export async function generateMetadata(props: LangProps): Promise<Metadata> {
  return siteMetadata(await routeLang(props), "/khata-kavach");
}

export default async function Page(props: LangProps) {
  const lang = await routeLang(props);
  return (
    <>
      <JsonLd data={kkJsonLd(lang)} />
      <KhataKavachPage lang={lang} />
    </>
  );
}
