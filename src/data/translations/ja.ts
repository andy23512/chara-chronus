import type { TranslatedYear } from "../content";

// Same order as timeline.ts. Product and event names stay in their original spelling.
const ja: TranslatedYear[] = [
  {
    title: "CharaChorder One",
    items: [{ description: [{ link: 0 }, " が CodeLaunch 7 で発表されました。"] }],
  },
  {
    title: "CharaChorder Lite",
    items: [{ description: [{ link: 0 }, " の Kickstarter キャンペーンが始まりました。"] }],
  },
  {
    title: "CharaChorder X",
    items: [
      {
        description: [
          "CEO の Riley Keen が 500 WPM を超える速さでタイピングする動画が話題になり、",
          { link: 0 },
          " が取り上げました。",
        ],
      },
      { description: [{ link: 0 }, " が誰でも注文できるようになりました。"] },
      { description: [{ link: 0 }, " の Kickstarter キャンペーンが始まりました。"] },
    ],
  },
  {
    title: "CCOS & Master Forge",
    items: [
      {
        description: [
          "CharaChorder が ",
          { link: 0 },
          " をリリース。インテリジェントキーボード向けの最初の OS で、無料で提供されました。",
        ],
      },
      { description: [{ link: 0 }, " が開催されました。"] },
      { description: [{ link: 1 }, " で ", { link: 0 }, " が公開されました。"] },
    ],
  },
  {
    title: "CharaChorder Two",
    items: [
      { description: [{ link: 0 }, " の Kickstarter キャンペーンが始まりました。"] },
      { description: [{ link: 0 }, " が開催されました。"] },
      { description: [{ link: 1 }, " で ", { link: 0 }, " が発表されました。"] },
    ],
  },
  {
    title: "CCIO & CC2.1",
    items: [
      { description: [{ link: 0 }, " が予告されました。"] },
      { description: ["ChorderCon 2025 が開催されました。"] },
      { description: [{ link: 0 }, " が発表されました。"] },
    ],
  },
  {
    title: "コミュニティ所有 & CC BALL",
    items: [
      {
        description: [
          "CharaChorder は Wefunder のキャンペーンを通じて、",
          { link: 0, content: "コミュニティ所有の会社" },
          " になることを発表しました。",
        ],
      },
      { description: [{ link: 0 }, " の出荷が始まりました。"] },
    ],
  },
  {
    title: "つづく……",
    items: [{ description: ["世界中の誰もが思考の速さで打てるようになるまで……"] }],
  },
];

export default ja;
