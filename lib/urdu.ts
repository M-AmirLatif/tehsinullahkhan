/**
 * Comprehensive Urdu Text Utilities
 * - Normalization for search (handling Persian/Arabic variants: ي/ی, ك/ک, ہ/ھ/ة, stripping tashkeel)
 * - Mixed text LTR wrappers for technical English terms (NASA, James Webb, E=mc²)
 * - Urdu date formatting with correct Urdu month names
 * - Word count and reading time calculation
 */

export const URDU_MONTHS = [
  "جنوری",
  "فروری",
  "مارچ",
  "اپریل",
  "مئی",
  "جون",
  "جولائی",
  "اگست",
  "ستمبر",
  "اکتوبر",
  "نومبر",
  "دسمبر",
];

/**
 * Normalizes Urdu text for search indexing and matching:
 * - Unifies arabic/persian Yeh: ي, ى, ے -> ی
 * - Unifies Kaf: ك, ک -> ک
 * - Unifies Heh: ة, ه, ھ, ہ -> ہ
 * - Strips all Arabic/Urdu diacritics (tashkeel / zer-zabar-pesh / shaddah / jazm)
 * - Removes ZWNJ (Zero Width Non-Joiner) and ZWJ
 * - Lowercases Latin text
 */
export function normalizeUrduText(text: string): string {
  if (!text) return "";

  return text
    // Replace Yeh variants
    .replace(/[\u064A\u0649\u06D2]/g, "\u06CC")
    // Replace Kaf variants
    .replace(/\u0643/g, "\u06A9")
    // Replace Heh variants
    .replace(/[\u0629\u0647\u06BE]/g, "\u06C1")
    // Replace Alef with madda/hamza to plain alef
    .replace(/[\u0622\u0623\u0625]/g, "\u0627")
    // Strip diacritics (zabar, zer, pesh, tanween, tashdeed, jazm, sukun)
    .replace(/[\u064B-\u065F\u0670]/g, "")
    // Remove ZWNJ and ZWJ
    .replace(/[\u200C\u200D]/g, "")
    // Normalize punctuation and extra spaces
    .replace(/[،,۔.]/g, " ")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Formats a Date object or ISO string into Urdu date format:
 * e.g. "25 نومبر 2026"
 */
export function formatUrduDate(dateInput: Date | string | number): string {
  try {
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) return "حال";
    const day = d.getDate();
    const month = URDU_MONTHS[d.getMonth()];
    const year = d.getFullYear();
    return `${day} ${month} ${year}`;
  } catch {
    return "";
  }
}

/**
 * Calculates estimated reading time in minutes based on ~160 Urdu words per minute
 */
export function calculateReadingTime(text: string): number {
  if (!text) return 1;
  const clean = text.replace(/<[^>]*>?/gm, "").trim();
  const words = clean.split(/\s+/).filter(Boolean).length;
  const wpm = 160;
  return Math.max(1, Math.ceil(words / wpm));
}

/**
 * Wraps Latin technical terms inside HTML text nodes only (never touching tags or attributes)
 */
export function wrapMixedTechnicalTerms(html: string): string {
  if (!html) return "";

  // Split on HTML tags: matches anything from < to >
  const parts = html.split(/(<[^>]+>)/g);

  return parts
    .map((part) => {
      // If it's a tag, return untouched
      if (part.startsWith("<") && part.endsWith(">")) {
        return part;
      }

      // Inside text, wrap Latin words/acronyms (e.g. NASA, Orion, ISS, Artemis, James Webb)
      // Must be at least 2 consecutive Latin letters or formula symbols
      return part.replace(/\b([A-Za-z][A-Za-z0-9_\-–—+=²³]{1,})\b/g, (match) => {
        return `<bdi dir="ltr" class="inline-block px-1 font-sans text-sky-700 font-medium">${match}</bdi>`;
      });
    })
    .join("");
}

/**
 * Creates clean ASCII slug from title or text
 */
export function generateAsciiSlug(text: string, fallbackId?: string): string {
  const translitMap: Record<string, string> = {
    ا: "a",
    آ: "aa",
    ب: "b",
    پ: "p",
    ت: "t",
    ٹ: "t",
    ث: "s",
    ج: "j",
    چ: "ch",
    ح: "h",
    خ: "kh",
    د: "d",
    ڈ: "d",
    ذ: "z",
    ر: "r",
    ڑ: "r",
    ز: "z",
    ژ: "zh",
    س: "s",
    ش: "sh",
    ص: "s",
    ض: "z",
    ط: "t",
    ظ: "z",
    ع: "a",
    غ: "gh",
    ف: "f",
    ق: "q",
    ک: "k",
    گ: "g",
    ل: "l",
    م: "m",
    ن: "n",
    ں: "n",
    و: "o",
    ہ: "h",
    ھ: "h",
    ء: "",
    ی: "y",
    ے: "ay",
  };

  let transliterated = "";
  for (const char of text.toLowerCase()) {
    if (translitMap[char] !== undefined) {
      transliterated += translitMap[char];
    } else if (/[a-z0-9]/.test(char)) {
      transliterated += char;
    } else if (/\s+/.test(char)) {
      transliterated += "-";
    }
  }

  const slug = transliterated
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);

  if (!slug) {
    return fallbackId ? `article-${fallbackId}` : `post-${Date.now()}`;
  }

  return slug;
}
