import { DEFAULT_LANGUAGE } from "@/i18n/languages";
import type { Language } from "@/i18n/languages";
import { MESSAGES } from "@/i18n/messages";
import Clock from "./Clock";

interface HeaderPageProps {
  language?: Language;
}

function HeaderPage({ language = DEFAULT_LANGUAGE }: HeaderPageProps) {
  const messages = MESSAGES[language];
  return (
    <div className="h-screen flex items-center justify-center flex-wrap clock-background relative px-6">
      <div className="flex gap-16 justify-center flex-col lg:flex-row items-center">
        <div className="size-64 flex-none">
          <Clock
            idPrefix="header"
            labels={[
              "Ⅰ",
              "Ⅱ",
              "Ⅲ",
              "Ⅳ",
              "Ⅴ",
              "Ⅵ",
              "Ⅶ",
              "Ⅷ",
              "Ⅸ",
              "Ⅹ",
              "Ⅺ",
              "Ⅻ",
            ]}
          />
        </div>
        <div className="flex-none flex items-center justify-center gap-8 flex-col max-w-[600px] w-full">
          <h1 className="text-5xl lg:text-7xl font-bold">CharaChronus</h1>
          <h2 className="w-full flex flex-wrap justify-between gap-x-4 lg:text-2xl">
            {messages.tagline.map((line) => (
              <span key={line} className="whitespace-nowrap">
                {line}
              </span>
            ))}
          </h2>
        </div>
      </div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 opacity-50 w-full p-2 text-center">
        {messages.disclaimer}
      </div>
    </div>
  );
}

export default HeaderPage;
