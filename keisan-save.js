/* 計算の道具で、入力した値をその端末（localStorage）に残す。各ページの script のあと、</body> の直前で読む。
   <script src="../keisan-save.js" data-key="enko" data-table="layers" data-add="addL" data-run="run"></script>
   data-table：行が増減する入力の表の id、data-add：行を足すボタンの id、data-run：計算するボタンの id（無ければ input を投げる）
   計算の中身には触らない。値を戻して、計算ボタンを押し直すだけ。 */
(()=>{
const D=document.currentScript.dataset, KEY="keisan-"+D.key+"-v1", $=id=>document.getElementById(id);
const SKIP=new Set(["sample","pick"]);
const fields=()=>[...document.querySelectorAll("input[id],select[id],textarea[id]")].filter(e=>!SKIP.has(e.id));
const box=e=>e.type==="radio"||e.type==="checkbox";
const body=()=>D.table?$(D.table).tBodies[0]:null;
const tab=()=>document.querySelector('[role=tab][aria-selected=true]');
function snap(){
  const f={};fields().forEach(e=>f[e.id]=box(e)?e.checked:e.value);
  return{f,rows:D.table?[...body().rows].map(r=>[...r.querySelectorAll("input")].map(i=>i.value)):null,tab:tab()?.id||null};
}
const put=f=>fields().forEach(e=>{if(!(e.id in f))return;if(box(e))e.checked=!!f[e.id];else{const o=e.value;e.value=f[e.id];if(e.tagName==="SELECT"&&e.selectedIndex<0)e.value=o}});
function restore(s){
  if(s.tab&&$(s.tab)&&tab()?.id!==s.tab)$(s.tab).click();
  if(s.rows&&D.table){
    const b=body();while(b.rows.length>s.rows.length)b.rows[b.rows.length-1].remove();
    for(let i=0;b.rows.length<s.rows.length&&i<500;i++)$(D.add).click();
    s.rows.forEach((v,i)=>b.rows[i].querySelectorAll("input").forEach((e,j)=>{if(v[j]!=null)e.value=v[j]}));
  }
  put(s.f);
  /* 選択に合わせて見た目や別の欄が変わるものを先に動かし、そのあと値を入れ直す */
  document.querySelectorAll("select[id]").forEach(e=>{if(!SKIP.has(e.id))e.dispatchEvent(new Event("change",{bubbles:true}))});
  put(s.f);
  const sm=$("sample");if(sm)sm.value="";
  D.run?$(D.run).click():document.dispatchEvent(new Event("input"));
}
let first="",last="",off=false,t;
const save=()=>{if(off)return;const j=JSON.stringify(snap());if(j===last)return;last=j;
  try{j===first?localStorage.removeItem(KEY):localStorage.setItem(KEY,j)}catch(e){}
  show(j!==first)};
const later=()=>{clearTimeout(t);t=setTimeout(save,300)};
const p=document.createElement("p"),b=document.createElement("button"),msg=document.createElement("span");
p.className="ksave";p.style.cssText="flex-basis:100%;margin:0;font-size:12.5px;color:var(--muted,var(--sub))";
b.type="button";b.textContent="はじめの値に戻す";
b.style.cssText="font:inherit;color:var(--accent);background:none;border:0;padding:4px 0;margin-left:.8em;text-decoration:underline;cursor:pointer";
b.onclick=()=>{off=true;try{localStorage.removeItem(KEY)}catch(e){}location.reload()};
p.append(msg,b);document.querySelector("header").append(p);
const show=(on,back)=>{b.hidden=!on;msg.textContent=back?"前回の入力から続けています。":"入力した値は、この端末にだけ残ります。"};
first=last=JSON.stringify(snap());
let s=null;try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(s&&s.f){restore(s);last=JSON.stringify(snap());show(true,true)}else show(false);
["input","change","click"].forEach(e=>document.addEventListener(e,later));
addEventListener("pagehide",save);
})();
