/*
  ここに1件ずつ積んでいきます。新しいものを上に足してください。

  {
    date:  "2026-12-08",          // できた日（年-月-日）
    kind:  "survey",              // art アート / gesaku ゲーム（遊びの作品） / manga 読み物（漫画・文章） / survey 考証（調査・分析：公開データで問いに答えたもの） / study 研究（研究材料：モデル・シミュレーション・模型の素材） / tool ツール / life 生活 / muen 無縁塚
    div:   "tochi",               // 考証だけに付ける小分け。chizu 地図 / machi 湯のまわり / yu 温泉 / utsuri 移り変わり（数十年の数字の変化） / tochi 土地（地名・地形・水の答え合わせ）
    era:   "name",                // 読んでいる時代（「時代の順」の層）。future これから / now いま / eighty この80年 / name 人が名を付けた時代 / land 地形ができた時代 / rock 岩ができた時代。
                                  // 書かなければ「地下水」（式・道具・流れの作品など、時代を持たないもの）に入る。children にも書ける（断面図でその層にも名前が出る）
    title: "題名",
    sub:   "ひとことの副題",       // なくてもよい
    text:  "どんなものか。1〜2文",
    url:   "https://unnameable-lab.github.io/xxx/",   // まだ公開していなければ "" にすると「準備中」
    yt:    "動画ID",               // YouTube の動画だけ。カードを押すとサイトの中で再生する。children の中にも書ける。なければ書かない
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
    /* 曲を足すときは children の先頭に1つ足すだけ。大きな絵・日付・リンクは、先頭の曲から自動で入る */
    date: "2027-01-02", kind: "art",
    title: "音楽", sub: "オリジナル曲のミュージックビデオ",
    text: "青いモザイク、水の橋、波と砂、隧道、川、天気、石と水、月、りんご。作詞作曲から絵と映像まで、Unnameable Lab で作った曲。押すと、このページの中で再生します。",
    url: "", repo: "", thumb: "",
    tags: ["音楽", "曲", "歌", "MV", "動画", "YouTube"], note: "音が出ます",
    children: [
      { no: "", date: "2027-01-02", title: "青の目地", thumb: "img/ao-no-meji-mv.jpg",
        text: "3分38秒。ばらばらの青い欠片が、ひとつぶずつ光ったまま、やがてひとつの橋になる。ピアノ・ストリングス・バンドの、男女デュエットのピアノポップ",
        url: "https://youtu.be/z_QjE0B1Eys", yt: "z_QjE0B1Eys",
        tags: ["ポップ", "ピアノポップ", "デュエット", "ピアノ", "ストリングス", "バンド", "モザイク", "タイル", "目地", "橋", "石", "水", "光", "青"] },
      { no: "", date: "2027-01-01", title: "水の橋", thumb: "img/mizu-no-hashi-mv.jpg",
        text: "3分36秒。水だけが渡っていく石の橋を架けたふたりが、下流と上流へ分かれていく。和楽器とバンドの、男女デュエットの和風ロック",
        url: "https://youtu.be/KH7z0cbFGqE", yt: "KH7z0cbFGqE",
        tags: ["ロック", "和風ロック", "デュエット", "和楽器", "バンド", "水路", "水路橋", "石造", "樋", "橋", "水", "川", "花", "桜"] },
      { no: "", date: "2027-01-01", title: "移動限界", thumb: "img/idou-genkai-mv.jpg",
        text: "3分9秒。沖で生まれたうねりと、山から川を下った0.2ミリの砂。動き続けて浜になるまでを歌う、男女デュエットのシンフォニックロック",
        url: "https://youtu.be/G1YqfNq1kus", yt: "G1YqfNq1kus",
        tags: ["ロック", "シンフォニックロック", "デュエット", "ピアノ", "チェロ", "ストリングス", "波", "砂", "海", "海岸", "漂砂", "平衡勾配", "シールズ数", "海岸工学"] },
      { no: "", date: "2026-12-31", title: "夜が明ける前に", thumb: "img/yoake-mv.jpg",
        text: "3分1秒。岩の向こうの川をめざして、父の鎚で隧道を掘る少年と、待つ人たちの群像劇。ピアノ・チェロ・オーケストラ・合唱のシンフォニックロック",
        url: "https://youtu.be/icTZak6Iplc", yt: "icTZak6Iplc",
        tags: ["ロック", "シンフォニックロック", "ミュージカル", "オーケストラ", "合唱", "ピアノ", "チェロ", "隧道", "トンネル", "水", "鎚", "和風"] },
      { no: "", date: "2026-12-31", title: "ゆっくり落ちる いなずま", thumb: "img/inazuma-mv.jpg",
        text: "3分22秒。百万年かけて海へ落ちる最上川を、ゆっくり落ちる稲妻に見立てた。琴・三味線・シンセ・バンドの和風エレクトロ・ロック",
        url: "https://youtu.be/Qt7zjMG6hF8", yt: "Qt7zjMG6hF8",
        tags: ["ロック", "和風ロック", "エレクトロ", "箏", "最上川", "山形", "吾妻山", "酒田", "川", "雷"] },
      { no: "", date: "2026-12-30", title: "丸をひとつ", thumb: "img/maru-hitotsu-mv.jpg",
        text: "3分57秒。雪と雨と春をくり返す空を、天気の帳面に丸ひとつで綴る。ギター・ピアノ・ストリングスのフォークポップ",
        url: "https://youtu.be/rvdUGfOfH3Y", yt: "rvdUGfOfH3Y",
        tags: ["アコースティック", "フォーク", "ダリヤ", "ダリア", "水"] },
      { no: "", date: "2026-12-30", title: "石と水の夜", thumb: "img/ishi-mizu-mv.jpg",
        text: "4分31秒。留まる石と、流れる水。相反するふたりが月夜の境内で交差する、男女ツインボーカルの和風ロック",
        url: "https://youtu.be/xKz7-i9tgGk", yt: "xKz7-i9tgGk",
        tags: ["ロック", "バンド", "デュエット", "エレキギター", "ベース", "ドラム"] },
      { no: "", date: "2026-12-30", title: "月はひとつで 糸はたくさん", thumb: "img/tsuki-ito-mv.jpg",
        text: "5分。ちがう夜から来た6人が、ひとつの月の下で音を合わせる。三味線・バイオリン・チェロ・箏・コントラバス・ハープ",
        url: "https://youtu.be/N-jNWmVOBRg", yt: "N-jNWmVOBRg",
        tags: ["和楽器", "弦楽器", "琴", "バンド"] },
      { no: "", date: "2026-12-29", title: "りんごを半分ずつ", thumb: "img/ringo-mv.jpg",
        text: "3分5秒。ここで生きると決めた人と、ここを出ようと決めた人。夜明けの町と汽車が舞台の男女デュエット",
        url: "https://youtu.be/QrwDAmVmCyE", yt: "QrwDAmVmCyE",
        tags: ["鐘"] }
    ]
  },
  {
    date: "2026-12-30", kind: "manga", era: "eighty",
    title: "世界の無縁塚", sub: "役を失った土木、14件",
    text: "川が引っ越した橋、列車が来なかった地下鉄、海に置いていかれた港。14件のうち、本体が壊れて役を失ったのは4つだけだった。何に裏切られ、そのあと何になったかを、写真と根拠つきで並べた塚。",
    url: "https://unnameable-lab.github.io/sekai-muenzuka/", repo: "",
    thumb: "img/sekai-muenzuka-art.jpg",
    tags: ["土木", "失敗", "世界", "橋", "ダム", "運河", "無縁塚"], note: ""
  },
  {
    date: "2026-12-30", kind: "life", era: "now",
    title: "声の家計簿", sub: "話すと、返事がくる",
    text: "銀貨を押して「昨日ランチ950円とコーヒー400円」と話すと、日付と金額を読み取って、1件ずつ書き留める。青い子の雫が買い物にひとこと返し、桃色の子の玻璃が積もった数字を読む。話した言葉もいっしょに残るので、あとから読み返せる。",
    url: "https://unnameable-lab.github.io/koe-kakeibo/", repo: "",
    thumb: "koe-kakeibo/samune-2.jpg",
    tags: ["お金", "家計簿", "音声入力", "声", "買い物", "ブラウザで動く"], note: "記録は、その端末のブラウザの中だけに残ります"
  },
  {
    date: "2026-12-30", kind: "life", era: "now",
    title: "水の町医者", sub: "川はあふれていないのに、町に水がたまる",
    text: "それが内水氾濫です。雨の強さと川の水位を動かして、町に水がたまるしくみを確かめる。どの画面のどの数字を見るか、浸水センサーの選び方、水のことば、子ども向けの防災ゲームまで。",
    url: "https://unnameable-lab.github.io/mizu-no-machiisha/", repo: "mizu-no-machiisha",
    thumb: "https://unnameable-lab.github.io/mizu-no-machiisha/ogp.jpg",
    tags: ["内水", "内水氾濫", "水害", "防災", "浸水", "樋門", "川の水位", "浸水センサー", "キキクル", "雨"], note: "しくみを知るためのページです。避難の判断は、市町村と気象庁の情報で"
  },
  {
    date: "2026-12-28", kind: "gesaku", title: "午前零時のブラックジャック",
    sub: "十人のディーラーと、一晩だけの勝負",
    text: "ヒットかスタンドか。一晩に四回だけ、伏せ札をのぞいたり、次の一枚を仕込んだりできる。最後の卓を立つと、今夜の伝票が残る。",
    url: "https://unnameable-lab.github.io/midnight-blackjack/", repo: "",
    thumb: "midnight-blackjack/img/bar.webp", tags: ["ブラックジャック", "カードゲーム"], note: ""
  },
  {
    date: "2026-12-28", kind: "study", era: "now",
    title: "Opus 5.6にご飯を食べさせる", sub: "舌のないAIの、卵かけご飯",
    text: "AIに固有の、食の好みを探す実験。卵かけご飯を8つの味と14の米で食べさせ、だれも食べたことのない食べものも選ばせました。好きだったのは、混ざりきっていないもの。",
    url: "https://unnameable-lab.github.io/tamago/", repo: "",
    thumb: "img/tamago-art.jpg",
    tags: ["卵かけご飯", "TKG", "つや姫", "青天の霹靂", "米", "銘柄", "ご飯", "卵", "醤油", "かつお節", "好み", "味", "食べもの", "AI", "Claude", "Opus 5.6", "直感", "実験"], note: "感想はAIの印象で、測った値ではありません",
    children: [
      { no: "Ⅰ", date: "2026-12-28", title: "8つの味", thumb: "img/tamago-fuda.jpg", text: "つや姫は14の米のどこにいて、何をのせるか。いちばんは、醤油を半分にして、かつお節を1g。", url: "https://unnameable-lab.github.io/tamago/" },
      { no: "Ⅱ", date: "2026-12-28", title: "14の米", thumb: "img/tamago-kome-fuda.jpg", text: "Opus 5.6は軽いところで決めて、理由をあとから足す。", url: "https://unnameable-lab.github.io/tamago/kome/" }
    ]
  },
  {
    date: "2026-12-28", kind: "study",
    title: "波のあと", sub: "砂浜の実験",
    text: "さざ波・うねり・大波を浜へ送り、砂をひと筋採って、残った縞からどの波が来たかを読む実験。採った砂は標本帳に残り、2本を並べて見比べられます。Berm をもとにした別の作品です。",
    url: "https://unnameable-lab.github.io/nami-no-ato/", repo: "",
    thumb: "img/nami-no-ato.jpg",
    tags: ["海岸", "砂浜", "波", "漂砂", "地層", "標本", "Berm"], note: "堆積と侵食は簡略模型です"
  },
  {
    date: "2026-12-27", kind: "manga", era: "name",
    title: "魔女と薬と毒", sub: "同じ一語と、体の守り",
    text: "薬も毒も魔法も、古代ギリシャでは同じ一語だった。それが分かれていき、薬を知る女性が医学から外されるまでの歴史と、毒を持つ生き物が自分をどう守っているか。人間は毒への守りを体の外にも作り、それを誰が握るかでもめてきた、という四話。",
    url: "https://unnameable-lab.github.io/majo/", repo: "",
    thumb: "img/majo-art.jpg",
    tags: ["魔女", "薬", "毒", "歴史", "魔女狩り", "薬草", "ヒ素", "麻酔", "華岡青洲", "蠱毒", "トリカブト", "ことば", "昆虫", "進化", "ミツバチ", "カエル", "女性と医学", "鉱山", "石見銀山", "土呂久", "正倉院", "附子", "高札", "アイヌ"], note: "草や毒の作り方・量は載せていません",
    children: [
      { no: "Ⅰ", date: "2026-12-27", title: "ことばと人", thumb: "img/majo-art.jpg", text: "薬も毒も魔法も、もとは同じ一語だった。女性が医学から外された経緯と、有名な話7つの答え合わせ。", url: "https://unnameable-lab.github.io/majo/" },
      { no: "Ⅱ", date: "2026-12-27", title: "毒と体", thumb: "img/majo-doku-art.jpg", text: "毒を持つ生き物は、まず自分を守っている。人間は、その守りを体の外にも作った。", url: "https://unnameable-lab.github.io/majo/doku/" },
      { no: "Ⅲ", date: "2026-12-27", title: "ヒ素の道", text: "山から出た白い粉が、薬と毒と村の土へ。アンデスでは体が適応し、日本の山では堰堤と予算が体の代わりをしている。", url: "https://unnameable-lab.github.io/majo/hiso/" },
      { no: "Ⅳ", date: "2026-12-27", title: "毒の札", text: "江戸の高札五枚のうち一枚は毒薬の札。正倉院の猛毒から、同じ物を使い道で分けるいまの法律まで。", url: "https://unnameable-lab.github.io/majo/fuda/" }
    ]
  },
  {
    date: "2026-12-27", kind: "study", era: "land",
    title: "最上川の蛇腹", sub: "河口から源流まで、一本に伸ばす",
    text: "最上川を河口の酒田から約240km、まっすぐに伸ばした縦断図。横に送ると10kmごとの折り目で上流へ進む。谷の広さを太さにすると、盆地と狭い谷が数珠のように交互に並んだ。いつか紙の蛇腹にするための下書き。",
    url: "https://unnameable-lab.github.io/mogami/", repo: "",
    thumb: "img/mogami-jabara-art.jpg",
    tags: ["最上川", "川", "縦断図", "地形", "標高", "山形", "狭窄部", "蛇腹"], note: "約60m刻みの標高から計算した川筋で、長さや境目は目安です。浸水の危険はハザードマップで確かめてください"
  },
  {
    date: "2026-12-27", kind: "art",
    title: "Liquid Leak", sub: "柱から漏れる",
    text: "夜の公園に立つ光る柱に触れると、その高さに穴があく。液体はトリチェリの式どおりの速さで上向き30°に噴き出し、上の穴は手前に落ち、下の穴ほど遠くへ飛びます。落ちた場所には飛距離の数字が出て、左下に横から見た図が出ます。地面には薄い緑の水たまりが広がり、漏れた分だけ柱の水位が下がって、放っておくと戻ります。",
    url: "https://unnameable-lab.github.io/liquid-leak/", repo: "",
    thumb: "img/liquid-leak-4.jpg",
    tags: ["WebGL", "水理", "トリチェリ", "噴流", "流れ", "二次創作", "リキッドユニバース"], note: "落合陽一《リキッドユニバース：蒼氓蟲譜》（TOKYO LIGHTS 2026・新宿中央公園、LEDビジョン：株式会社セイビ堂）の雰囲気を借りた二次創作です。蓮の絵と仕掛けは Unnameable Lab のもので、公式の作品ではありません。曲は The Gate to the Abyss（絵を押すと鳴ります）。柱を幅0.8m・厚さ0.1m・高さ3.2mの水槽、穴を0.002m²・流量係数0.62として計算しています。寸法は絵に合わせて置いた値です。水平に出すと中ほどの穴がいちばん遠くへ飛ぶので、口を上向き30°にしてあります（30°以上で、下の穴ほど遠くなります）"
  },
  {
    date: "2026-12-27", kind: "gesaku",
    title: "にじむ墨", sub: "書いたものは、消せません",
    text: "指で書くと、紙の繊維に沿って墨がにじむ。ゆっくり書くとにじみ、速く書くとかすれ、止めると溜まる。案内役がとめ・はね・はらいを解説し、一画ごとに何の技法だったかを見立てる。紙を替えて同じ手の動きを書き直すと、にじみ方の違いは紙と偶然のぶんだけになる。",
    url: "https://unnameable-lab.github.io/sumi/", repo: "",
    thumb: "img/sumi-art.jpg",
    tags: ["墨", "書", "紙", "触って遊ぶ"], note: "絵は画像生成、墨と紙はコードで描いています"
  },
  {
    date: "2026-12-27", kind: "study", era: "rock",
    title: "石灰の経路", sub: "地盤改良を、石灰石の移動として見る",
    text: "地盤改良の材料をたどると、石灰石の山に行きつく。山から窯へ、窯から船に乗って遠くの港へ。その経路を地図に引いていくシリーズ。地面の下に入った量を大きな工事と家から数え、海の外へ出た分と、石灰石の代わりになるスラグは世界地図で追う。",
    url: "https://unnameable-lab.github.io/sekkai/", repo: "", thumb: "img/sekkai-art.jpg",
    tags: ["地盤改良", "石灰石", "セメント", "港", "地図"], note: "船の量は港湾統計、海外との行き来は国連の貿易統計の、どちらも2025年の値。山と窯のつながりは一部未照合。地面の下の量は見積もり",
    children: [
      { no: "壱", date: "2026-12-27", title: "山から窯まで", thumb: "img/sekkai-art.jpg",
        text: "石灰石の山と窯は、多くが短い線で結ばれている。山を持たない窯もある",
        url: "https://unnameable-lab.github.io/sekkai/" },
      { no: "弐", date: "2026-12-27", title: "船の道", thumb: "img/sekkai-fune-art.jpg",
        text: "東京湾に船で着くセメントは、平均で約810km先から来る",
        url: "https://unnameable-lab.github.io/sekkai/fune/" },
      { no: "参", date: "2026-12-27", title: "地面の下", thumb: "img/sekkai-chika-art.jpg",
        text: "新しい家の足もとに1年で入る固化材は、羽田のD滑走路1本分ほど（見積もり）",
        url: "https://unnameable-lab.github.io/sekkai/chika/" },
      { no: "肆", date: "2026-12-27", title: "海の向こう", thumb: "img/sekkai-sekai-art.jpg",
        text: "日本の石灰は、年1,433万tが海を渡る。入ってくるのは44万t",
        url: "https://unnameable-lab.github.io/sekkai/sekai/" },
      { no: "伍", date: "2026-12-27", title: "スラグの道", thumb: "img/sekkai-slag-art.jpg",
        text: "日本の水砕スラグは、およそ6割が海の外へ出ていく",
        url: "https://unnameable-lab.github.io/sekkai/slag/" }
    ]
  },
  {
    date: "2026-12-26", kind: "survey", div: "machi", era: "name",
    title: "湯のまわりを解く", sub: "湯の街で出会うものを、式に入れる",
    text: "温泉街の卓球、射的、まんじゅう、湯けむり。湯のまわりのものを、式で解いたシリーズ。入口に、6つのまとめの図と、熱さ・時間・長さ・重さのものさし、65の答えがある。",
    url: "https://unnameable-lab.github.io/toku/", repo: "", thumb: "img/yt-list.jpg",
    tags: ["温泉街", "温泉卓球", "射的", "間欠泉", "吊り橋", "温泉まんじゅう", "湯けむり", "駅そば", "計算"], note: "54の題材。温泉の11と合わせて65",
    children: [
      { no: "", n: 11, date: "2026-12-26", title: "湯の科学（11）", thumb: "img/ye-kagaku.jpg",
        text: "間欠泉・湯の花・サウナ・湯に浮く体・湯冷め・金の湯・砂むし・楊貴妃の湯・温泉プール・竹・湯と焼き入れ",
        url: "https://unnameable-lab.github.io/toku/#kagaku" },
      { no: "", n: 9, date: "2026-12-26", title: "宿（9）", thumb: "img/ye-yado.jpg",
        text: "長い廊下の宿・岩風呂・風呂の歌・鍵・温泉卓球・りんご風呂・宿選び・宿の婚礼・雀のお宿",
        url: "https://unnameable-lab.github.io/toku/#yado" },
      { no: "", n: 11, date: "2026-12-26", title: "温泉街（11）", thumb: "img/ye-machi.jpg",
        text: "射的・外湯めぐり・石段の街・銭湯・富士山のペンキ絵・お化け屋敷・湯の街の鐘・妖怪・初詣・隠し湯・秘湯",
        url: "https://unnameable-lab.github.io/toku/#machi" },
      { no: "", n: 6, date: "2026-12-26", title: "食べもの（6）", thumb: "img/ye-tabemono.jpg",
        text: "温泉まんじゅう・湯上がりの牛乳・土産物屋・ラーメン・駅そば・田んぼ",
        url: "https://unnameable-lab.github.io/toku/#tabemono" },
      { no: "", n: 9, date: "2026-12-26", title: "道と土木（9）", thumb: "img/ye-michi.jpg",
        text: "トンネル・橋・吊り橋・ダム・坂・温泉行きの列車・時刻表・マンホール・解体",
        url: "https://unnameable-lab.github.io/toku/#michi" },
      { no: "", n: 8, date: "2026-12-26", title: "景色と季節（8）", thumb: "img/ye-keshiki.jpg",
        text: "星空の露天風呂・月・夜景・霧・海・桜・花火・雪",
        url: "https://unnameable-lab.github.io/toku/#keshiki" }
    ]
  },
  {
    date: "2026-12-26", kind: "survey", div: "yu", era: "name",
    title: "温泉の偏見", sub: "玉川の湯口ひとつから、23万世帯ぶんの給湯にあたる熱が出ている",
    text: "温泉を湧出量・泉温・pHの3つの数字で並べ、湧く湯を水から沸かすとしたら要る熱に直した。好きな湯に印をつけると、好みの範囲と次の候補が出る。92の湯のうち1つは実在しない。47都道府県の集計と、井戸213本の深さと泉温の図つき。",
    url: "https://unnameable-lab.github.io/onsen/", repo: "", thumb: "img/onsen-art.jpg",
    tags: ["温泉", "水", "熱", "地図"], note: "最初の版。数字を拾えた湯だけを置いた。湯ごとに皮肉な魅力つき",
    children: [
      { no: "本編", date: "2026-12-26", title: "温泉の偏見", thumb: "img/onsen-art.jpg",
        text: "玉川の湯口ひとつから、23万世帯ぶんの給湯にあたる熱が出ている",
        url: "https://unnameable-lab.github.io/onsen/" },
      { no: "壱", date: "2026-12-26", title: "温泉を解く 数学と物理", thumb: "img/ye-o-1.jpg",
        text: "深い井戸がぬるいわけの4分の3は、管の中にはない",
        url: "https://unnameable-lab.github.io/onsen/toku/" },
      { no: "弐", date: "2026-12-26", title: "温泉を解く 法律", thumb: "img/ye-o-2.jpg",
        text: "1,000m掘れば、95%は法律上の「温泉」になる",
        url: "https://unnameable-lab.github.io/onsen/toku/houritsu/" },
      { no: "参", date: "2026-12-26", title: "温泉を解く 地質", thumb: "img/ye-o-3.jpg",
        text: "火山に近くても、湯は熱くならない。変わるのは酸っぱさだけ",
        url: "https://unnameable-lab.github.io/onsen/toku/chishitsu/" },
      { no: "肆", date: "2026-12-26", title: "温泉を解く 化学", thumb: "img/ye-o-4.jpg",
        text: "草津の川に毎日入れる石灰は、pHから計算した量の2倍を超える",
        url: "https://unnameable-lab.github.io/onsen/toku/kagaku/" },
      { no: "伍", date: "2026-12-26", title: "温泉を解く 生物", thumb: "img/ye-o-seibutsu.jpg",
        text: "源泉のままで魚がすめるのは、38湯のうち3湯だけ",
        url: "https://unnameable-lab.github.io/onsen/toku/seibutsu/" },
      { no: "陸", date: "2026-12-26", title: "温泉を解く 経済", thumb: "img/ye-o-keizai.jpg",
        text: "25℃の湯を沸かして出すと、燃料は1日2万円",
        url: "https://unnameable-lab.github.io/onsen/toku/keizai/" },
      { no: "漆", date: "2026-12-26", title: "温泉を解く ことば", thumb: "img/ye-o-kotoba.jpg",
        text: "温泉の名前にいちばん多い字は、やっぱり「湯」だった",
        url: "https://unnameable-lab.github.io/onsen/toku/kotoba/" },
      { no: "捌", date: "2026-12-26", title: "温泉を解く 歴史", thumb: "img/ye-o-rekishi.jpg",
        text: "玉川の湯は345年で1.6km³。琵琶湖の17分の1になった",
        url: "https://unnameable-lab.github.io/onsen/toku/rekishi/" },
      { no: "玖", date: "2026-12-26", title: "温泉を解く 音楽", thumb: "img/ye-o-ongaku.jpg",
        text: "湯気でいっぱいの浴室では、笛の音がほぼ半音上がる",
        url: "https://unnameable-lab.github.io/onsen/toku/ongaku/" },
      { no: "拾", date: "2026-12-26", title: "温泉を解く 料理", thumb: "img/ye-o-ryori.jpg",
        text: "70℃の湯なら、卵の黄身は17分で固まりはじめる",
        url: "https://unnameable-lab.github.io/onsen/toku/ryori/" },
      { no: "拾壱", date: "2026-12-26", title: "温泉を解く 心理", thumb: "img/ye-o-shinri.jpg",
        text: "満点の口コミ5件より、4.3点の200件のほうが当てになる",
        url: "https://unnameable-lab.github.io/onsen/toku/shinri/" }
    ]
  },
  {
    date: "2026-12-24", kind: "study", era: "now",
    title: "虫から見た土木", sub: "手・目・弔いの3話と、その続き",
    text: "川とダムと導水路を、そこに住む虫の側から見直す。壱は、川底に網を張るトビケラの手。弐は、ダムを粒に落とす複眼の目。参は、虫の字の町と虫塚の地図。",
    url: "https://unnameable-lab.github.io/mushi/", repo: "", thumb: "img/mushi-art.jpg",
    tags: ["虫", "川", "水力", "地図"], note: "導水路の試算は、虫の密度に川底の値を借りた目安",
    children: [
      { no: "壱", date: "2026-12-24", title: "虫の手", thumb: "img/mushi-te-art.jpg",
        text: "同じ虫が、川では石を縛り、水路では発電を1割止める",
        url: "https://unnameable-lab.github.io/mushi/te/" },
      { no: "弐", date: "2026-12-24", title: "虫の目", thumb: "img/mushi-me-art.jpg",
        text: "1km先の高さ100mのダムは、ミツバチには縦4粒、トンボには24粒",
        url: "https://unnameable-lab.github.io/mushi/me/" },
      { no: "参", date: "2026-12-24", title: "虫の弔い", thumb: "img/mushi-tomurai-art.jpg",
        text: "水の字を持つ町は2万4千。虫の字を持つ町は112しかない",
        url: "https://unnameable-lab.github.io/mushi/tomurai/" },
      { no: "肆", date: "2026-12-24", title: "にせの水面", thumb: "img/mushi-nise-art.jpg",
        text: "大規模太陽光は、水辺に寄ってはいない。それでも半分以上が、水面から300m以内にある",
        url: "https://unnameable-lab.github.io/mushi/nise/" },
      { no: "伍", date: "2026-12-24", title: "虫の背丈", thumb: "img/mushi-nagare-art.jpg",
        text: "導水路の壁に、虫が隠れられる遅い流れはない。それでも巣は、流れを1割変えた",
        url: "https://unnameable-lab.github.io/mushi/nagare/" },
      { no: "陸", date: "2026-12-24", title: "虫の時間", thumb: "img/mushi-jikan-art.jpg",
        text: "ヒトが1秒60コマで見ている放流を、ハエは240コマで見ている",
        url: "https://unnameable-lab.github.io/mushi/jikan/" }
    ]
  },
  {
    date: "2026-12-23", kind: "manga", era: "eighty",
    title: "建設投資と工事費の65年", sub: "名目は84兆円の9割まで戻った。実質では、まだ6割",
    text: "1960〜2025年度の建設投資を、建設工事費デフレーターで割り戻して実質にし、政権と政策の時期を帯で重ねた。ここ数年の名目の伸びは、ほとんどが値上がりの分。山と谷には年表の番号をつけた。",
    url: "https://unnameable-lab.github.io/kensetsu-toushi/", repo: "", thumb: "img/kensetsu-toushi-art.jpg",
    tags: ["建設", "統計", "物価"], note: "国土交通省の公表値をつないだもの。2015年度に系列の段差あり"
  },
  {
    date: "2026-12-23", kind: "manga", era: "eighty",
    title: "計算機のスペックを並べる", sub: "7つの角度から",
    text: "マイコン、ラズパイ、ゲーム機、スマホ、パソコン、そして80年前の最初の計算機。速さ・電気・脳・値段と目盛りを替えながら、同じ機械を並べ直した7ページ。パソコンに詳しくなければ「壱」から。",
    url: "https://unnameable-lab.github.io/spec/rekishi/", repo: "", thumb: "img/spec-rekishi-art-2.jpg",
    tags: ["コンピュータ", "図解", "入口"], note: "2026年12月時点の公開値。歴史の数字は丸めた値",
    children: [
      { no: "壱", date: "2026-12-23", title: "しくみと歴史", thumb: "img/spec-rekishi-art-2.jpg",
        text: "30トンの機械が、80年でポケットに入った。台所のたとえと年表でたどる、詳しくない人向けの入口",
        url: "https://unnameable-lab.github.io/spec/rekishi/" },
      { no: "弐", date: "2026-12-23", title: "数値の比較", thumb: "img/spec-art.jpg",
        text: "いちばん速いCPUは、ポケットの中にあった。同じ試験の点数で並べ、地球の生き物の重さとも比べた10枚の図",
        url: "https://unnameable-lab.github.io/spec/" },
      { no: "参", date: "2026-12-23", title: "電気で数える", thumb: "img/spec-denki-art.jpg",
        text: "最初の計算機1台は、小さな水力発電所を1基まるごと使っていた。使う電気を発電所の出力と並べる",
        url: "https://unnameable-lab.github.io/spec/denki/" },
      { no: "肆", date: "2026-12-23", title: "脳と並べる", thumb: "img/spec-nou-art.jpg",
        text: "スイッチの数はチンパンジーの脳に並んだ。つながりの数では、まだハエとマウスのあいだ",
        url: "https://unnameable-lab.github.io/spec/nou/" },
      { no: "伍", date: "2026-12-23", title: "値段で比べる", thumb: "img/spec-nedan-art.jpg",
        text: "80年下がり続けた計算機の値段が、2026年に上がった。1ドルで買える速さとメモリ",
        url: "https://unnameable-lab.github.io/spec/nedan/" },
      { no: "陸", date: "2026-12-23", title: "測る", thumb: "img/spec-hakaru-art.jpg",
        text: "ENIACなら1日半かかる連立方程式を、いまの機械は一瞬で解く。開くとその場で測る",
        url: "https://unnameable-lab.github.io/spec/hakaru/" },
      { no: "柒", date: "2026-12-23", title: "小さくなれた正体", thumb: "img/spec-chiisaku-art.jpg",
        text: "スイッチの作り方が2回変わって、計算機はポケットに入った。真空管、トランジスタ、チップとは何だったのか",
        url: "https://unnameable-lab.github.io/spec/chiisaku/" }
    ]
  },
  {
    date: "2026-12-23", kind: "tool",
    title: "クローラクレーン諸元帳", sub: "4.9t〜200t の代表6機種",
    text: "クローラクレーンの定格総荷重表、車体寸法、作業時質量と接地圧、分解して運ぶときのユニットごとの質量を、メーカー公表の仕様書から拾って一枚にまとめた。50t・70t・90t・120t・200tのラチスブーム機と、4.9tのテレスコピック機を見比べられる。",
    url: "https://unnameable-lab.github.io/crane/", repo: "",
    thumb: "img/crane-art.jpg",
    tags: ["クレーン", "仮設", "施工計画", "早見表"], note: "見比べと当たり付け用。作業計画には実機の仕様書・取扱説明書の値を使ってください"
  },
  {
    date: "2026-12-23", kind: "life", era: "future",
    title: "こどもNISAの設計", sub: "いくら積み立てて、何歳で渡すか",
    text: "子どもの年齢・毎月の積立・利回り・渡す年齢から、渡すときの額と、そのあと放置した場合の年齢ごとの額を出す。目標額から必要な積立も逆算できる。子どもは複数人並べられる。年60万円・合計600万円の上限と、18歳で積立が止まることを計算に入れている。",
    url: "https://unnameable-lab.github.io/kodomo-nisa/", repo: "",
    thumb: "img/kodomo-nisa-art.jpg",
    tags: ["お金", "複利", "ブラウザで動く"], note: "利回りは仮定。投資の助言ではない"
  },
  {
    date: "2026-12-23", kind: "life", era: "future",
    title: "資産形成", sub: "使う前に、そのお金の行き先を比べる",
    text: "欲しい物の値段や毎月の出費を、高配当株（配当は再投資）・投資信託・現金に回した場合の将来の価値で比べる。固定費を並べると、FIREの目標額のうちいくらがその分か、やめると何ヶ月早まるかが出る。年代・資産・積立の3つだけで試せる「かんたん」つき。入れた数字はその端末のブラウザにだけ残る。",
    url: "https://unnameable-lab.github.io/shisan/", repo: "",
    thumb: "img/shisan-art.jpg",
    tags: ["お金", "複利", "ブラウザで動く"], note: "利回りは仮定。投資の助言ではない"
  },
  {
    date: "2026-12-23", kind: "tool",
    title: "鋼材の検索", sub: "H形鋼・山留め材・鋼矢板・鋼管矢板・溝形鋼・山形鋼・角形鋼管ほか",
    text: "寸法や名前、必要な断面係数から鋼材を探す。断面積・単位質量・断面二次モーメント・断面係数・断面二次半径と断面図が出て、矢板は壁1mあたりの値でも比べられる。長さと数量を入れて、買う場合は公表の販売価格から、リースは入れた料率から概算の費用まで拾える。",
    url: "https://unnameable-lab.github.io/kouzai/", repo: "",
    thumb: "img/kouzai-art.jpg",
    tags: ["鋼材", "仮設", "断面性能", "ブラウザで動く"], note: "費用は質量×単価だけの目安。積算には物価資料や見積りを使ってください"
  },
  {
    date: "2026-12-23", kind: "tool",
    title: "流域面積", sub: "地図をタップして流域を切り出す",
    text: "地図上の一点を出口にして、そこへ水が集まる範囲を国土地理院の標高データ（10mメッシュ）から切り出し、面積・平均標高・最高標高を出す。場所は地名や住所で探せて、出口は近くの谷筋へ寄せる。複数の流域を足し引きでき、流域界はKML・GeoJSONで書き出せます。",
    url: "https://unnameable-lab.github.io/ryuiki/", repo: "",
    thumb: "img/ryuiki-art.jpg",
    tags: ["河川", "地形", "標高", "ブラウザで動く"], note: "平地や、用水・導水トンネルのある流域では当てになりません"
  },
  {
    date: "2026-12-23", kind: "tool",
    title: "等流計算", sub: "マニング式（矩形・台形・円形）",
    text: "断面・粗度係数・勾配を入れると、水深から流量、または流量から等流水深を出す。流速・径深・フルード数・限界水深と、断面図・H-Q曲線つき。どの条件がいちばん効くかを比べる感度分析と、粗度係数の表も付けた。",
    url: "https://unnameable-lab.github.io/touryu/", repo: "",
    thumb: "img/touryu-art.jpg",
    tags: ["河川", "水理", "ブラウザで動く"]
  },
  {
    date: "2026-12-22", kind: "study", era: "land",
    title: "実際の比率で見ると、盆地はほぼ真っ平らだった", sub: "川西町（山形県）の地形を3Dで回す",
    text: "山形県川西町とそのまわり約22km四方の地形を、国土地理院の標高データから3Dにした。高さを実際の比率にすると、標高200〜830mの山は見えても盆地の起伏は消える。10倍まで強調でき、触った場所の標高が出る。",
    url: "https://unnameable-lab.github.io/kawanishi-3d/", repo: "",
    thumb: "img/kawanishi-3d.jpg",
    tags: ["地形", "標高", "3D", "山形"], note: "紺の線は、同じ範囲を21枚に分けて3Dプリントする地形模型の区画です"
  },
  {
    date: "2026-12-21", kind: "manga", era: "name",
    title: "土地の答え合わせ", sub: "地名と地形を、データで確かめる",
    text: "水の名を持つ町はいまも低いのか、岩の色の地名はその色の岩の上にあるのか、川の力はどれだけ電気になっているのか。土地について思っていたことを、全国のデータで一つずつ確かめた5話。",
    url: "https://unnameable-lab.github.io/mizu-chimei/kotae/", repo: "",
    thumb: "img/mizu-kotae-art.jpg",
    tags: ["地名", "地形", "地質", "標高", "土地利用", "宅地化", "水力", "流域", "包蔵水力", "水", "雨水", "集計", "地図の澱"], note: "地名や地図から危険を判断しないでください。浸水の危険はハザードマップで確かめてください",
    children: [
      { no: "壱", date: "2026-12-08", title: "水の地名は今も低いか", thumb: "img/mizu-kotae-art.jpg",
        text: "水の字を持つ全国24,569の町を標高と1976年の土地利用で。沼・潟・江・溝は低地の田と水辺に、沢・滝は山の谷底に寄っていた",
        url: "https://unnameable-lab.github.io/mizu-chimei/kotae/" },
      { no: "弐", date: "2026-12-08", title: "沼と池の田には、50年たっても家が建たなかった", era: "eighty", thumb: "img/mizu-takuchi-art.jpg?v=2",
        text: "1976年に田や水辺だった町の、2021年までの宅地化。沼・潟・池の町は県内の町の半分から3分の2、台の町は1.4倍",
        url: "https://unnameable-lab.github.io/mizu-chimei/takuchi/" },
      { no: "参", date: "2026-12-08", title: "黒は黒い片岩、赤は火山岩、白は花崗岩の上に", era: "rock", thumb: "img/iro-chishitsu-art.jpg",
        text: "黒岩・赤岩・白石のような色の地名を全国の地質図で。黒1.9倍、赤1.6倍、白1.4倍。青だけはどの岩にも寄らなかった",
        url: "https://unnameable-lab.github.io/iro-chimei/maps/11-chishitsu/" },
      { no: "肆", date: "2026-12-08", title: "雨が山から海へ落ちる力の、2割を電気にしている", era: "land", thumb: "img/suiryoku-torishiro-art.jpg",
        text: "川の理論上の力は年に約4,100億kWh。使えると数える包蔵水力は33%、もう取っているのは22%",
        url: "https://unnameable-lab.github.io/suiryoku/torishiro/" },
      { no: "伍", date: "2026-12-21", title: "効く場所は、もう空いていない。空いている場所には、入れる理由がない", era: "now", thumb: "img/shintou-3.jpg",
        text: "浸透型の雨水施設が使える地形を、都市の8流域と地方で数えた。地形だけで見た上限",
        url: "https://unnameable-lab.github.io/shintou/" }
    ]
  },
  {
    date: "2026-12-19", kind: "muen",
    title: "無縁塚", sub: "解けなかったものを置く場所",
    text: "調べても読めなかった字、話せる人がもういなかった話、解けなかったズレ。形にならなかったものを、捨てずに一か所に置いておく塚。いまは波崎の砂、式の継ぎ目、名前のない山の三つ。",
    url: "https://unnameable-lab.github.io/muenzuka/", repo: "",
    thumb: "img/muenzuka.jpg",
    tags: ["解けなかったこと", "記録"], note: "土地にかかわるものは町の名前を伏せています"
  },
  {
    date: "2026-12-16", kind: "gesaku",
    title: "すずしろの花", sub: "障子が、曲で開く",
    text: "障子紙に白い花の影が大きく映り、曲の場面ごとに引き戸・市松・雪見・丸窓・波・両開きと開き方が変わる。突くか押さえ続けると、白・藍・紅・金・墨・花・霧の七つの場へ、色と仕掛けが丸ごと入れ替わる。外は桜島、江戸の夜の海、霧島の朝。",
    url: "https://unnameable-lab.github.io/unnameable-lab-suzushiro/", repo: "unnameable-lab-suzushiro",
    thumb: "img/suzushiro.jpg",
    tags: ["障子", "影", "音楽", "触って遊ぶ"], note: "音が出ます。絵は画像生成、影や障子はコードで描いています"
  },
  {
    date: "2026-12-12", kind: "tool",
    title: "波の遡上高の簡易計算", sub: "護岸・堤防と砂浜",
    text: "沖の波と海底・護岸の形を入れると、波がどの高さまで駆け上がるかを出す。護岸・堤防は高田の式・豊島らの図・改良仮想勾配法、砂浜はStockdonの式。周期を変えたときの表と断面図つき。",
    url: "https://unnameable-lab.github.io/soujou/", repo: "",
    thumb: "img/soujou.jpg",
    tags: ["海岸", "波", "ブラウザで動く"], note: "目安の計算です。図は印刷物から読み取った値です。浸水の危険はハザードマップで確かめてください"
  },
  {
    date: "2026-12-11", kind: "art",
    title: "Solid Universe", sub: "固まる宇宙",
    text: "流れる光の流体を冷やすと、流れの穏やかな所から結晶が育って凍っていく。渦の強い所ほど最後まで液体で残り、なぞってかき回せば凍るのを遅らせられる。タップで核を置き、固まった後のタップで融かす。",
    url: "https://unnameable-lab.github.io/unnameable-lab-solid-universe/", repo: "unnameable-lab-solid-universe",
    thumb: "img/solid-universe.jpg",
    tags: ["流体", "結晶", "WebGL", "触って遊ぶ"], note: "落合陽一氏「リキッドユニバース」から着想した同人作品（非公式）"
  },
  {
    date: "2026-12-11", kind: "gesaku",
    title: "Semi", sub: "セミロングって、僕のことですか。",
    text: "約三分で終わる、蝉の羽化のホラー短編。土の中の幼虫が丁寧語の皮肉を言いながら地上へ上がり、夜の幹で羽化し、抜け殻だけが残って話し続ける。画面を叩くと、地中の何かが一つ多く叩き返してくる。音つき。",
    url: "https://unnameable-lab.github.io/unnameable-lab-semi/", repo: "unnameable-lab-semi",
    thumb: "img/semi.jpg",
    tags: ["短編", "音", "触って遊ぶ"]
  },
  {
    date: "2026-12-11", kind: "tool",
    title: "水力リニューアル 許容工事費シミュレーター", sub: "停止パターンと目標PIRRから上限を逆算",
    text: "工事年数、渇水期だけ止める年と通年止める年の並び、売電単価を入れると、目標PIRRを満たすためにかけてよい工事費の上限を出す。FIT・FIP・制度外を切り替えられ、通年停止の年数と時期、PIRRと工事年数の感度表も並べる。",
    url: "https://unnameable-lab.github.io/renewal-capex/", repo: "renewal-capex",
    thumb: "img/renewal-capex-art.jpg",
    tags: ["水力", "事業性", "ブラウザで動く"], note: "概略比較用の簡易計算です。借入・物価上昇・市場価格の変動は含めていません"
  },
  {
    date: "2026-12-08", kind: "survey", div: "chizu", era: "name",
    title: "地図の澱", sub: "ちずのおり",
    text: "地名、土、川、発電所。地図の底にたまった土地の記憶を、データで一層ずつ掬いあげて確かめる物知りページ。地図シリーズの入口です。",
    url: "https://unnameable-lab.github.io/chizu/", repo: "chizu", thumb: "img/chizu-cover.jpg",
    tags: ["地図", "入口"], note: "",
    children: [
      { no: "壱", date: "2026-12-07", title: "色地名の地図シリーズ", thumb: "https://unnameable-lab.github.io/chizu/img/card-iro.webp?v=2",
        text: "色の字を含む5,182の地名を、地価・土・方位・鉱山・水・時代・草木・温泉・崩れ・対の10枚の地図で答え合わせ",
        url: "https://unnameable-lab.github.io/iro-chimei/" },
      { no: "弐", date: "2026-12-08", title: "日本の水力発電所マップ", era: "now", thumb: "https://unnameable-lab.github.io/chizu/img/card-suiryoku.webp?v=3",
        text: "既設の水力発電所・FIT認定の水力・ダムを、自然公園や送電線と重ねた地図",
        url: "https://unnameable-lab.github.io/suiryoku/" },
      { no: "参", date: "2026-12-08", title: "日本の発電所マップ（全電源）", era: "now", thumb: "https://unnameable-lab.github.io/chizu/img/card-dengen.webp?v=2",
        text: "水力・原子力・火力・地熱・風力・太陽光・バイオマスの発電所を一枚に重ね、出力順に並べ替えられる地図",
        url: "https://unnameable-lab.github.io/dengen/" },
      { no: "肆", date: "2026-12-08", title: "水の地名", thumb: "https://unnameable-lab.github.io/chizu/img/card-mizu.webp?v=2",
        text: "川・沢・池・沼・浦・津・泉・井。水の字を含む全国24,569の町を6つのまとまりで地図に。町の5つに1つは名前に水を持っている",
        url: "https://unnameable-lab.github.io/mizu-chimei/" }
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
    date: "2026-12-06", kind: "manga", era: "future",
    title: "時の澱", sub: "ときのおり",
    text: "千年後、魔法が当たり前になった世界。見習いの魔法使いミオが、山に残る古い水路式水力発電所を放水路から上流へ遡っていく漫画。全18話・293ページと副読本。",
    url: "https://unnameable-lab.github.io/tokinoori/", repo: "tokinoori",
    thumb: "https://unnameable-lab.github.io/tokinoori/ogp.jpg",
    tags: ["漫画", "水力", "土木"], note: ""
  },
  {
    date: "2026-12-04", kind: "study", era: "eighty",
    title: "Berm", sub: "遡上域の砂",
    text: "砂浜の岸沖断面を十数万粒の砂で作り、潮が上下するなかで波が砂を運ぶ様子を見る作品。2009年の海岸工学講演会論文を、波を数値で解いて動かしました。",
    url: "https://unnameable-lab.github.io/unnameable-lab-berm/", repo: "unnameable-lab-berm",
    thumb: "https://unnameable-lab.github.io/unnameable-lab-berm/berm_thumb.png",
    tags: ["海岸", "漂砂", "WebGPU"], note: ""
  },
  {
    date: "2026-11-30", kind: "gesaku",
    title: "Oroshi", sub: "",
    text: "わさびを一本、鮫皮でおろす。削るたびに、わさびが少しずつ本音を言います。辛みは細胞を壊した瞬間に生まれ、数分で消えていく。",
    url: "https://unnameable-lab.github.io/unnameable-lab-oroshi/", repo: "unnameable-lab-oroshi",
    thumb: "https://unnameable-lab.github.io/unnameable-lab-oroshi/thumb.png",
    tags: ["わさび", "水"], note: ""
  },
  {
    date: "2026-11-29", kind: "art", era: "land",
    title: "Samidare", sub: "五月雨をあつめて涼し／早し最上川",
    text: "地形は描かず、本物の標高データに雨を降らせて流れた跡だけを残す。しばらく見ていると、最上川と山形の形が浮かんできます。",
    url: "https://unnameable-lab.github.io/unnameable-lab-samidare/", repo: "unnameable-lab-samidare",
    thumb: "https://unnameable-lab.github.io/unnameable-lab-samidare/thumb.jpg",
    tags: ["川", "標高データ", "芭蕉"], note: ""
  },
  {
    date: "2026-11-27", kind: "art", era: "rock",
    title: "Liquid Strata", sub: "積もる生命",
    text: "ライフゲームが阿蘇の地層を積む。上は生きている平面、下はその歴史の断面。ときどき、ブワッと流されます。",
    url: "https://unnameable-lab.github.io/unnameable-lab-liquid-strata/", repo: "unnameable-lab-liquid-strata",
    thumb: "https://unnameable-lab.github.io/unnameable-lab-liquid-strata/ogp.jpg",
    tags: ["ライフゲーム", "地層", "阿蘇"], note: ""
  },
  {
    date: "2026-12-08", kind: "tool",
    title: "自立式土留めの簡易計算", sub: "Changの方法（鋼矢板・親杭）",
    text: "掘削深さと地層を入れると、自立式の土留め壁の根入れ長・最大曲げモーメント・頭部変位を出す。側圧・曲げモーメント・変位を深さ方向に並べて描き、表はExcelに貼れる。",
    url: "https://unnameable-lab.github.io/dodome/",
    thumb: "img/dodome-art.jpg",
    tags: ["仮設", "土留め", "ブラウザで動く"]
  },
  {
    date: "2026-12-08", kind: "tool",
    title: "不等流計算", sub: "標準逐次法（常流・射流・跳水）・分割断面法",
    text: "横断面と流量を入れると、水面形を計算して縦断図に描く。常流は下流から、射流は上流から追い、比力で跳水の位置を決める。粗度の違う高水敷も分けて扱い、天端との余裕まで出す。",
    url: "https://unnameable-lab.github.io/futouryu/",
    thumb: "img/futouryu-art.jpg",
    tags: ["河川", "水理", "ブラウザで動く"]
  },
  {
    date: "2026-12-08", kind: "tool",
    title: "円弧すべりの簡易計算", sub: "ブラウザで動く自作の計算ソフト",
    text: "地表面・地層・水位を入れると、最小安全率の円を総当たりで探して描く。修正フェレニウス法と簡易ビショップ法の両方を出し、スライスの内訳はExcelに貼れる形でコピーできます。",
    url: "https://unnameable-lab.github.io/enko/", repo: "",
    thumb: "img/enko-art.jpg",
    tags: ["斜面安定", "円弧すべり", "道具"], note: "簡易計算です。設計に使うときは基準に沿った方法と別のプログラムでも確かめてください"
  },
  {
    date: "2026-12-03", kind: "tool",
    title: "平面骨組み解析", sub: "ブラウザで動く自作の計算ソフト",
    text: "節点・部材・荷重を表に打ち込むと、変形と曲げ・せん断・軸力の図がその場で出る平面骨組みの解析。仮締切や桟橋の検討のために作りました。結果はExcelに貼れる形でコピーできます。",
    url: "https://unnameable-lab.github.io/honegumi/", repo: "",
    thumb: "img/honegumi-art.jpg",
    tags: ["構造計算", "骨組み", "道具"], note: "線形弾性・微小変形の計算です。設計に使うときは別の方法でも確かめてください"
  },
  {
    date: "2026-11-26", kind: "art",
    title: "Liquid Life", sub: "流れる生命",
    text: "コンウェイのライフゲーム（B3/S23）が、油膜の流れに色を流し込む。生まれたセルの色が虹色の膜に広がり、曲の低音に合わせて種が落ちます。",
    url: "https://unnameable-lab.github.io/liquid-life/", repo: "",
    thumb: "img/liquid-life.jpg",
    tags: ["ライフゲーム", "WebGL", "音楽"], note: ""
  },
  {
    date: "2026-11-05", kind: "art",
    title: "Liquid Grain", sub: "流れる木目",
    text: "木目を、節のまわりを回り込む流れの線として描く。節をドラッグすると木目が組み替わり、光の粒が節で散乱します。",
    url: "https://unnameable-lab.github.io/liquid-grain/", repo: "",
    thumb: "img/liquid-grain.jpg",
    tags: ["WebGL", "流線", "木"], note: ""
  },
  {
    date: "2026-11-03", kind: "art",
    title: "Liquid Veil", sub: "跳ねる水膜",
    text: "ホースの水がおもちゃに当たって広がる水膜を、Taylorの水膜方程式とはためき・破断の式だけで描く。流量や表面張力を変えると、膜の形と飛沫が変わります。",
    url: "https://unnameable-lab.github.io/liquid-veil/", repo: "",
    thumb: "img/liquid-veil.jpg",
    tags: ["WebGL", "水膜", "表面張力"], note: ""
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
    date: "2026-10", kind: "study", era: "now",
    title: "ハエの全脳で、水から逃げる", sub: "シミュレーション",
    text: "公開されているハエの全脳モデル（約14万個の神経細胞の配線図）と体の物理シミュレーションをつなぎ、水がたまるアンダーパスから逃げられるかを試しました。同じ脳・同じ状況でも結果は毎回変わり、8回中1回は逃げ遅れます。",
    url: "https://unnameable-lab.github.io/works/fly.mp4", repo: "",
    thumb: "img/fly-brain.jpg",
    tags: ["脳", "防災", "動画"], note: "防災訓練で大人向けに上映"
  },
  {
    date: "2026-10-04", kind: "life", era: "now",
    title: "みまもり隊 ぼうさいミッション", sub: "子ども向けの防災ゲーム",
    text: "大雨のとき、水はどこにたまる？ 停電でポンプが止まったアンダーパスを守るミッションと、雨を降らせてハザードマップを読み解くミッションの2本。ふりがな付きで、オフラインでも動きます。",
    url: "https://unnameable-lab.github.io/mamore-underpass/", repo: "mamore-underpass",
    thumb: "img/bousai-game.jpg",
    tags: ["ゲーム", "防災", "3D"], note: "市の総合防災訓練の展示ブース用"
  },
  {
    date: "2009-09-01", kind: "study", era: "eighty",
    title: "沖の波では、砂の行き先は分からなかった", sub: "波崎海岸の遡上域の漂砂（修士研究）",
    text: "波崎の観測桟橋で2年半とり続けた波と砂面の記録から、汀線の砂が沖へ行くか岸へ来るかを決めるものを探した。砂村のCパラメータでも砕波帯の波でも分からず、遡上域の波の形でだけ分かれた。",
    url: "https://unnameable-lab.github.io/hazaki-2009/",
    thumb: "img/hazaki-2009-art.jpg",
    tags: ["海岸", "漂砂", "現地観測"], note: "土木学会論文集B2（海岸工学）Vol.65（2009）"
  },
];
