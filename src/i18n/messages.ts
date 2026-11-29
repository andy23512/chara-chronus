import type { Language } from "./languages";
import en from "./messages/en";
import ja from "./messages/ja";
import zhTW from "./messages/zh-TW";

/** Every text of the site except the timeline itself (see src/data), in one language. */
export interface Messages {
  pageTitle: string;
  pageDescription: string;
  ogImageAlt: string;
  /** For og:locale, e.g. "zh_TW". */
  ogLocale: string;
  /** The three lines under the site name. */
  tagline: readonly [string, string, string];
  disclaimer: string;
  ribbon: string;
  languageNav: string;
  /** January first; what the timeline shows in front of an item. */
  months: readonly string[];
}

export const MESSAGES: Record<Language, Messages> = {
  en,
  "zh-TW": zhTW,
  ja,
};
