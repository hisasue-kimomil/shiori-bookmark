// 表だけを受け持つファイル（都道府県・空の色・気持ち）。値はすべて仮。久末さんの直しはここだけ書き換える。

// 47の都道府県と県庁所在地（12/7 久末さんの決定で、地方から都道府県に変えた）
// 緯度・経度は県庁所在地のおおよその値。12/7 に Open-Meteo の地名検索で、47件とも 0.1度以内で合うことを確かめた
export const REGIONS = [
  { id: "hokkaido", group: "北海道・東北", name: "北海道", town: "札幌", lat: 43.06, lon: 141.35 },
  { id: "aomori", group: "北海道・東北", name: "青森県", town: "青森", lat: 40.82, lon: 140.74 },
  { id: "iwate", group: "北海道・東北", name: "岩手県", town: "盛岡", lat: 39.70, lon: 141.15 },
  { id: "miyagi", group: "北海道・東北", name: "宮城県", town: "仙台", lat: 38.27, lon: 140.87 },
  { id: "akita", group: "北海道・東北", name: "秋田県", town: "秋田", lat: 39.72, lon: 140.10 },
  { id: "yamagata", group: "北海道・東北", name: "山形県", town: "山形", lat: 38.24, lon: 140.36 },
  { id: "fukushima", group: "北海道・東北", name: "福島県", town: "福島", lat: 37.75, lon: 140.47 },
  { id: "ibaraki", group: "関東", name: "茨城県", town: "水戸", lat: 36.34, lon: 140.45 },
  { id: "tochigi", group: "関東", name: "栃木県", town: "宇都宮", lat: 36.57, lon: 139.88 },
  { id: "gunma", group: "関東", name: "群馬県", town: "前橋", lat: 36.39, lon: 139.06 },
  { id: "saitama", group: "関東", name: "埼玉県", town: "さいたま", lat: 35.86, lon: 139.65 },
  { id: "chiba", group: "関東", name: "千葉県", town: "千葉", lat: 35.61, lon: 140.12 },
  { id: "tokyo", group: "関東", name: "東京都", town: "東京", lat: 35.69, lon: 139.69 },
  { id: "kanagawa", group: "関東", name: "神奈川県", town: "横浜", lat: 35.45, lon: 139.64 },
  { id: "niigata", group: "中部", name: "新潟県", town: "新潟", lat: 37.90, lon: 139.02 },
  { id: "toyama", group: "中部", name: "富山県", town: "富山", lat: 36.70, lon: 137.21 },
  { id: "ishikawa", group: "中部", name: "石川県", town: "金沢", lat: 36.59, lon: 136.63 },
  { id: "fukui", group: "中部", name: "福井県", town: "福井", lat: 36.07, lon: 136.22 },
  { id: "yamanashi", group: "中部", name: "山梨県", town: "甲府", lat: 35.66, lon: 138.57 },
  { id: "nagano", group: "中部", name: "長野県", town: "長野", lat: 36.65, lon: 138.18 },
  { id: "gifu", group: "中部", name: "岐阜県", town: "岐阜", lat: 35.39, lon: 136.72 },
  { id: "shizuoka", group: "中部", name: "静岡県", town: "静岡", lat: 34.98, lon: 138.38 },
  { id: "aichi", group: "中部", name: "愛知県", town: "名古屋", lat: 35.18, lon: 136.91 },
  { id: "mie", group: "近畿", name: "三重県", town: "津", lat: 34.73, lon: 136.51 },
  { id: "shiga", group: "近畿", name: "滋賀県", town: "大津", lat: 35.00, lon: 135.87 },
  { id: "kyoto", group: "近畿", name: "京都府", town: "京都", lat: 35.02, lon: 135.76 },
  { id: "osaka", group: "近畿", name: "大阪府", town: "大阪", lat: 34.69, lon: 135.52 },
  { id: "hyogo", group: "近畿", name: "兵庫県", town: "神戸", lat: 34.69, lon: 135.18 },
  { id: "nara", group: "近畿", name: "奈良県", town: "奈良", lat: 34.69, lon: 135.83 },
  { id: "wakayama", group: "近畿", name: "和歌山県", town: "和歌山", lat: 34.23, lon: 135.17 },
  { id: "tottori", group: "中国", name: "鳥取県", town: "鳥取", lat: 35.50, lon: 134.24 },
  { id: "shimane", group: "中国", name: "島根県", town: "松江", lat: 35.47, lon: 133.05 },
  { id: "okayama", group: "中国", name: "岡山県", town: "岡山", lat: 34.66, lon: 133.93 },
  { id: "hiroshima", group: "中国", name: "広島県", town: "広島", lat: 34.40, lon: 132.46 },
  { id: "yamaguchi", group: "中国", name: "山口県", town: "山口", lat: 34.19, lon: 131.47 },
  { id: "tokushima", group: "四国", name: "徳島県", town: "徳島", lat: 34.07, lon: 134.56 },
  { id: "kagawa", group: "四国", name: "香川県", town: "高松", lat: 34.34, lon: 134.04 },
  { id: "ehime", group: "四国", name: "愛媛県", town: "松山", lat: 33.84, lon: 132.77 },
  { id: "kochi", group: "四国", name: "高知県", town: "高知", lat: 33.56, lon: 133.53 },
  { id: "fukuoka", group: "九州・沖縄", name: "福岡県", town: "福岡", lat: 33.61, lon: 130.42 },
  { id: "saga", group: "九州・沖縄", name: "佐賀県", town: "佐賀", lat: 33.25, lon: 130.30 },
  { id: "nagasaki", group: "九州・沖縄", name: "長崎県", town: "長崎", lat: 32.74, lon: 129.87 },
  { id: "kumamoto", group: "九州・沖縄", name: "熊本県", town: "熊本", lat: 32.79, lon: 130.74 },
  { id: "oita", group: "九州・沖縄", name: "大分県", town: "大分", lat: 33.24, lon: 131.61 },
  { id: "miyazaki", group: "九州・沖縄", name: "宮崎県", town: "宮崎", lat: 31.91, lon: 131.42 },
  { id: "kagoshima", group: "九州・沖縄", name: "鹿児島県", town: "鹿児島", lat: 31.56, lon: 130.56 },
  { id: "okinawa", group: "九州・沖縄", name: "沖縄県", town: "那覇", lat: 26.21, lon: 127.68 },
];

