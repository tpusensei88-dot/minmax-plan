import { AppState } from '@/types';

export const seedData: AppState = {
  philosophy: "ミニマム＝持ち物は最小限。マキシマム＝知的生産と快適さを最大化。ルーティンは自動化し、価値ある体験に時間を使う。",
  updatedAt: new Date().toISOString(),
  categories: [
    {
      id: "bedroom",
      name: "寝具・寝室",
      subCategories: [
        { id: "mattress", name: "マットレス", importance: "必須", urls: [], purchased: false },
        { id: "pillow", name: "枕", importance: "必須", urls: [], purchased: false },
        { id: "bedding", name: "シーツ類", importance: "必須", urls: [], purchased: false },
        { id: "curtains", name: "カーテン", importance: "必須", urls: [], purchased: false },
        { id: "reading-light", name: "読書灯", importance: "準必須", urls: [], purchased: false }
      ]
    },
    {
      id: "bathroom",
      name: "洗面／浴室／トイレ",
      subCategories: [
        { id: "toothbrush", name: "歯ブラシ類", importance: "必須", urls: [], purchased: false },
        { id: "shampoo", name: "シャンプー等", importance: "必須", urls: [], purchased: false },
        { id: "towels", name: "タオル", importance: "必須", urls: [], purchased: false },
        { id: "toilet-paper", name: "トイレットペーパー", importance: "必須", urls: [], purchased: false },
        { id: "toilet-cleaner", name: "トイレ掃除具", importance: "必須", urls: [], purchased: false },
        { id: "hair-dryer", name: "ドライヤー", importance: "準必須", urls: [], purchased: false }
      ]
    },
    {
      id: "kitchen",
      name: "調理・食事",
      subCategories: [
        { id: "refrigerator", name: "冷蔵庫", importance: "必須", urls: [], purchased: false },
        { id: "microwave", name: "電子レンジ", importance: "必須", urls: [], purchased: false },
        { id: "stove", name: "IH or ガスコンロ", importance: "必須", urls: [], purchased: false },
        { id: "pots", name: "鍋・フライパン", importance: "準必須", urls: [], purchased: false },
        { id: "knife-board", name: "包丁・まな板", importance: "準必須", urls: [], purchased: false },
        { id: "dishes", name: "茶碗・皿・カトラリー", importance: "準必須", urls: [], purchased: false },
        { id: "kettle", name: "電気ケトル", importance: "準必須", urls: [], purchased: false }
      ]
    },
    {
      id: "cleaning",
      name: "掃除",
      subCategories: [
        { id: "vacuum", name: "ロボット掃除機 or 掃除機", importance: "準必須", urls: [], purchased: false },
        { id: "floor-wiper", name: "フロアワイパー", importance: "必須", urls: [], purchased: false },
        { id: "trash", name: "ゴミ箱・ゴミ袋", importance: "必須", urls: [], purchased: false },
        { id: "detergent", name: "住居用洗剤", importance: "必須", urls: [], purchased: false }
      ]
    },
    {
      id: "laundry",
      name: "洗濯",
      subCategories: [
        { id: "washing-machine", name: "洗濯機", importance: "必須", urls: [], purchased: false },
        { id: "laundry-detergent", name: "洗剤", importance: "必須", urls: [], purchased: false },
        { id: "drying-rack", name: "物干し（竿・スタンド）", importance: "必須", urls: [], purchased: false },
        { id: "hangers", name: "ハンガー", importance: "必須", urls: [], purchased: false }
      ]
    },
    {
      id: "storage",
      name: "収納・ケア",
      subCategories: [
        { id: "closet", name: "衣装ケース", importance: "準必須", urls: [], purchased: false },
        { id: "hanger-rack", name: "ハンガーラック", importance: "選択", urls: [], purchased: false },
        { id: "mirror", name: "全身鏡", importance: "準必須", urls: [], purchased: false },
        { id: "shoe-rack", name: "シューズラック", importance: "選択", urls: [], purchased: false }
      ]
    },
    {
      id: "climate",
      name: "空調・照明",
      subCategories: [
        { id: "aircon", name: "エアコン", importance: "必須", urls: [], purchased: false },
        { id: "circulator", name: "サーキュレーター", importance: "選択", urls: [], purchased: false },
        { id: "ceiling-light", name: "シーリングライト", importance: "必須", urls: [], purchased: false },
        { id: "desk-light", name: "デスクライト", importance: "準必須", urls: [], purchased: false },
        { id: "humidifier", name: "加湿器", importance: "選択", urls: [], purchased: false },
        { id: "air-purifier", name: "空気清浄機", importance: "選択", urls: [], purchased: false }
      ]
    },
    {
      id: "smart-home",
      name: "スマート家電",
      subCategories: [
        { id: "homepod", name: "HomePod mini", importance: "選択", urls: [], purchased: false },
        { id: "smart-remote", name: "スマートリモコン", importance: "選択", urls: [], purchased: false },
        { id: "smart-lighting", name: "スマート照明", importance: "選択", urls: [], purchased: false },
        { id: "smart-curtains", name: "スマートカーテン", importance: "選択", urls: [], purchased: false },
        { id: "smart-plug", name: "スマートプラグ", importance: "選択", urls: [], purchased: false }
      ]
    }
  ]
};

