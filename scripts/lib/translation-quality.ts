/** Reader-facing translation defects that field-completeness checks miss. */
export function translationQualityIssue(
  text: unknown,
  sanskrit: unknown = "",
): string | undefined {
  if (text == null || String(text).trim().length < 4) return "missing translation";

  const value = String(text).trim();
  if (/^translation\s*(not available|pending|coming soon|todo|tbd)/i.test(value)) {
    return "translation placeholder";
  }
  if (/^go directly to\b/i.test(value)) return "source navigation text";
  if (/^(?:previous|next)(?: page)?:/i.test(value)) return "source navigation text";
  if (/^footnotes?(?: and references?)?[.:]?$/i.test(value)) return "footnote heading";
  if (/^the (?:bombay|calcutta) edition\b/i.test(value)) return "editorial footnote";
  if (/^for .{1,100} read .{1,100}\.?$/i.test(value)) return "editorial footnote";
  if (/^see [A-Z][^.!?]{0,100}[.!]?$/i.test(value)) return "cross-reference footnote";
  if (/^https?:\/\//i.test(value)) return "source URL";
  if (/^(?:canto|chapter|book|part)\s+[ivxlcdm\d]+\.?$/i.test(value)) {
    return "section heading";
  }
  if (
    /^(?:(?:p|pp|v|vs|mt|vol|volume|note|fn)\.?\s*)?\d+(?:[.\s:,-]+\d+){1,6}\.?$/i.test(value)
  ) {
    return "editorial citation";
  }
  if (/^[A-Z]{2,}(?:\s+[A-Z]{2,}){0,3}[.!]?$/.test(value)) {
    return "OCR gibberish";
  }
  if (/[£¤]/.test(value)) return "OCR gibberish";
  if (/<\/?[a-z][^>]*>/i.test(value)) return "HTML markup";
  if (/\uFFFD|\?{3,}/.test(value)) return "encoding corruption";

  const sourceLength = String(sanskrit ?? "").replace(/\s+/g, "").length;
  const wordCount = value.match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
  if (sourceLength > 40 && value.length < 30 && wordCount <= 3) {
    return "implausibly short for one verse";
  }
  if (value.length > 800 && sourceLength > 0 && value.length > sourceLength * 15) {
    return "implausibly long for one verse";
  }
  return undefined;
}


const ENGLISH_FUNCTION_WORDS = new Set(
  "the of and to in a is that he his her it was for with as by on be at from this who are all i you they which or not him their them have has had were o said my me thou thee thy we our your one there those these when then so into an she its upon what shall will no but also being great lord king son sons".split(" "),
);

/**
 * True for "English" that is really OCR of Hindi type read as Latin letters, or other unreadable scan output,
 * for example "RTc^crgR 3RTR RJRt IR^RRRtR RTRfeRTI". Real English, including lists of names, has function words
 * and vowels; this has neither and is full of stray symbols. Mostly-Devanagari text is never flagged.
 */
export function isOcrJunkEnglish(text: unknown): boolean {
  if (typeof text !== "string") return false;
  const value = text.replace(/&#?\w+;/g, "").trim();
  if (!value) return false;
  const devanagari = (value.match(/[ऀ-ॿ]/g) ?? []).length;
  const latin = (value.match(/[A-Za-z]/g) ?? []).length;
  if (devanagari > latin) return false;
  const words = value.match(/[A-Za-z]+/g) ?? [];
  if (words.length === 0) return false;
  const vowelless = words.filter((w) => w.length > 2 && !/[aeiouy]/i.test(w)).length;
  const symbols = (value.match(/[\^«»#<>{}|~\\$¥§®©]/g) ?? []).length;
  const odd = (value.match(/[^\x00-\x7fÀ-ſḀ-ỿ–—‘’“”…·]/g) ?? []).length;
  const score = vowelless / words.length + symbols * 0.05 + (odd / value.length) * 3;
  if (words.length < 3) return score >= 0.5;
  const functionWords = words.filter((w) => ENGLISH_FUNCTION_WORDS.has(w.toLowerCase())).length / words.length;
  return (functionWords < 0.1 && score >= 0.12) || (functionWords < 0.2 && score >= 0.3);
}

/** An English note copied from the "Sense:" lines of a scanned printed translation (repeats, OCR noise or footnotes). */
export const isScannedSenseNote = (text: unknown) => typeof text === "string" && /^\s*Sense\s*:/.test(text);
