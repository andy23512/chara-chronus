import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import HeaderPage from "@/components/HeaderPage";
import { LanguageNav } from "@/components/LanguageNav";
import { TimelinePages } from "@/components/TimelinePages";
import { TRANSLATIONS, timelineFor } from "@/data/content";
import { timelineData } from "@/data/timeline";
import type { TimelineDescription } from "@/data/timeline";
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  isLanguage,
  languageSubpath,
} from "@/i18n/languages";
import type { Language } from "@/i18n/languages";
import { MESSAGES } from "@/i18n/messages";

afterEach(cleanup);

const others = LANGUAGES.map((l) => l.id).filter(
  (l): l is Exclude<Language, "en"> => l !== "en",
);
const linksOf = (d: TimelineDescription) =>
  d.filter((part) => typeof part !== "string");
const textOf = (d: TimelineDescription) =>
  d.map((p) => (typeof p === "string" ? p : p.content)).join("");

describe("languages", () => {
  it("are English, Traditional Chinese and Japanese, English first and the default", () => {
    expect(LANGUAGES.map((l) => l.id)).toEqual(["en", "zh-TW", "ja"]);
    expect(DEFAULT_LANGUAGE).toBe("en");
    expect(LANGUAGES.map((l) => l.name)).toEqual([
      "English",
      "繁體中文",
      "日本語",
    ]);
    expect(isLanguage("ja")).toBe(true);
    expect(isLanguage("jp")).toBe(false);
  });

  it("put English at the root and each other language in its own folder", () => {
    expect(languageSubpath("en")).toBe("");
    expect(languageSubpath("zh-TW")).toBe("zh-TW/");
    expect(languageSubpath("ja")).toBe("ja/");
  });
});

describe("messages", () => {
  const leaves = (value: unknown, path = ""): [string, string][] =>
    typeof value === "string"
      ? [[path, value]]
      : Object.entries(value as object).flatMap(([k, v]) =>
          leaves(v, path ? `${path}.${k}` : k),
        );

  it("have the same texts in every language, none empty, twelve months", () => {
    const paths = (l: Language) => leaves(MESSAGES[l]).map(([p]) => p);
    for (const l of LANGUAGES.map((x) => x.id)) {
      expect(paths(l), l).toEqual(paths("en"));
      for (const [p, text] of leaves(MESSAGES[l]))
        expect(text.trim().length, `${l}.${p}`).toBeGreaterThan(0);
      expect(MESSAGES[l].months, l).toHaveLength(12);
      expect(MESSAGES[l].tagline, l).toHaveLength(3);
    }
  });

  it("keep the site name out of the translations of the title", () => {
    for (const l of LANGUAGES.map((x) => x.id))
      expect(MESSAGES[l].pageTitle, l).toContain("CharaChronus");
  });
});

describe("the translated timeline", () => {
  it("is the original data itself in English", () => {
    expect(timelineFor("en")).toBe(timelineData);
  });

  it("has a translation for every page and every item of the original", () => {
    for (const l of others) {
      expect(TRANSLATIONS[l], l).toHaveLength(timelineData.length);
      TRANSLATIONS[l].forEach((year, i) => {
        expect(year.items, `${l} ${timelineData[i].title}`).toHaveLength(
          timelineData[i].items.length,
        );
      });
    }
  });

  it("uses every link of each sentence exactly once, with the original address", () => {
    for (const l of others) {
      const translated = timelineFor(l);
      timelineData.forEach((year, i) => {
        year.items.forEach((item, j) => {
          const where = `${l} ${year.year} item ${j}`;
          const original = linksOf(item.description).map((p) =>
            typeof p === "string" ? "" : p.url,
          );
          const used = linksOf(translated[i].items[j].description).map((p) =>
            typeof p === "string" ? "" : p.url,
          );
          expect([...used].sort(), where).toEqual([...original].sort());
          const refs = TRANSLATIONS[l][i].items[j].description.flatMap((p) =>
            typeof p === "string" ? [] : [p.link],
          );
          expect([...refs].sort(), where).toEqual(original.map((_, n) => n));
        });
      });
    }
  });

  it("keeps the years, the numerals and the open-ended page", () => {
    for (const l of others) {
      const t = timelineFor(l);
      expect(t.map((y) => y.year)).toEqual(timelineData.map((y) => y.year));
      expect(t.map((y) => y.yearInRoman)).toEqual(
        timelineData.map((y) => y.yearInRoman),
      );
      expect(t[t.length - 1].items[0].time).toBe("");
      expect(linksOf(t[t.length - 1].items[0].description)).toHaveLength(0);
    }
  });

  it("writes the months in the language, in the same order as the original", () => {
    for (const l of others) {
      timelineFor(l).forEach((year, i) => {
        year.items.forEach((item, j) => {
          const original = timelineData[i].items[j].time;
          expect(item.time).toBe(
            original === ""
              ? ""
              : MESSAGES[l].months[MESSAGES.en.months.indexOf(original)],
          );
        });
      });
    }
  });

  it("is written in the language, and not left as the English sentences", () => {
    for (const l of others) {
      timelineFor(l).forEach((year, i) => {
        year.items.forEach((item, j) => {
          expect(textOf(item.description), `${l} ${year.year} ${j}`).not.toBe(
            textOf(timelineData[i].items[j].description),
          );
        });
      });
    }
  });

  it("keeps the names of products and events in the original spelling", () => {
    const names = [
      "CharaChorder One",
      "CharaChorder Lite",
      "CharaChorder X",
      "CCOS 1.0.0",
      "Master Forge",
      "ChorderCon 2023",
      "ChorderCon 2024",
      "ChorderCon 2025",
      "CharaChorder Two",
      "CCIO",
      "CC2.1",
      "CC BALL",
      "Vice",
      "Wefunder",
      "Kickstarter",
      "CodeLaunch 7",
    ];
    for (const l of others) {
      const all = timelineFor(l)
        .flatMap((y) => y.items.map((i) => textOf(i.description)))
        .join("\n");
      for (const name of names) expect(all, `${l} ${name}`).toContain(name);
    }
  });

  it("translates the link text only where the text is a description", () => {
    const contentByUrl = (list: ReturnType<typeof timelineFor>) =>
      new Map(
        list.flatMap((y) =>
          y.items.flatMap((i) =>
            linksOf(i.description).map((p) =>
              typeof p === "string" ? ["", ""] : [p.url, p.content],
            ),
          ),
        ),
      );
    const original = contentByUrl(timelineData);
    for (const l of others) {
      const changed = [...contentByUrl(timelineFor(l))]
        .filter(([url, content]) => content !== original.get(url))
        .map(([, content]) => content);
      expect(changed, l).toEqual([
        l === "zh-TW" ? "社群所有的公司" : "コミュニティ所有の会社",
      ]);
    }
  });

  it("has no Simplified Chinese characters in zh-TW", () => {
    const text = JSON.stringify([TRANSLATIONS["zh-TW"], MESSAGES["zh-TW"]]);
    expect(text).not.toMatch(
      /[们这个数码键盘设时间错误输开关选择显统计页发语击贝买卖产权预测试现]/,
    );
  });
});

