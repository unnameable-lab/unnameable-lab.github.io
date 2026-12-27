/* 計算の道具6本の上に出す切り替えバー。各ページの <body> の直後で読む。
   道具を足すときは下の一覧に1行足す（フォルダ名, 短い名前, 正式な名前）。 */
(()=>{
const TOOLS=[
  ["touryu","等流","等流計算"],
  ["futouryu","不等流","不等流計算"],
  ["soujou","遡上高","波の遡上高の簡易計算"],
  ["enko","円弧すべり","円弧すべりの簡易計算"],
  ["dodome","土留め","自立式土留めの簡易計算"],
  ["honegumi","骨組み","平面骨組み解析"]
];
const here=location.pathname.replace(/index\.html$/,"").split("/").filter(Boolean).pop();
const css=document.createElement("style");
css.textContent=`
.kbar{display:flex;align-items:stretch;gap:2px;padding:0 12px;overflow-x:auto;scrollbar-width:none;background:var(--surface,var(--panel));border-bottom:1px solid var(--line);font-size:13px;line-height:1.4}
.kbar::-webkit-scrollbar{display:none}
.kbar a{flex:none;display:flex;align-items:center;min-height:44px;padding:0 12px;color:var(--muted,var(--sub));text-decoration:none;white-space:nowrap;border-bottom:3px solid transparent;border-top:3px solid transparent}
.kbar a:hover{color:var(--ink)}
.kbar a:focus-visible{outline:2px solid var(--accent);outline-offset:-3px}
.kbar a[aria-current]{color:var(--accent);font-weight:700;border-bottom-color:var(--accent)}
.kbar .home{border-right:1px solid var(--line);margin-right:6px}
@media print{.kbar{display:none}}`;
document.head.append(css);
const nav=document.createElement("nav");
nav.className="kbar";
nav.setAttribute("aria-label","計算の道具の切り替え");
nav.innerHTML='<a class="home" href="../">トップ</a>'+TOOLS.map(([d,s,t])=>`<a href="../${d}/" title="${t}"${d===here?' aria-current="page"':""}>${s}</a>`).join("");
document.currentScript.after(nav);
const cur=nav.querySelector("[aria-current]");
if(cur)nav.scrollLeft=cur.offsetLeft-(nav.clientWidth-cur.offsetWidth)/2;
})();
