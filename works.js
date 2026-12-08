/*
  ここに1件ずつ積んでいきます。新しいものを上に足してください。

  {
    date:  "2026-12-08",          // できた日（年-月-日）
    kind:  "map",                 // map 地図 / art 作品 / manga 漫画 / study 研究 / about 経歴
    title: "題名",
    sub:   "ひとことの副題",       // なくてもよい
    text:  "どんなものか。1〜2文",
    url:   "https://unnameable-lab.github.io/xxx/",   // まだ公開していなければ "" にすると「準備中」
    repo:  "xxx",                 // GitHub のリポジトリ名（unnameable-lab の中）。なければ ""
    thumb: "https://unnameable-lab.github.io/xxx/ogp.jpg",  // サムネ。なければ "" で、表紙を自動で描きます
    tags:  ["水", "地図"],
    note:  "",                    // 小さく添える注記。なければ ""
    children: [                   // シリーズの中身（地図の澱など）。なければ書かない
      { no: "壱", date: "2026-12-07", title: "…", text: "…", url: "…" }
    ]
  },
*/
window.ITEMS = [
  {
    date: "2026-12-08", kind: "map",
    title: "地図の澱", sub: "ちずのおり",
    text: "地名、土、川、発電所。地図の底にたまった土地の記憶を、データで一層ずつ掬いあげて確かめる物知りページ。地図シリーズの入口です。",
    url: "https://unnameable-lab.github.io/chizu/", repo: "chizu", thumb: "", cover: "strata",
    tags: ["地図", "入口"], note: "",
    children: [
      { no: "壱", date: "2026-12-07", title: "色地名の地図シリーズ",
        text: "色の字を含む5,182の地名を、地価・土・方位・鉱山・水・時代の6枚の地図で答え合わせ",
        url: "https://unnameable-lab.github.io/iro-chimei/" },
      { no: "弐", date: "2026-12-08", title: "日本の水力発電所マップ",
        text: "既設の水力発電所・FIT認定の水力・ダムを、自然公園や送電線と重ねた地図",
        url: "https://unnameable-lab.github.io/suiryoku/" }
    ]
  },
  {
    date: "2026-12-06", kind: "art",
    title: "Angular Syncopation", sub: "",
    text: "二つの群体のライフゲームと、皿の中をさまようガラス玉。曲の拍で玉が走り出し、ぶつかった所に種が落ちます。",
    url: "https://unnameable-lab.github.io/angular-syncopation/", repo: "angular-syncopation",
    thumb: "https://unnameable-lab.github.io/angular-syncopation/thumbnail.png",
    tags: ["ライフゲーム", "音楽"], note: ""
  },
  {
    date: "2026-12-06", kind: "manga",
    title: "時の澱", sub: "ときのおり",
    text: "千年後、魔法が当たり前になった世界。見習いの魔法使いミオが、山に残る古い水路式水力発電所を放水路から上流へ遡っていく漫画。全18話・293ページと副読本。",
    url: "https://unnameable-lab.github.io/tokinoori/", repo: "tokinoori",
    thumb: "https://unnameable-lab.github.io/tokinoori/ogp.jpg",
    tags: ["漫画", "水力", "土木"], note: ""
  },
  {
    date: "2026-12-04", kind: "about",
    title: "作品と研究・表現", sub: "Unnameable Lab について",
    text: "数式とコードで描く作品と、水と砂の研究。これまでにつくったものと、考えてきたことの一覧です。",
    url: "https://unnameable-lab.github.io/works/", repo: "works",
    thumb: "https://unnameable-lab.github.io/works/ogp.jpg",
    tags: ["経歴", "一覧"], note: ""
  },
  {
    date: "2026-12-04", kind: "study",
    title: "Berm", sub: "遡上域の砂",
    text: "砂浜の岸沖断面を十数万粒の砂で作り、潮が上下するなかで波が砂を運ぶ様子を見る作品。2009年の海岸工学講演会論文を、波を数値で解いて動かしました。",
    url: "https://unnameable-lab.github.io/unnameable-lab-berm/", repo: "unnameable-lab-berm",
    thumb: "https://unnameable-lab.github.io/unnameable-lab-berm/berm_thumb.png",
    tags: ["海岸", "漂砂", "WebGPU"], note: ""
  },
  {
    date: "2026-11-30", kind: "art",
    title: "Oroshi", sub: "",
    text: "わさびを一本、鮫皮でおろす。削るたびに、わさびが少しずつ本音を言います。辛みは細胞を壊した瞬間に生まれ、数分で消えていく。",
    url: "https://unnameable-lab.github.io/unnameable-lab-oroshi/", repo: "unnameable-lab-oroshi",
    thumb: "https://unnameable-lab.github.io/unnameable-lab-oroshi/thumb.png",
    tags: ["わさび", "水"], note: ""
  },
  {
    date: "2026-11-29", kind: "art",
    title: "Samidare", sub: "五月雨をあつめて涼し／早し最上川",
    text: "地形は描かず、本物の標高データに雨を降らせて流れた跡だけを残す。しばらく見ていると、最上川と山形の形が浮かんできます。",
    url: "https://unnameable-lab.github.io/unnameable-lab-samidare/", repo: "unnameable-lab-samidare",
    thumb: "https://unnameable-lab.github.io/unnameable-lab-samidare/thumb.jpg",
    tags: ["川", "標高データ", "芭蕉"], note: ""
  },
  {
    date: "2026-11-27", kind: "art",
    title: "Liquid Strata", sub: "積もる生命",
    text: "ライフゲームが阿蘇の地層を積む。上は生きている平面、下はその歴史の断面。ときどき、ブワッと流されます。",
    url: "https://unnameable-lab.github.io/unnameable-lab-liquid-strata/", repo: "unnameable-lab-liquid-strata",
    thumb: "https://unnameable-lab.github.io/unnameable-lab-liquid-strata/ogp.jpg",
    tags: ["ライフゲーム", "地層", "阿蘇"], note: ""
  },
  {
    date: "2026-11-24", kind: "art",
    title: "Liquid Cosmos", sub: "流れる宇宙",
    text: "美術館で見たLEDの柱の映像の質感を、数式だけのWebGLシェーダーで追いかけたもの。点渦の物理、潮汐の分潮、虹色の薄膜。",
    url: "https://unnameable-lab.github.io/unnameable-lab-liquid-cosmos/", repo: "unnameable-lab-liquid-cosmos",
    thumb: "https://unnameable-lab.github.io/unnameable-lab-liquid-cosmos/ogp.jpg",
    tags: ["WebGL", "流体"], note: "落合陽一氏「リキッドユニバース」の同人作品（非公式）"
  },
{
    date: "2026-10", kind: "study",
    title: "ハエの全脳で、水から逃げる", sub: "シミュレーション",
    text: "公開されているハエの全脳モデル（約14万個の神経細胞の配線図）と体の物理シミュレーションをつなぎ、水がたまるアンダーパスから逃げられるかを試しました。同じ脳・同じ状況でも結果は毎回変わり、8回中1回は逃げ遅れます。",
    url: "https://unnameable-lab.github.io/works/fly.mp4", repo: "",
    thumb: "img/fly-brain.jpg",
    tags: ["脳", "防災", "動画"], note: "防災訓練で大人向けに上映"
  },
  {
    date: "2026-10-04", kind: "art",
    title: "みまもり隊 ぼうさいミッション", sub: "子ども向けの防災ゲーム",
    text: "大雨のとき、水はどこにたまる？ 停電でポンプが止まったアンダーパスを守るミッションと、雨を降らせてハザードマップを読み解くミッションの2本。ふりがな付きで、オフラインでも動きます。",
    url: "https://unnameable-lab.github.io/mamore-underpass/", repo: "mamore-underpass",
    thumb: "img/bousai-game.jpg",
    tags: ["ゲーム", "防災", "3D"], note: "市の総合防災訓練の展示ブース用"
  },
  {
    date: "2009", kind: "study",
    title: "遡上域の漂砂量", sub: "修士研究・査読付き論文",
    text: "茨城県波崎海岸の観測桟橋で2年以上計測した波と砂面のデータから、波打ち際で砂が岸へ寄るか沖へ逃げるかを調べました。「波形勾配の大きい波が侵食を起こす」という砂村・堀川の定説に対し、遡上域で測るとむしろ逆になることを実測で示しています。",
    url: "https://unnameable-lab.github.io/works/", repo: "",
    thumb: "img/thesis.jpg",
    tags: ["海岸", "漂砂", "波崎"], note: "土木学会論文集B2（海岸工学）Vol.65, 2009。Berm の元になった研究"
  }
];