describe("the components in each language", () => {
  it("TimelinePages shows the translated titles, months and sentences, with the same sections", () => {
    for (const l of others) {
      const { container, unmount } = render(<TimelinePages language={l} />);
      const t = timelineFor(l);
      expect(
        [...container.querySelectorAll("section")].map((s) => s.id),
      ).toEqual(
        timelineData.map((e) => (e.year === null ? "future" : String(e.year))),
      );
      t.forEach((year, i) => {
        const section = container.querySelectorAll("section")[i];
        expect(section.querySelector("h2")!.textContent).toBe(
          year.year === null ? year.title : `${year.year}: ${year.title}`,
        );
        [...section.querySelectorAll("li")].forEach((li, j) => {
          const item = year.items[j];
          expect(li.textContent).toBe(
            item.time
              ? `${item.time} - ${textOf(item.description)}`
              : textOf(item.description),
          );
        });
      });
      const urls = (list: ReturnType<typeof timelineFor>) =>
        list.flatMap((y) =>
          y.items.flatMap((i) =>
            linksOf(i.description).map((p) =>
              typeof p === "string" ? "" : p.url,
            ),
          ),
        );
      const hrefs = [...container.querySelectorAll("a")].map((a) =>
        a.getAttribute("href"),
      );
      expect([...hrefs].sort()).toEqual(urls(t).sort());
      expect([...hrefs].sort()).toEqual(urls(timelineData).sort());
      unmount();
    }
  });

  it("HeaderPage shows the tagline and the disclaimer in the language, and keeps the site name", () => {
    for (const l of others) {
      const { container, unmount } = render(<HeaderPage language={l} />);
      expect(container.querySelector("h1")!.textContent).toBe("CharaChronus");
      expect(
        [...container.querySelectorAll("h2 span")].map((s) => s.textContent),
      ).toEqual([...MESSAGES[l].tagline]);
      expect(container.textContent).toContain(MESSAGES[l].disclaimer);
      unmount();
    }
  });

  it("LanguageNav links to the page of each language and marks the current one", () => {
    for (const l of LANGUAGES.map((x) => x.id)) {
      const { container, unmount } = render(
        <LanguageNav language={l} base="/chara-chronus/" />,
      );
      const nav = container.querySelector("nav")!;
      expect(nav.getAttribute("aria-label")).toBe(MESSAGES[l].languageNav);
      const links = [...nav.querySelectorAll("a")];
      expect(links.map((a) => a.getAttribute("href"))).toEqual([
        "/chara-chronus/",
        "/chara-chronus/zh-TW/",
        "/chara-chronus/ja/",
      ]);
      expect(links.map((a) => a.textContent)).toEqual([
        "English",
        "繁體中文",
        "日本語",
      ]);
      expect(links.map((a) => a.getAttribute("hreflang"))).toEqual([
        "en",
        "zh-TW",
        "ja",
      ]);
      expect(links.map((a) => a.getAttribute("aria-current"))).toEqual(
        LANGUAGES.map((x) => (x.id === l ? "page" : null)),
      );
      unmount();
    }
  });
});
