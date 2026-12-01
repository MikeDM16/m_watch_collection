/**
 * Matching text the way a collector types it, shared by the search palette and
 * the /movements filter.
 *
 * Plain substring matching missed most real queries: "hermes" against Hermès,
 * "as 1130" against "A. Schild 1130", "omega 565" when the brand and the
 * calibre sit in different fields, "calibre 5" against Tag Heuer's "Caliber 5".
 * Here both sides are normalised, every query word must start some word of the
 * entry, in any order, and a few spellings are made equivalent.
 */

/** Accents off, lowercase, punctuation to spaces: "Cortébert Cal. 573" → "cortebert cal 573". */
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[.,'’"/()\-–—:;&+#!?]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Spellings that mean the same, added to an entry that contains one of them. */
const ALIASES: [RegExp, string][] = [
  [/\ba schild\b/, "as"],
  [/\b(caliber|calibre|cal)\b/, "caliber calibre cal"],
];

/**
 * An entry's searchable text: its fields normalised and joined, plus aliases.
 * Starts with a space so every word, the first included, follows one.
 */
export function toHaystack(...parts: (string | null | undefined)[]): string {
  const text = normalize(parts.filter(Boolean).join(" "));
  const aliases = ALIASES.filter(([re]) => re.test(text)).map(([, words]) => words);
  return ` ${[text, ...aliases].join(" ")}`;
}

/** The query as normalised words. */
export function queryWords(query: string): string[] {
  return normalize(query).split(" ").filter(Boolean);
}

/** Every query word starts some word of the entry. */
export function matches(haystack: string, words: string[]): boolean {
  return words.every((word) => haystack.includes(` ${word}`));
}

/** Whether `word` appears as a whole word in a haystack. */
const hasWord = (haystack: string, word: string) => ` ${haystack} `.includes(` ${word} `);

/**
 * Higher ranks first. A query word in the name counts most, as a whole word
 * ("5" is Caliber 5) over a prefix ("5" in 573). Elsewhere in the entry only a
 * whole word counts, so "1970" puts that year before the rest of the 1970s.
 * A name that starts with the whole query gets a bonus.
 */
export function score(name: string, haystack: string, words: string[]): number {
  const n = toHaystack(name);
  let points = 0;
  for (const word of words) {
    if (hasWord(n, word)) points += 4;
    else if (n.includes(` ${word}`)) points += 3;
    else if (hasWord(haystack, word)) points += 1;
  }
  if (n.startsWith(` ${words.join(" ")}`)) points += 3;
  return points;
}