// 都道府県を選ぶ画面の見出しの順
export const GROUPS = ["北海道・東北", "関東", "中部", "近畿", "中国", "四国", "九州・沖縄"];

// 空の色（weather_code の範囲 → 天気の名前と、昼・夜の色。上の色と下の色で空のグラデーションにする）
export const SKIES = [
  { key: "clear",   name: "晴れ",   codes: [0, 1],
    day: ["#8ec9ee", "#dcf0fa"], night: ["#1b2a4e", "#3a4f7a"] },
  { key: "cloudy",  name: "くもり", codes: [2, 3],
    day: ["#c3ccd4", "#eef1f3"], night: ["#2f3a4d", "#4a5568"] },
  { key: "fog",     name: "霧",     codes: [45, 48],
    day: ["#e3e1dc", "#f6f5f1"], night: ["#5e5a6e", "#8a8598"] },
  { key: "rain",    name: "雨",     codes: [51,53,55,56,57,61,63,65,66,67,80,81,82],
    day: ["#7d93a8", "#bccad6"], night: ["#1f3347", "#36506a"] },
  { key: "snow",    name: "雪",     codes: [71,73,75,77,85,86],
    day: ["#d6e6f2", "#f7fbfe"], night: ["#5f6f80", "#8c9aa8"] },
  { key: "thunder", name: "雷",     codes: [95,96,99],
    day: ["#5a5f66", "#8b9097"], night: ["#2e2540", "#4b3f63"] },
];

