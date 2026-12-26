/* 利き湯：四人の相手がそれぞれ別の勝負をしかけてくる。mode：name＝数字から湯を当てる、hot＝どちらが熱いか、ph＝湯の名前からpHを当てる。問題は index.html の配列 D（window.ONSEN）から作る。作りものの湯（g:'x'）は出さない */
(()=>{
const root=document.getElementById('kikiyu'); if(!root||!window.ONSEN) return;
const {D,HN,fmtQ,fmtPH,gname}=window.ONSEN, KEY='onsen-kikiyu-v1', N=5;
const $=s=>root.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pick=a=>a[Math.floor(Math.random()*a.length)], shuf=a=>{a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a;};
const deg=d=>d.tl!=null?`${d.tl}〜${d.th}℃`:`${d.t}℃`;
const EASY=['beppu','ibusuki','kusatsu','atami','ito','tamagawa','zao','noboribetsu','ginzan','wakura','obama','yunomine','sukayu','arima','hakone','misasa','shirahama','ureshino','tamatsukuri','kurokawa','unzen','dogo','gero','shima','asarigawa','akita','manza'];
const ok=d=>d.g!=='x'&&d.t!=null&&(d.q||d.ph!=null)&&((d.q&&d.ph!=null)||d.k!=='―');
const lo=d=>d.tl!=null?d.tl:d.t, hi=d=>d.th!=null?d.th:d.t, sure=(d,k)=>!(d.e&&d.e.includes(k));
const W={
 yoru:{name:'夜の女将',img:'okami-yoru.jpg',mode:'name',hints:2,pool:D.filter(ok),near:true,
  hi:['数字だけで当てていただきます。目で見た湯は、ご自慢になりませんから。'],
  q:['こちらの湯、いかがでしょう。','では、次の一杯を。','これは、少し意地が悪いかもしれません。','お顔に「知らない」と書いてありますよ。','最後の一杯です。'],
  h1:x=>`では、もう一つだけ。${x}`, h2:x=>`県まで言わせるのですね。${x}です。`,
  good:['正解です。悔しいので、次は難しくします。','お見事。……どなたに教わりました？','正解です。その顔、覚えておきますね。'], late:['正解です。県まで聞けば、そうでしょうね。','ええ、正解です。少し時間がかかりましたけれど。'],
  bad:['残念。','ちがいます。','惜しくもありません。'],
  end:[[13,'参りました。次は、湯のほうを変えておきます。'],[9,'いい舌をお持ちですね。数字に舌があれば、ですけれど。'],[5,'ほどほどのお手前。湯加減なら、ちょうどいいのですが。'],[0,'まずは、お湯につかってからにしましょうか。']]},
 hiru:{name:'昼の案内役',img:'okami-hiru-l.jpg',mode:'name',hints:2,pool:D.filter(d=>ok(d)&&EASY.includes(d.id)),near:false,
  hi:['有名な湯だけにしておくね。食べながらでもいい？'],
  q:['まずは、この湯。','次はこれ。','どこだと思う？','これ、けっこう好きな数字。','最後の一問！'],
  h1:x=>`じゃあヒント。${x}`, h2:x=>`もう言っちゃうけど、${x}だよ。`,
  good:['正解！ ひとくちあげる。あ、もうなかった。','当たり！ すごい、数字だけなのに。','正解！'], late:['正解！ ヒント、出しすぎたかな。','当たり。最後は県で決めたでしょ。'],
  bad:['ざんねん。','ちがったー。','そっちじゃないよ。'],
  end:[[13,'ほとんど全部わかっちゃった。夜の人のところ、行ってみる？'],[9,'いい感じ！ 半分は勘でしょ。'],[5,'まあまあ！ 次はもっと当たるよ。'],[0,'だいじょうぶ、湯は逃げないから。冷めるけど。']]},
 tsuki:{name:'月夜の用心棒',img:'okami-tsuki.jpg',mode:'hot',hints:0,pool:D.filter(d=>d.g!=='x'&&d.t!=null&&sure(d,'t')),
  hi:['二つ並べる。熱いほうを選べ。迷う湯は出さない。……迷う顔は、見たい。'],
  q:['一本目。','二本目。','三本目。','四本目。息が上がっているな。','最後だ。'],
  good:['よし。','……見事。','その目は、確かだ。'],late:['よし。'],bad:['浅い。','斬られていたぞ。','逆だ。'],
  end:[[13,'負けを認める。背中は、あなたに預ける。'],[9,'悪くない。次は、もう少し近い湯を並べる。'],[5,'半分は当たる。二つに一つだからな。'],[0,'……下がっていろ。湯冷めする。']]},
 lab:{name:'湯の分析官',img:'okami-lab.jpg',mode:'ph',hints:1,pool:D.filter(d=>d.g!=='x'&&d.ph!=null&&sure(d,'p')),
  hi:['湯の名前だけ言います。pHを当ててください。分析書を見るのは反則です。私は見ますけど。'],
  q:['検体その一。','検体その二。','検体その三。これは、いい数字ですよ。','検体その四。','最後の検体です。'],
  h1:x=>`しかたないですね。${x}`,
  good:['正解です。再現性、ありますか？','正解！ 記録しておきます。','合ってます。舌にpH計、入ってます？'],late:['正解。泉質から読みましたね。それは正攻法です。'],bad:['外れ値です。','ちがいます。誤差では済みません。','はい、測り直し。'],
  end:[[13,'共同研究、しませんか。'],[9,'有意差あり。まぐれではないと認めます。'],[5,'もう少しサンプルがほしいですね。もう一回。'],[0,'これは……貴重なデータです。悪い意味で。']]}
};
let me=null,qs=[],i=0,pt=0,hint=0,log=[],best={}; try{best=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){best={}}
const flowers=n=>`<span class="fl" aria-label="花 ${n}">${'✿'.repeat(n)}<i>${'✿'.repeat(3-n)}</i></span>`;
function face(k,mood){me=W[k]; $('.st').hidden=false; root.dataset.who=k; for(const m of root.querySelectorAll('.st img')) if(!m.src.endsWith('/'+me.img)) m.src=me.img; act(mood);}
function act(m){const s=$('.st'); s.classList.remove('good','bad'); void s.offsetWidth; if(m) s.classList.add(m);}
function say(t,sub){$('.say').innerHTML=`<b>${me.name}</b><p>${t}</p>${sub?`<small>${sub}</small>`:''}`; const e=$('.say'); e.classList.remove('in'); void e.offsetWidth; e.classList.add('in');}
function btns(a){const b=$('.bt'); b.innerHTML=a.map(([t,c],n)=>`<button type="button" class="${c||''}" data-n="${n}">${t}</button>`).join(''); b.querySelectorAll('button').forEach((x,n)=>x.onclick=()=>a[n][2]());}
function hud(){ $('.hud').innerHTML=qs.length?`<span>${Math.min(i+1,N)}／${N}問目</span><span>✿ ${pt}</span>`:'';}
function make(pool,near){
  const out=[]; for(const a of shuf(pool)){ if(out.length>=N) break;
    if(out.some(x=>x.a.p===a.p)) continue;
    const seen=new Set([a.p]), o=[]; let c=shuf(pool.filter(d=>d.p!==a.p));
    c=near?c.sort((x,y)=>Math.abs(x.t-a.t)-Math.abs(y.t-a.t)).slice(0,14):c.sort((x,y)=>Math.abs(y.t-a.t)-Math.abs(x.t-a.t)).slice(0,14);
    for(const d of shuf(c)){ if(seen.has(d.p)) continue; seen.add(d.p); o.push(d); if(o.length===2) break;}
    if(o.length===2) out.push({a,o:shuf([a,...o])});
  } return out;}
function first(a){return `泉温は<em>${deg(a)}</em>`+(a.q?`、湧出量は<em>毎分${a.q.toLocaleString()}L</em>。`:`、pHは<em>${fmtPH(a)}</em>。湧出量は、どの資料にもありません。`);}
function second(a){return a.q&&a.ph!=null?`pHは<em>${fmtPH(a)}</em>。`:`泉質は<em>${esc(a.k)}</em>。`+(a.k==='―'?'……資料が空欄でした。':'');}
function build(w){
  if(w.mode==='name') return make(w.pool,w.near).map(q=>({a:q.a,o:q.o.map(d=>({t:d.n,g:d===q.a}))}));
  const out=[],used=new Set();
  if(w.mode==='hot'){for(const a of shuf(w.pool)){if(out.length>=N) break; if(used.has(a.id)) continue; const b=shuf(w.pool).find(d=>!used.has(d.id)&&d.p!==a.p&&(lo(a)-hi(d)>=5&&lo(a)-hi(d)<=35)); if(!b) continue; used.add(a.id).add(b.id); out.push({a,b,o:shuf([{t:a.n,g:true},{t:b.n,g:false}])});}}
  else for(const a of shuf(w.pool).slice(0,N)){const v=[a.ph]; for(const d of shuf(w.pool)) if(v.length<3&&v.every(x=>Math.abs(x-d.ph)>=1.2)) v.push(d.ph); out.push({a,o:v.sort((x,y)=>x-y).map(x=>({t:'pH '+x.toFixed(1),g:x===a.ph}))});}
  return out;}
function start(k){qs=build(W[k]); i=0;pt=0;log=[]; root.dataset.st='play'; face(k); ask();}
function ask(){hint=0; hud(); act(''); show(me.q[i]);}
function body(){const {a,b}=qs[i],m=me.mode; return m==='hot'?`<em>${esc(a.p<b.p?a.n:b.n)}</em>と<em>${esc(a.p<b.p?b.n:a.n)}</em>。どちらが熱い。`:m==='ph'?`<em>${esc(a.n)}</em>（${a.p}）。pHは、いくつでしょう。`:first(a);}
function show(line){const {a,o}=qs[i], left=3-hint, m=me.mode;
  say(line+'<br>'+body()+(hint>0&&m==='name'?'<br>'+second(a):''), `いま当てれば ✿${left}つ`);
  btns([...o.map(d=>[esc(d.t),'op',()=>ans(d.g)]),...(hint<me.hints?[[hint?'県を聞く':'ヒントを聞く','hint',()=>{hint++; show(hint===2?me.h2(`<em>${a.p}</em>`):me.h1(m==='ph'?`泉質は<em>${a.k==='―'?'資料が空欄':esc(a.k)}</em>。`:''));}]]:[])]);
  $('.bt').dataset.c=o.length;}
function ans(g){const {a,b}=qs[i], p=g?3-hint:0, m=me.mode; pt+=p; log.push({a,p}); act(g?'good':'bad'); hud();
  const fact=m==='hot'?`<em>${esc(a.n)}</em>は${deg(a)}、${esc(b.n)}は${deg(b)}。`:m==='ph'?`${esc(a.n)}は<em>pH ${a.ph}</em>。`:`<em>${esc(a.n)}</em>（${a.p}）${g?'です':'でした'}。`;
  say(pick(g?(hint===me.hints&&hint?me.late:me.good):me.bad)+' '+fact, esc(HN[a.id]||''));
  btns([[i<N-1?'次の湯へ':'結果を見る','go',()=>{i++; i<N?ask():end();}]]); $('.bt button').focus({preventScroll:true});}
function end(){const k=root.dataset.who, nb=!(best[k]>=pt); if(nb){best[k]=pt; try{localStorage.setItem(KEY,JSON.stringify(best))}catch(e){}}
  root.dataset.st='end'; act(pt>=9?'good':''); $('.hud').innerHTML=`<span>おしまい</span><span>✿ ${pt}／${N*3}</span>`;
  say(me.end.find(e=>pt>=e[0])[1], `<span class="lg">${log.map(l=>`<span>${esc(l.a.n)}${flowers(l.p)}</span>`).join('')}</span>${nb?'この端末での最高記録です。':`この端末の最高は ✿${best[k]}。`}`);
  btns([['もう一度','go',()=>start(k)],['相手を選びなおす','hint',()=>{delete root.dataset.st; $('.st').hidden=true; root.querySelector('.who button').focus({preventScroll:true});}]]);}
root.querySelectorAll('.who button').forEach(b=>b.addEventListener('click',()=>{face(b.dataset.k); root.dataset.st='hi'; qs=[]; hud(); say(me.hi[0],me.hints?'正解は ✿3つ。ヒントを聞くたびに1つ減ります。全部で5問。':'正解は ✿3つ。ヒントはありません。全部で5問。'); btns([['はじめる','go',()=>start(b.dataset.k)]]);}));
})();
