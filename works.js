/*
  ここに1件ずつ積んでいきます。新しいものを上に足してください。

  {
    date:  "2026-12-08",          // できた日（年-月-日）
    kind:  "map",                 // map 地図 / art 純アート / gesaku 戯作（げさく、遊びの作品） / manga 読み物（漫画・文章） / survey 考証（調査・分析：公開データで問いに答えたもの） / study 研究（研究材料：モデル・シミュレーション・模型の素材） / tool 道具 / life 生活 / muen 無縁塚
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
    date: "2026-12-26", kind: "survey",
    title: "なんでも解く", sub: "湯の街で出会うものを、式に入れる",
    text: "温泉街の卓球、射的、まんじゅう、湯けむり。湯のまわりのものを、問い → 式 → 答え合わせの順で解いていくシリーズ。案内役と図つき。スライダーを動かすと答えが変わる。",
    url: "https://unnameable-lab.github.io/toku/", repo: "", thumb: "img/toku-yokai.jpg",
    tags: ["温泉街", "温泉卓球", "射的", "間欠泉", "吊り橋", "温泉まんじゅう", "湯けむり", "駅そば", "計算"], note: "35の題材。温泉の11と合わせて46",
    children: [
      { no: "壱", date: "2026-12-26", title: "トンネル", thumb: "img/toku-tunnel.jpg",
        text: "温泉地にトンネルを掘ると、1,000m下の岩は100℃を超える",
        url: "https://unnameable-lab.github.io/toku/tunnel/" },
      { no: "弐", date: "2026-12-26", title: "妖怪", thumb: "img/toku-yokai.jpg",
        text: "雪女が湯に入ると、42℃の湯船は17℃まで冷める",
        url: "https://unnameable-lab.github.io/toku/yokai/" },
      { no: "参", date: "2026-12-26", title: "駅そば", thumb: "img/toku-soba.jpg",
        text: "駅そばの行列は、席が8割うまったあたりから急に伸びる",
        url: "https://unnameable-lab.github.io/toku/ekisoba/" },
      { no: "肆", date: "2026-12-26", title: "橋", thumb: "img/toku-hashi.jpg",
        text: "橋に渡した100mの湯の管は、熱い湯を通すと9.6cm伸びる",
        url: "https://unnameable-lab.github.io/toku/hashi/" },
      { no: "伍", date: "2026-12-26", title: "初詣", thumb: "img/toku-hatsumode.jpg",
        text: "三が日に300万人が参ると、1秒に20人が手を合わせている",
        url: "https://unnameable-lab.github.io/toku/hatsumode/" },
      { no: "陸", date: "2026-12-26", title: "坂", thumb: "img/toku-saka.jpg",
        text: "10%の坂を時速10kmで上るには、256Wの力が要る",
        url: "https://unnameable-lab.github.io/toku/saka/" },
      { no: "漆", date: "2026-12-26", title: "ダム", thumb: "img/toku-dam.jpg",
        text: "湖の底に沈んだ温泉は、1年で湖を3℃温められる",
        url: "https://unnameable-lab.github.io/toku/dam/" },
      { no: "捌", date: "2026-12-26", title: "ラーメン", thumb: "img/toku-ramen.jpg",
        text: "湯船1杯を沸かす熱で、ラーメンのスープが240杯できる",
        url: "https://unnameable-lab.github.io/toku/ramen/" },
      { no: "玖", date: "2026-12-26", title: "温泉卓球", thumb: "img/toku-takkyu.jpg",
        text: "時速100kmのスマッシュは、台を0.12秒で渡る",
        url: "https://unnameable-lab.github.io/toku/takkyu/" },
      { no: "拾", date: "2026-12-26", title: "間欠泉", thumb: "img/toku-kanketsu.jpg",
        text: "深さ20mの熱い湯は、噴き出すと体積が100倍になる",
        url: "https://unnameable-lab.github.io/toku/kanketsu/" },
      { no: "拾壱", date: "2026-12-26", title: "桜", thumb: "img/toku-sakura.jpg",
        text: "気温を600℃ぶん足すと、東京の桜は3月22日に咲く",
        url: "https://unnameable-lab.github.io/toku/sakura/" },
      { no: "拾弐", date: "2026-12-26", title: "銭湯", thumb: "img/toku-sento.jpg",
        text: "高さ23mの煙突は、熱だけで秒速17mの風を起こす",
        url: "https://unnameable-lab.github.io/toku/sento/" },
      { no: "拾参", date: "2026-12-26", title: "マンホール", thumb: "img/toku-manhole.jpg",
        text: "湯が流れる下水のふたは、1時間に2cmの新雪を溶かす",
        url: "https://unnameable-lab.github.io/toku/manhole/" },
      { no: "拾肆", date: "2026-12-26", title: "時刻表", thumb: "img/toku-jikoku.jpg",
        text: "10分おきの電車でも、ばらつくと平均10分待つ",
        url: "https://unnameable-lab.github.io/toku/jikoku/" },
      { no: "拾伍", date: "2026-12-26", title: "射的", thumb: "img/toku-shateki.jpg",
        text: "射的の景品は、上のふちを狙うと、まん中の半分の力で倒れる",
        url: "https://unnameable-lab.github.io/toku/shateki/" },
      { no: "拾陸", date: "2026-12-26", title: "星空の露天風呂", thumb: "img/toku-hoshizora.jpg",
        text: "露天風呂の灯りを消すと、星は約100個から約3,000個に増える",
        url: "https://unnameable-lab.github.io/toku/hoshizora/" },
      { no: "拾漆", date: "2026-12-26", title: "吊り橋", thumb: "img/toku-tsuribashi.jpg",
        text: "吊り橋の綱は、橋全体の重さの1.6倍で引かれている",
        url: "https://unnameable-lab.github.io/toku/tsuribashi/" },
      { no: "拾捌", date: "2026-12-26", title: "土産物屋", thumb: "img/toku-souzai-2.jpg",
        text: "温泉まんじゅうの詰め放題は、どんなに上手でも4分の1が空気",
        url: "https://unnameable-lab.github.io/toku/souzai/" },
      { no: "拾玖", date: "2026-12-26", title: "岩風呂", thumb: "img/toku-iwaburo.jpg",
        text: "湯船のふちの1トンの岩は、丸太のころなら2人で動く",
        url: "https://unnameable-lab.github.io/toku/iwaburo/" },
      { no: "弐拾", date: "2026-12-26", title: "月", thumb: "img/toku-tsuki.jpg",
        text: "月まで歩くと、休みなしで11年かかる",
        url: "https://unnameable-lab.github.io/toku/tsuki/" },
      { no: "弐拾壱", date: "2026-12-26", title: "湯に浮く体", thumb: "img/toku-ukimi.jpg",
        text: "肩まで湯につかると、60kgの体は5kgになる",
        url: "https://unnameable-lab.github.io/toku/ukimi/" },
      { no: "弐拾弐", date: "2026-12-26", title: "海", thumb: "img/toku-umi.jpg",
        text: "砂浜に立って見える水平線は、4.4km先",
        url: "https://unnameable-lab.github.io/toku/umi/" },
      { no: "弐拾参", date: "2026-12-26", title: "外湯めぐり", thumb: "img/toku-kuji-2.jpg",
        text: "外湯が7つの街をでたらめに回ると、全部入るのに平均18回かかる",
        url: "https://unnameable-lab.github.io/toku/kuji/" },
      { no: "弐拾肆", date: "2026-12-26", title: "霧", thumb: "img/toku-kiri.jpg",
        text: "濃い霧をプールいっぱい集めても、水はコップ1杯に足りない",
        url: "https://unnameable-lab.github.io/toku/kiri/" },
      { no: "弐拾伍", date: "2026-12-26", title: "花火", thumb: "img/toku-hanabi.jpg",
        text: "1km離れて見る花火は、音が3秒遅れて届く",
        url: "https://unnameable-lab.github.io/toku/hanabi/" },
      { no: "弐拾陸", date: "2026-12-26", title: "鍵", thumb: "img/toku-kagi.jpg",
        text: "脱衣所の4けたの鍵は、1つ3秒で試すと8時間20分で必ず開く",
        url: "https://unnameable-lab.github.io/toku/kagi/" },
      { no: "弐拾漆", date: "2026-12-26", title: "風呂の歌", thumb: "img/toku-furouta.jpg",
        text: "家の風呂場の響きは約1秒。居間の3倍長い",
        url: "https://unnameable-lab.github.io/toku/furouta/" },
      { no: "弐拾捌", date: "2026-12-26", title: "お化け屋敷", thumb: "img/toku-obake.jpg",
        text: "湯けむりの中では、4m先の人影が、2割の濃さの幽霊になる",
        url: "https://unnameable-lab.github.io/toku/obake/" },
      { no: "弐拾玖", date: "2026-12-26", title: "田んぼ", thumb: "img/toku-tanbo.jpg",
        text: "客100人の宿の朝ごはんには、1年で1ヘクタールの田んぼが要る",
        url: "https://unnameable-lab.github.io/toku/tanbo/" },
      { no: "参拾", date: "2026-12-26", title: "りんご風呂", thumb: "img/toku-ringo-2.jpg",
        text: "湯船の半分をりんごで覆うと、236個で湯が77Lあふれる",
        url: "https://unnameable-lab.github.io/toku/ringo/" },
      { no: "参拾壱", date: "2026-12-26", title: "竹", thumb: "img/toku-take.jpg",
        text: "98℃の湯は、竹を伝って1割たらずが湯気になれば45℃まで冷める",
        url: "https://unnameable-lab.github.io/toku/take/" },
      { no: "参拾弐", date: "2026-12-26", title: "解体", thumb: "img/toku-kaitai.jpg",
        text: "3階建ての木の旅館を建て替えると、ダンプ45台ぶんの廃材が出る",
        url: "https://unnameable-lab.github.io/toku/kaitai/" },
      { no: "参拾参", date: "2026-12-26", title: "夜景", thumb: "img/toku-yakei.jpg",
        text: "電球1個の光は、澄んだ夜なら38km先まで見える",
        url: "https://unnameable-lab.github.io/toku/yakei/" },
      { no: "参拾肆", date: "2026-12-26", title: "温泉まんじゅう", thumb: "img/toku-hotcake-2.jpg",
        text: "温泉まんじゅうを2倍の大きさにすると、蒸す時間は4倍になる",
        url: "https://unnameable-lab.github.io/toku/hotcake/" },
      { no: "参拾伍", date: "2026-12-26", title: "雪", thumb: "img/toku-yuki.jpg",
        text: "背丈1mの雪だるまは59kg。畳4枚ぶんの新雪が消える",
        url: "https://unnameable-lab.github.io/toku/yuki/" }
    ]
  },
  {
    date: "2026-12-26", kind: "survey",
    title: "温泉の偏見", sub: "玉川の湯口ひとつから、23万世帯ぶんの給湯にあたる熱が出ている",
    text: "温泉を湧出量・泉温・pHの3つの数字で並べ、湧く湯を水から沸かすとしたら要る熱に直した。好きな湯に印をつけると、好みの範囲と次の候補が出る。92の湯のうち1つは実在しない。47都道府県の集計と、井戸213本の深さと泉温の図つき。",
    url: "https://unnameable-lab.github.io/onsen/", repo: "", thumb: "img/onsen-art.jpg",
    tags: ["温泉", "水", "熱", "地図"], note: "最初の版。数字を拾えた湯だけを置いた。湯ごとに皮肉な魅力つき",
    children: [
      { no: "本編", date: "2026-12-26", title: "温泉の偏見", thumb: "img/onsen-art.jpg",
        text: "玉川の湯口ひとつから、23万世帯ぶんの給湯にあたる熱が出ている",
        url: "https://unnameable-lab.github.io/onsen/" },
      { no: "壱", date: "2026-12-26", title: "温泉を解く 数学と物理", thumb: "img/toku-1.jpg",
        text: "深い井戸がぬるいわけの4分の3は、管の中にはない",
        url: "https://unnameable-lab.github.io/onsen/toku/" },
      { no: "弐", date: "2026-12-26", title: "温泉を解く 法律", thumb: "img/toku-2.jpg",
        text: "1,000m掘れば、95%は法律上の「温泉」になる",
        url: "https://unnameable-lab.github.io/onsen/toku/houritsu/" },
      { no: "参", date: "2026-12-26", title: "温泉を解く 地質", thumb: "img/toku-3.jpg",
        text: "火山に近くても、湯は熱くならない。変わるのは酸っぱさだけ",
        url: "https://unnameable-lab.github.io/onsen/toku/chishitsu/" },
      { no: "肆", date: "2026-12-26", title: "温泉を解く 化学", thumb: "img/toku-4.jpg",
        text: "草津の川に毎日入れる石灰は、pHから計算した量の2倍を超える",
        url: "https://unnameable-lab.github.io/onsen/toku/kagaku/" },
      { no: "伍", date: "2026-12-26", title: "温泉を解く 生物", thumb: "img/toku-seibutsu.jpg",
        text: "源泉のままで魚がすめるのは、38湯のうち3湯だけ",
        url: "https://unnameable-lab.github.io/onsen/toku/seibutsu/" },
      { no: "陸", date: "2026-12-26", title: "温泉を解く 経済", thumb: "img/toku-keizai.jpg",
        text: "25℃の湯を沸かして出すと、燃料は1日2万円",
        url: "https://unnameable-lab.github.io/onsen/toku/keizai/" },
      { no: "漆", date: "2026-12-26", title: "温泉を解く ことば", thumb: "img/toku-kotoba.jpg",
        text: "温泉の名前にいちばん多い字は、やっぱり「湯」だった",
        url: "https://unnameable-lab.github.io/onsen/toku/kotoba/" },
      { no: "捌", date: "2026-12-26", title: "温泉を解く 歴史", thumb: "img/toku-rekishi.jpg",
        text: "玉川の湯は345年で1.6km³。琵琶湖の17分の1になった",
        url: "https://unnameable-lab.github.io/onsen/toku/rekishi/" },
      { no: "玖", date: "2026-12-26", title: "温泉を解く 音楽", thumb: "img/toku-ongaku.jpg",
        text: "湯気でいっぱいの浴室では、笛の音がほぼ半音上がる",
        url: "https://unnameable-lab.github.io/onsen/toku/ongaku/" },
      { no: "拾", date: "2026-12-26", title: "温泉を解く 料理", thumb: "img/toku-ryori.jpg",
        text: "70℃の湯なら、卵の黄身は17分で固まりはじめる",
        url: "https://unnameable-lab.github.io/onsen/toku/ryori/" },
      { no: "拾壱", date: "2026-12-26", title: "温泉を解く 心理", thumb: "img/toku-shinri.jpg",
        text: "満点の口コミ5件より、4.3点の200件のほうが当てになる",
        url: "https://unnameable-lab.github.io/onsen/toku/shinri/" }
    ]
  },
  {
    date: "2026-12-24", kind: "study",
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
    date: "2026-12-23", kind: "survey",
    title: "建設投資と工事費の65年", sub: "名目は84兆円の9割まで戻った。実質では、まだ6割",
    text: "1960〜2025年度の建設投資を、建設工事費デフレーターで割り戻して実質にし、政権と政策の時期を帯で重ねた。ここ数年の名目の伸びは、ほとんどが値上がりの分。山と谷には年表の番号をつけた。",
    url: "https://unnameable-lab.github.io/kensetsu-toushi/", repo: "", thumb: "img/kensetsu-toushi-art.jpg",
    tags: ["建設", "統計", "物価"], note: "国土交通省の公表値をつないだもの。2015年度に系列の段差あり"
  },
  {
    date: "2026-12-23", kind: "survey",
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
    date: "2026-12-23", kind: "life",
    title: "こどもNISAの設計", sub: "いくら積み立てて、何歳で渡すか",
    text: "子どもの年齢・毎月の積立・利回り・渡す年齢から、渡すときの額と、そのあと放置した場合の年齢ごとの額を出す。目標額から必要な積立も逆算できる。子どもは複数人並べられる。年60万円・合計600万円の上限と、18歳で積立が止まることを計算に入れている。",
    url: "https://unnameable-lab.github.io/kodomo-nisa/", repo: "",
    thumb: "img/kodomo-nisa-art.jpg",
    tags: ["お金", "複利", "ブラウザで動く"], note: "利回りは仮定。投資の助言ではない"
  },
  {
    date: "2026-12-23", kind: "life",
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
    date: "2026-12-22", kind: "study",
    title: "実際の比率で見ると、盆地はほぼ真っ平らだった", sub: "川西町（山形県）の地形を3Dで回す",
    text: "山形県川西町とそのまわり約22km四方の地形を、国土地理院の標高データから3Dにした。高さを実際の比率にすると、標高200〜830mの山は見えても盆地の起伏は消える。10倍まで強調でき、触った場所の標高が出る。",
    url: "https://unnameable-lab.github.io/kawanishi-3d/", repo: "",
    thumb: "img/kawanishi-3d.jpg",
    tags: ["地形", "標高", "3D", "山形"], note: "紺の線は、同じ範囲を21枚に分けて3Dプリントする地形模型の区画です"
  },
  {
    date: "2026-12-21", kind: "survey",
    title: "効く場所は、もう空いていない。空いている場所には、入れる理由がない", sub: "浸透型の雨水施設が使える地形を数える",
    text: "雨水を地面に染みこませる施設は、水害で困る低地では使えず、効くのは上流の台地と扇状地だけ。都市の8流域ではその8割がもう宅地で、地方では半分空いているのに入れる理由がない。色分け地図と表つき。",
    url: "https://unnameable-lab.github.io/shintou/", repo: "",
    thumb: "img/shintou-3.jpg",
    tags: ["水", "地形", "雨水", "集計"], note: "地形だけで見た上限です。浸水の危険はハザードマップで確かめてください"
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
    date: "2026-12-08", kind: "map",
    title: "地図の澱", sub: "ちずのおり",
    text: "地名、土、川、発電所。地図の底にたまった土地の記憶を、データで一層ずつ掬いあげて確かめる物知りページ。地図シリーズの入口です。",
    url: "https://unnameable-lab.github.io/chizu/", repo: "chizu", thumb: "img/chizu-cover.jpg",
    tags: ["地図", "入口"], note: "",
    children: [
      { no: "壱", date: "2026-12-07", title: "色地名の地図シリーズ", thumb: "https://unnameable-lab.github.io/chizu/img/card-iro.webp?v=2",
        text: "色の字を含む5,182の地名を、地価・土・方位・鉱山・水・時代・草木・温泉・崩れ・対の10枚の地図で答え合わせ",
        url: "https://unnameable-lab.github.io/iro-chimei/" },
      { no: "弐", date: "2026-12-08", title: "日本の水力発電所マップ", thumb: "https://unnameable-lab.github.io/chizu/img/card-suiryoku.webp?v=3",
        text: "既設の水力発電所・FIT認定の水力・ダムを、自然公園や送電線と重ねた地図",
        url: "https://unnameable-lab.github.io/suiryoku/" },
      { no: "参", date: "2026-12-08", title: "日本の発電所マップ（全電源）", thumb: "https://unnameable-lab.github.io/chizu/img/card-dengen.webp?v=2",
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
    date: "2026-12-06", kind: "manga",
    title: "時の澱", sub: "ときのおり",
    text: "千年後、魔法が当たり前になった世界。見習いの魔法使いミオが、山に残る古い水路式水力発電所を放水路から上流へ遡っていく漫画。全18話・293ページと副読本。",
    url: "https://unnameable-lab.github.io/tokinoori/", repo: "tokinoori",
    thumb: "https://unnameable-lab.github.io/tokinoori/ogp.jpg",
    tags: ["漫画", "水力", "土木"], note: ""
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
    date: "2026-11-30", kind: "gesaku",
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
    date: "2026-12-08", kind: "survey",
    title: "黒は黒い片岩、赤は火山岩、白は花崗岩の上に", sub: "色地名の答え合わせ（地質）",
    text: "黒岩・赤岩・白石のように岩の色を呼んだ地名が、本当にその色の岩の上にあるかを全国の地質図で確かめた。黒は結晶片岩に1.9倍、赤は玄武岩・安山岩に1.6倍、白は花崗岩に1.4倍。青だけはどの岩にも寄らなかった。",
    url: "https://unnameable-lab.github.io/iro-chimei/maps/11-chishitsu/", repo: "iro-chimei",
    thumb: "img/iro-chishitsu-art.jpg",
    tags: ["地名", "地質"], note: "地図の澱 壱「色地名」の11枚目"
  },
  {
    date: "2026-12-08", kind: "survey",
    title: "雨が山から海へ落ちる力の、2割を電気にしている", sub: "川の理論上の力と、包蔵水力・既開発の比較",
    text: "全国の標高と雨量から、川が海へ落ちるまでに持っている理論上の力を計算した。年に約4,100億kWh。資源エネルギー庁が使えると数える包蔵水力は33%、もう取っているのは22%。富山は61%を取り、香川や大阪はほぼ0%。",
    url: "https://unnameable-lab.github.io/suiryoku/torishiro/", repo: "suiryoku",
    thumb: "img/suiryoku-torishiro-art.jpg",
    tags: ["水力", "流域", "包蔵水力"], note: "地図の澱 弐「水力」の答え合わせ"
  },
  {
    date: "2026-12-08", kind: "survey",
    title: "沼と池の田には、50年たっても家が建たなかった", sub: "水の地名の答え合わせ②（1976→2021年の土地利用）",
    text: "1976年に田や水辺だった町が、2021年までに宅地になったかを比べた。沼・潟・池の町は同じ県の町の半分から3分の2しか家が建たず、台の町は1.4倍建っていた。同じ市町村の中で比べても変わらない。",
    url: "https://unnameable-lab.github.io/mizu-chimei/takuchi/", repo: "mizu-chimei",
    thumb: "img/mizu-takuchi-art.jpg?v=2",
    tags: ["地名", "土地利用", "宅地化"], note: "地図の澱 肆「水の地名」の答え合わせ②"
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
    date: "2026-12-08", kind: "survey",
    title: "水の地名は今も低いか", sub: "沼と潟の町は田の上に、沢と滝の町は谷の底にある",
    text: "水の字を持つ全国24,569の町を、標高と1976年の土地利用で答え合わせ。ひとまとめにすると何も言えないが、字ごとに分けると、沼・潟・江・溝は平らな低地の田と水辺に、沢・滝は山の谷底に、はっきり寄っていた。",
    url: "https://unnameable-lab.github.io/mizu-chimei/kotae/", repo: "mizu-chimei",
    thumb: "img/mizu-kotae-art.jpg",
    tags: ["地名", "標高", "土地利用"], note: "地図の澱 肆「水の地名」の答え合わせ①"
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
    date: "2026-10", kind: "study",
    title: "ハエの全脳で、水から逃げる", sub: "シミュレーション",
    text: "公開されているハエの全脳モデル（約14万個の神経細胞の配線図）と体の物理シミュレーションをつなぎ、水がたまるアンダーパスから逃げられるかを試しました。同じ脳・同じ状況でも結果は毎回変わり、8回中1回は逃げ遅れます。",
    url: "https://unnameable-lab.github.io/works/fly.mp4", repo: "",
    thumb: "img/fly-brain.jpg",
    tags: ["脳", "防災", "動画"], note: "防災訓練で大人向けに上映"
  },
  {
    date: "2026-10-04", kind: "life",
    title: "みまもり隊 ぼうさいミッション", sub: "子ども向けの防災ゲーム",
    text: "大雨のとき、水はどこにたまる？ 停電でポンプが止まったアンダーパスを守るミッションと、雨を降らせてハザードマップを読み解くミッションの2本。ふりがな付きで、オフラインでも動きます。",
    url: "https://unnameable-lab.github.io/mamore-underpass/", repo: "mamore-underpass",
    thumb: "img/bousai-game.jpg",
    tags: ["ゲーム", "防災", "3D"], note: "市の総合防災訓練の展示ブース用"
  },
  {
    date: "2009-09-01", kind: "study",
    title: "沖の波では、砂の行き先は分からなかった", sub: "波崎海岸の遡上域の漂砂（修士研究）",
    text: "波崎の観測桟橋で2年半とり続けた波と砂面の記録から、汀線の砂が沖へ行くか岸へ来るかを決めるものを探した。砂村のCパラメータでも砕波帯の波でも分からず、遡上域の波の形でだけ分かれた。",
    url: "https://unnameable-lab.github.io/hazaki-2009/",
    thumb: "img/hazaki-2009-art.jpg",
    tags: ["海岸", "漂砂", "現地観測"], note: "土木学会論文集B2（海岸工学）Vol.65（2009）"
  },
];