// 朝焼け・夕焼け（日の出・日の入りの前後 45分。晴れ・くもりのときだけ茜色にする。12/3 久末さんの決定）
export const GLOW_MIN = 45;
export const GLOW_KEYS = ["clear", "cloudy"];
export const GLOW = {
  morning: { name: "朝焼け", colors: ["#e9a48f", "#fbe1c6"] },
  evening: { name: "夕焼け", colors: ["#b7495a", "#f2b07c"] },
};

// API が止まったときの、やわらかい既定の空
export const DEFAULT_SKY = { key: "unknown", name: "", day: ["#b9d3e3", "#eef5f9"], night: ["#2c3b58", "#4a5a78"] };

// 気持ちは8つずつ。どの組も向かい合うものが反対どうし。
export const FEELING_SETS = [
  // はじめの気持ち
  [
    { key: "joy", word: "うれしい", motion: "joy" },
    { key: "trust", word: "ほっとする", motion: "nod" },
    { key: "fear", word: "ふあん", motion: "kowai" },
    { key: "surprise", word: "びっくり", motion: "e" },
    { key: "sadness", word: "かなしい", motion: "kanashii" },
    { key: "disgust", word: "もやもや", motion: "kanashii" },
    { key: "anger", word: "いらいら", motion: "punpun" },
    { key: "anticipation", word: "わくわく", motion: "yatta" },
  ],
  // やわらかい気持ち
  [
    { key: "serenity", word: "おだやか", motion: "joy" },
    { key: "acceptance", word: "なっとく", motion: "nod" },
    { key: "apprehension", word: "しんぱい", motion: "kowai" },
    { key: "distraction", word: "ぼんやり", motion: "nod" },
    { key: "pensiveness", word: "しんみり", motion: "kanashii" },
    { key: "boredom", word: "たいくつ", motion: "kanashii" },
    { key: "annoyance", word: "もどかしい", motion: "punpun" },
    { key: "interest", word: "きになる", motion: "e" },
  ],
  // つよい気持ち
  [
    { key: "ecstasy", word: "しあわせ", motion: "joy" },
    { key: "admiration", word: "ありがたい", motion: "gyu" },
    { key: "timid", word: "びくびく", motion: "kowai" },
    { key: "amazement", word: "おどろいた", motion: "e" },
    { key: "grief", word: "つらい", motion: "kanashii" },
    { key: "loathing", word: "うんざり", motion: "kanashii" },
    { key: "frustration", word: "くやしい", motion: "punpun" },
    { key: "excitement", word: "どきどき", motion: "yatta" },
  ],
  // 毎日の気持ち
  [
    { key: "fun", word: "たのしい", motion: "joy" },
    { key: "warmth", word: "あたたかい", motion: "gyu" },
    { key: "tension", word: "きんちょう", motion: "kowai" },
    { key: "wonder", word: "ふしぎ", motion: "e" },
    { key: "loneliness", word: "さみしい", motion: "kanashii" },
    { key: "tired", word: "つかれた", motion: "kanashii" },
    { key: "dissatisfied", word: "ふまん", motion: "punpun" },
    { key: "lookforward", word: "たのしみ", motion: "yatta" },
  ],
  // ふりかえる気持ち
  [
    { key: "love", word: "いとしい", motion: "gyu" },
    { key: "refreshed", word: "すっきり", motion: "nod" },
    { key: "hurried", word: "あせる", motion: "kowai" },
    { key: "realization", word: "はっとする", motion: "e" },
    { key: "nostalgia", word: "なつかしい", motion: "nod" },
    { key: "shame", word: "はずかしい", motion: "kowai" },
    { key: "jealousy", word: "やきもち", motion: "punpun" },
    { key: "pride", word: "ほこらしい", motion: "yatta" },
  ],
];

export const ALL_FEELINGS = FEELING_SETS.flat();

export const COLOR_FAMILIES = [
  { key: "red", name: "赤" },
  { key: "yellow-orange", name: "黄・橙" },
  { key: "green", name: "緑" },
  { key: "blue", name: "青" },
  { key: "purple", name: "紫" },
];

