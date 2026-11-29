// The timeline in each language. timeline.ts stays the English original and the only place
// with the links (scripts/check-links.mjs reads it). A translation says, for every year and
// item in the same order, how the sentence reads in that language; a link is written as
// { link: n }, the n-th link of the English sentence, because the word order differs.
// test/i18n.test.tsx checks that every link is used exactly once.
import { MESSAGES } from "@/i18n/messages";
import type { Language } from "@/i18n/languages";
import { timelineData } from "./timeline";
import type { TimelineDescription, TimelineYearEntry } from "./timeline";
import ja from "./translations/ja";
import zhTW from "./translations/zh-TW";

export type TranslatedPart = string | { link: number; content?: string };

export interface TranslatedYear {
  title: string;
  items: { description: TranslatedPart[] }[];
}

export const TRANSLATIONS: Record<Exclude<Language, "en">, TranslatedYear[]> = {
  "zh-TW": zhTW,
  ja,
};

const EN_MONTHS = MESSAGES.en.months;

function translateDescription(
  original: TimelineDescription,
  parts: TranslatedPart[],
): TimelineDescription {
  const links = original.filter((part) => typeof part !== "string");
  return parts.map((part) => {
    if (typeof part === "string") return part;
    const source = links[part.link];
    if (!source || typeof source === "string") {
      throw new Error(`Translation refers to link ${part.link}, which the English sentence does not have`);
    }
    return { type: "url", url: source.url, content: part.content ?? source.content };
  });
}

/** The pages of the chronicle in a language; English is the original data itself. */
export function timelineFor(language: Language): TimelineYearEntry[] {
  if (language === "en") return timelineData;
  const translation = TRANSLATIONS[language];
  const months = MESSAGES[language].months;
  return timelineData.map((year, i) => {
    const translated = translation[i];
    return {
      ...year,
      title: translated.title,
      items: year.items.map((item, j) => {
        const month = EN_MONTHS.indexOf(item.time);
        return {
          time: month === -1 ? item.time : months[month],
          description: translateDescription(item.description, translated.items[j].description),
        };
      }),
    };
  });
}
