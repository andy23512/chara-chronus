import { LANGUAGES, languageSubpath } from "@/i18n/languages";
import type { Language } from "@/i18n/languages";
import { MESSAGES } from "@/i18n/messages";

interface LanguageNavProps {
  language: Language;
  /** The site's base path with a trailing slash, e.g. "/chara-chronus/". */
  base: string;
}

/** Plain links, one page per language: no script, so the site still ships none. */
export function LanguageNav({ language, base }: LanguageNavProps) {
  return (
    <nav
      aria-label={MESSAGES[language].languageNav}
      className="fixed top-3 left-3 z-50 flex gap-3 text-sm"
    >
      {LANGUAGES.map(({ id, name }) => (
        <a
          key={id}
          href={`${base}${languageSubpath(id)}`}
          lang={id}
          hrefLang={id}
          aria-current={id === language ? "page" : undefined}
          className={
            id === language
              ? "font-bold underline underline-offset-4"
              : "opacity-70 hover:opacity-100"
          }
        >
          {name}
        </a>
      ))}
    </nav>
  );
}
