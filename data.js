const ROUTES = [
  [
    "三宮散步與採買",
    "先逛市區，再到百貨地下食品館或超市。",
    [
      "sannomiya",
      "ikuta",
      "daiei",
      "hankyu"
    ]
  ],
  [
    "有馬溫泉日歸",
    "從溫泉街開始，湯屋與日歸方案依當日營業資訊安排。",
    [
      "arima",
      "grand"
    ]
  ],
  [
    "元町與南京町",
    "從元町商店街慢慢走到南京町，沿路留一站喝咖啡。",
    [
      "motomachi",
      "santos",
      "juchheim",
      "nankin",
      "minsei",
      "yuuko"
    ]
  ],
  [
    "海港散步，再泡暖湯",
    "先走臨海樂園與 MOSAIC，想泡湯再續往駒ヶ林。",
    [
      "umie",
      "mosaic",
      "aeon",
      "aguro"
    ]
  ],
  [
    "北野洋館散步",
    "北野有坡道，依天候與同行者步調調整。",
    [
      "kazami",
      "moegi"
    ]
  ],
  [
    "舊居留地與海邊水族館",
    "用洋式街景串起水族館與海邊餐廳。",
    [
      "kyoryuchi",
      "atoa",
      "toothmart"
    ]
  ],
  [
    "神戶兩座動物園",
    "兩座園區交通不同，可依興趣與開園情況擇一。",
    [
      "oji",
      "kingdom"
    ]
  ],
  [
    "姬路一日遊",
    "從姬路站走御幸通，先逛城，再逛庭園。",
    [
      "miyuki",
      "himeji",
      "kokoen"
    ]
  ],
  [
    "神戶牛與燒肉",
    "依料理型態挑餐廳；菜單、食材標示與座位以店家最新資訊為準。",
    [
      "ishida",
      "ishidaya",
      "hishimeki"
    ]
  ]
];
const PLACES = {
  "sannomiya": {
    "name": "三宮站",
    "kind": "交通",
    "query": "三ノ宮駅 神戸",
    "station": "三宮各線車站",
    "exit": "依所搭路線選改札口"
  },
  "ikuta": {
    "name": "生田神社",
    "kind": "散步",
    "query": "生田神社 神戸",
    "station": "JR 三ノ宮站／阪急 神戶三宮站",
    "exit": "建議JR西口／阪急西口"
  },
  "daiei": {
    "name": "Daiei 神戶三宮店",
    "kind": "採買",
    "query": "ダイエー神戸三宮店 雲井通6-1-15",
    "station": "JR 三ノ宮站",
    "exit": "東改札口"
  },
  "hankyu": {
    "name": "神戶阪急 B1 食品館",
    "kind": "採買",
    "query": "神戸阪急 小野柄通8-1-8",
    "station": "阪神 神戶三宮站／海岸線 三宮・花時計前站",
    "exit": "前往神戶阪急方向；出口號待確認"
  },
  "arima": {
    "name": "有馬溫泉街",
    "kind": "散步",
    "query": "有馬温泉 太閤橋",
    "station": "神戶電鐵 有馬溫泉站",
    "exit": "站前出口"
  },
  "grand": {
    "name": "有馬 Grand Hotel",
    "kind": "溫泉",
    "query": "有馬グランドホテル",
    "station": "神戶電鐵 有馬溫泉站",
    "exit": "站前出口／接駁集合點"
  },
  "motomachi": {
    "name": "元町通商店街",
    "kind": "購物",
    "query": "神戸元町商店街 元町通1丁目",
    "station": "JR／阪神 元町站",
    "exit": "東口（逛1番街建議出口）"
  },
  "santos": {
    "name": "元町サントス",
    "kind": "咖啡",
    "query": "元町サントス 神戸 元町通2-3-12",
    "station": "JR／阪神 元町站",
    "exit": "建議東口"
  },
  "juchheim": {
    "name": "Juchheim 元町本店",
    "kind": "咖啡",
    "query": "ユーハイム本店 元町通1-4-13",
    "station": "JR／阪神 元町站",
    "exit": "建議東口"
  },
  "nankin": {
    "name": "南京町",
    "kind": "散步",
    "query": "南京町 神戸",
    "station": "海岸線 舊居留地・大丸前站／JR元町站",
    "exit": "JR可走東口；地下鐵出口號待確認"
  },
  "minsei": {
    "name": "南京町｜民生廣東料理店",
    "kind": "餐廳",
    "query": "南京町 民生 廣東料理店 神戸",
    "station": "JR／阪神 元町站",
    "exit": "建議東口，往南側出站"
  },
  "yuuko": {
    "name": "南京町｜友好飯店",
    "kind": "餐廳",
    "query": "友好飯店 神戸市中央区元町通2-2-3",
    "station": "JR／阪神 元町站",
    "exit": "建議東口，往南側出站"
  },
  "umie": {
    "name": "神戶臨海樂園 umie",
    "kind": "購物",
    "query": "神戸ハーバーランド umie",
    "station": "JR 神戶站／海岸線 Harborland站",
    "exit": "JR中央改札口，轉南口；地下鐵改札口出站右轉"
  },
  "mosaic": {
    "name": "MOSAIC 港景",
    "kind": "散步",
    "query": "神戸ハーバーランド umie MOSAIC",
    "station": "JR 神戶站／海岸線 Harborland站",
    "exit": "JR中央改札口，轉南口；地下鐵出站右轉"
  },
  "aeon": {
    "name": "AEON STYLE umie",
    "kind": "採買",
    "query": "イオンスタイルumie",
    "station": "JR 神戶站／海岸線 Harborland站",
    "exit": "JR中央改札口，轉南口；地下鐵出站右轉"
  },
  "aguro": {
    "name": "Aguro-no-yu｜あぐろの湯",
    "kind": "溫泉",
    "query": "天然温泉 あぐろの湯 神戸 長田区南駒栄町1-6",
    "station": "地下鐵海岸線 駒ヶ林站",
    "exit": "2號出口"
  },
  "kazami": {
    "name": "北野異人館｜風見雞館",
    "kind": "散步",
    "query": "風見鶏の館 神戸 北野町3-13-3",
    "station": "JR 三ノ宮站",
    "exit": "建議中央改札口，往北側出站"
  },
  "moegi": {
    "name": "北野異人館｜萌黃館",
    "kind": "散步",
    "query": "萌黄の館 神戸 北野町3-10-11",
    "station": "JR 三ノ宮站",
    "exit": "建議中央改札口，往北側出站"
  },
  "kyoryuchi": {
    "name": "舊居留地｜洋式街景散步",
    "kind": "散步",
    "query": "神戸旧居留地 浪花町",
    "station": "海岸線 舊居留地・大丸前站",
    "exit": "建議3號出口"
  },
  "atoa": {
    "name": "átoa｜藝術水族館",
    "kind": "景點",
    "query": "átoa 神戸市中央区新港町7-2",
    "station": "JR／阪神 元町站",
    "exit": "建議東口，往南側出站"
  },
  "toothmart": {
    "name": "TOOTH MART｜átoa樓下晚餐",
    "kind": "餐廳",
    "query": "TOOTH TOOTH MART FOOD HALL 神戸市中央区新港町7-2",
    "station": "JR／阪神 元町站",
    "exit": "建議東口，往南側出站"
  },
  "oji": {
    "name": "王子動物園",
    "kind": "動物園",
    "query": "神戸市立王子動物園",
    "station": "阪急 王子公園站",
    "exit": "西口"
  },
  "kingdom": {
    "name": "神戶動物王國",
    "kind": "動物園",
    "query": "神戸どうぶつ王国",
    "station": "Port Liner 計算科學中心站",
    "exit": "改札口出站後，往動物王國北入口"
  },
  "miyuki": {
    "name": "姬路站前｜御幸通商店街",
    "kind": "購物",
    "query": "姫路みゆき通り商店街",
    "station": "JR 姬路站",
    "exit": "中央改札口，北口（姬路城口）"
  },
  "himeji": {
    "name": "世界遺產 姬路城",
    "kind": "散步",
    "query": "姫路城 姫路市本町68",
    "station": "JR 姬路站",
    "exit": "中央改札口，北口（姬路城口）"
  },
  "kokoen": {
    "name": "好古園｜姬路城旁日式庭園",
    "kind": "散步",
    "query": "好古園 姫路市本町68",
    "station": "JR 姬路站",
    "exit": "中央改札口，北口（姬路城口）"
  },
  "ishida": {
    "name": "神戶牛 Steak Ishida 本店",
    "kind": "餐廳",
    "query": "神戸牛ステーキ Ishida 本店 北長狭通1-21-2",
    "station": "JR 三ノ宮站／阪急 神戶三宮站",
    "exit": "JR西口／阪急東口"
  },
  "ishidaya": {
    "name": "炭焼肉 石田屋。本店",
    "kind": "餐廳",
    "query": "炭焼肉 石田屋 本店 北長狭通1-20-9",
    "station": "地下鐵西神・山手線 三宮站",
    "exit": "東出口8"
  },
  "hishimeki": {
    "name": "犇屋 Hishimeki-ya 神戶站前店",
    "kind": "餐廳",
    "query": "犇屋 神戸駅前店 古湊通1-1-23",
    "station": "JR 神戶站",
    "exit": "Vierra Kobe口（ビエラ神戸口）"
  }
};