// しおりに使う伝統色。色の key は # を除いた小文字の16進表記。
export const COLORS = [
  { key: "f8b500", name: "山吹色", hex: "#F8B500", family: "yellow-orange" },
  { key: "68be8d", name: "若竹色", hex: "#68BE8D", family: "green" },
  { key: "007b43", name: "常磐色", hex: "#007B43", family: "green" },
  { key: "a0d8ef", name: "空色", hex: "#A0D8EF", family: "blue" },
  { key: "165e83", name: "藍色", hex: "#165E83", family: "blue" },
  { key: "7058a3", name: "菫色", hex: "#7058A3", family: "purple" },
  { key: "b7282e", name: "茜色", hex: "#B7282E", family: "red" },
  { key: "f08300", name: "蜜柑色", hex: "#F08300", family: "yellow-orange" },
  { key: "fcd575", name: "卵色", hex: "#FCD575", family: "yellow-orange" },
  { key: "a8c97f", name: "柳色", hex: "#A8C97F", family: "green" },
  { key: "7ebea5", name: "青磁色", hex: "#7EBEA5", family: "green" },
  { key: "c1e4e9", name: "白藍", hex: "#C1E4E9", family: "blue" },
  { key: "38a1db", name: "露草色", hex: "#38A1DB", family: "blue" },
  { key: "bbbcde", name: "藤色", hex: "#BBBCDE", family: "purple" },
  { key: "f5b1aa", name: "珊瑚色", hex: "#F5B1AA", family: "red" },
  { key: "f7b977", name: "杏色", hex: "#F7B977", family: "yellow-orange" },
  { key: "fabf14", name: "鬱金色", hex: "#FABF14", family: "yellow-orange" },
  { key: "aacf53", name: "萌黄", hex: "#AACF53", family: "green" },
  { key: "00552e", name: "深緑", hex: "#00552E", family: "green" },
  { key: "89c3eb", name: "勿忘草色", hex: "#89C3EB", family: "blue" },
  { key: "223a70", name: "紺色", hex: "#223A70", family: "blue" },
  { key: "745399", name: "江戸紫", hex: "#745399", family: "purple" },
  { key: "d7003a", name: "紅色", hex: "#D7003A", family: "red" },
  { key: "ed6d3d", name: "柿色", hex: "#ED6D3D", family: "yellow-orange" },
  { key: "f5e56b", name: "刈安色", hex: "#F5E56B", family: "yellow-orange" },
  { key: "c3d825", name: "若草色", hex: "#C3D825", family: "green" },
  { key: "316745", name: "千歳緑", hex: "#316745", family: "green" },
  { key: "bce2e8", name: "水色", hex: "#BCE2E8", family: "blue" },
  { key: "2792c3", name: "縹色", hex: "#2792C3", family: "blue" },
  { key: "a59aca", name: "藤紫", hex: "#A59ACA", family: "purple" },
  { key: "b94047", name: "臙脂色", hex: "#B94047", family: "red" },
  { key: "ee7800", name: "橙色", hex: "#EE7800", family: "yellow-orange" },
  { key: "fbca4d", name: "支子色", hex: "#FBCA4D", family: "yellow-orange" },
  { key: "98d98e", name: "若緑", hex: "#98D98E", family: "green" },
  { key: "47885e", name: "緑青色", hex: "#47885E", family: "green" },
  { key: "a2d7dd", name: "瓶覗", hex: "#A2D7DD", family: "blue" },
  { key: "00a3af", name: "浅葱色", hex: "#00A3AF", family: "blue" },
  { key: "cca6bf", name: "紅藤色", hex: "#CCA6BF", family: "purple" },
  { key: "e9546b", name: "薔薇色", hex: "#E9546B", family: "red" },
  { key: "f8b862", name: "萱草色", hex: "#F8B862", family: "yellow-orange" },
];
