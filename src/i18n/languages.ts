export type Language = "en" | "zh-TW" | "ja";

export const DEFAULT_LANGUAGE: Language = "en";

/** `name` is shown in the language's own script, so it can be found from any language. */
export const LANGUAGES: { id: Language; name: string }[] = [
  { id: "en", name: "English" },
  { id: "zh-TW", name: "繁體中文" },
  { id: "ja", name: "日本語" },
];

export function isLanguage(value: unknown): value is Language {
  return LANGUAGES.some((language) => language.id === value);
}

/**
 * Where a language lives under the site's base: English at the root, the others in a
 * folder named after the language ("", "zh-TW/", "ja/").
 */
export function languageSubpath(language: Language): string {
  return language === DEFAULT_LANGUAGE ? "" : `${language}/`;
}
