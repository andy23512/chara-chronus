import type { TranslatedYear } from "../content";

// Same order as timeline.ts. Product and event names stay in their original spelling.
const zhTW: TranslatedYear[] = [
  {
    title: "CharaChorder One",
    items: [{ description: [{ link: 0 }, " 在 CodeLaunch 7 上亮相。"] }],
  },
  {
    title: "CharaChorder Lite",
    items: [{ description: [{ link: 0 }, " 的 Kickstarter 募資活動開跑。"] }],
  },
  {
    title: "CharaChorder X",
    items: [
      {
        description: [
          "CEO Riley Keen 以超過 500 WPM 打字的影片在網路上爆紅，",
          { link: 0 },
          " 也報導了此事。",
        ],
      },
      { description: [{ link: 0 }, " 開放所有人訂購。"] },
      { description: [{ link: 0 }, " 的 Kickstarter 募資活動開跑。"] },
    ],
  },
  {
    title: "CCOS & Master Forge",
    items: [
      {
        description: [
          "CharaChorder 釋出 ",
          { link: 0 },
          "，這是智慧鍵盤的第一套作業系統，免費提供。",
        ],
      },
      { description: [{ link: 0 }, " 舉行。"] },
      { description: [{ link: 0 }, " 在 ", { link: 1 }, " 上揭曉。"] },
    ],
  },
  {
    title: "CharaChorder Two",
    items: [
      { description: [{ link: 0 }, " 的 Kickstarter 募資活動開跑。"] },
      { description: [{ link: 0 }, " 舉行。"] },
      { description: [{ link: 0 }, " 在 ", { link: 1 }, " 上發表。"] },
    ],
  },
  {
    title: "CCIO & CC2.1",
    items: [
      { description: [{ link: 0 }, " 開始預告。"] },
      { description: ["ChorderCon 2025 舉行。"] },
      { description: [{ link: 0 }, " 正式亮相。"] },
    ],
  },
  {
    title: "社群所有 & CC BALL",
    items: [
      {
        description: [
          "CharaChorder 宣布透過 Wefunder 募資活動，成為",
          { link: 0, content: "社群所有的公司" },
          "。",
        ],
      },
      { description: [{ link: 0 }, " 開始出貨。"] },
    ],
  },
  {
    title: "未完待續……",
    items: [{ description: ["直到全世界都能以思考的速度打字……"] }],
  },
];

export default zhTW;
