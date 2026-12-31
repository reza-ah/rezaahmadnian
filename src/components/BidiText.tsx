/**
 * Wrap Latin/digit runs (MatrixGold, STL, 3DM, "STL / 3DM") in
 * <bdi dir="ltr"> so they never render reversed inside Persian text
 * (the classic failure: «3DM» showing as «DM3»).
 * Parentheses around a Latin run stay with the run.
 */
const LATIN_RUN =
  /(\(?[A-Za-z0-9]+(?:[.+_-][A-Za-z0-9]+)*(?:\s*[/+&]\s*[A-Za-z0-9]+(?:[.+_-][A-Za-z0-9]+)*)*\)?)/g;

export default function BidiText({ text }: { text: string }) {
  const parts = text.split(LATIN_RUN);
  return (
    <>
      {parts.map((part, i) =>
        /[A-Za-z]/.test(part) ? (
          <bdi key={i} dir="ltr">
            {part}
          </bdi>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** Persian-Indic numerals for FA counts («۲۲»), Latin for EN. */
export function localeNumber(n: number, locale: "fa" | "en"): string {
  return locale === "fa"
    ? n.toLocaleString("fa-IR", { useGrouping: false })
    : String(n);
}
