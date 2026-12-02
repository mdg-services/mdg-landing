import { pieces } from "../lib/docText";

/**
 * A filled line of copy with its `**bold**` and `~~strike~~` drawn (lib/docText.ts `pieces`).
 * For short lines that carry no link, such as the Kavach Shuruaat sale price: the usual price
 * struck through, then "Free". Links are written as plain text here; use a page's own
 * `Inline` where a line has one.
 */
export default function Rich({ text }: { text: string }) {
  return (
    <>
      {pieces(text).map((x, i) => {
        if (x.kind === "bold") return <strong key={i} className="font-semibold">{x.text}</strong>;
        if (x.kind === "strike") return <s key={i} className="font-normal opacity-60">{x.text}</s>;
        return <span key={i}>{x.text}</span>;
      })}
    </>
  );
}
