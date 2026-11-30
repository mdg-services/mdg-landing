import "@/index.css";
import type { Metadata, Viewport } from "next";
import RootShell from "@/shell/RootShell";
import { fontsFor } from "@/fonts";
import { routeLang, type LangProps } from "@/i18n/route";
import { SITE } from "@/seo/site";

/**
 * Every language that lives under a prefix: Hindi at /hi, Odia at /or, and any
 * language added to src/i18n/languages.ts. The same route files serve them all;
 * `lang` in the address picks the words (src/i18n/server.ts) and the faces
 * (src/fonts). An address that names no language, or a language that is not open
 * yet, is the site's 404 (`routeLang`).
 *
 * Which pages are built is each page's own `generateStaticParams` (src/i18n/route.ts
 * `langParams`, src/guides/route.tsx `langGuideParams`), not this layout's: a
 * layout list makes Next treat a route as unbuildable as soon as one language has
 * no page of it (see `langGuideParams`).
 */

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  icons: { icon: "/favicon.png", apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2C2E80",
};

export default async function LanguageLayout(props: LangProps & { children: React.ReactNode }) {
  const lang = await routeLang(props);
  const { fontClassNames, lateFontClassNames } = fontsFor(lang);
  return (
    <RootShell lang={lang} fontClassNames={fontClassNames} lateFontClassNames={lateFontClassNames}>
      {props.children}
    </RootShell>
  );
}
