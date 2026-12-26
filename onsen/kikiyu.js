/* 利き湯：九人の相手がそれぞれ別の勝負をしかけてくる。mode：name＝数字から湯を当てる、hot＝どちらが熱いか、ph＝湯の名前からpHを当てる、dig＝井戸の深さから泉温、heat＝熱出力の大きいほう、ken＝湧出量の多い県、where＝湯の名前から県、lie＝泉温の嘘を見つける、fake＝実在しない泉質と湯を見抜く（十人目。九人全員から✿9以上で開く。#juunin を付けて開いても入れる）。問題は index.html の配列 D（window.ONSEN）から作る。作りものの湯（g:'x'）は出さない */
(()=>{
const root=document.getElementById('kikiyu'); if(!root||!window.ONSEN) return;
const {D,HN,fmtQ,fmtPH,gname,KEN,SHIN,H,fmtP}=window.ONSEN, KEY='onsen-kikiyu-v1', N=5;
const $=s=>root.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pick=a=>a[Math.floor(Math.random()*a.length)], shuf=a=>{a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a;};
const deg=d=>d.tl!=null?`${d.tl}〜${d.th}℃`:`${d.t}℃`;
const EASY=['beppu','ibusuki','kusatsu','atami','ito','tamagawa','zao','noboribetsu','ginzan','wakura','obama','yunomine','sukayu','arima','hakone','misasa','shirahama','ureshino','tamatsukuri','kurokawa','unzen','dogo','gero','shima','asarigawa','akita','manza'];
const ok=d=>d.g!=='x'&&d.t!=null&&(d.q||d.ph!=null)&&((d.q&&d.ph!=null)||d.k!=='―');
const lo=d=>d.tl!=null?d.tl:d.t, hi=d=>d.th!=null?d.th:d.t, sure=(d,k)=>!(d.e&&d.e.includes(k));
const W={
 yoru:{name:'夜の女将',nick:'小夜',yomi:'さよ',nan:'小夜と申します。次からは、名前でお呼びください。',img:'okami2-yoru.jpg',mode:'name',hints:2,pool:D.filter(ok),near:true,
  hi:['数字だけで当てていただきます。目で見た湯は、ご自慢になりませんから。'],
  q:['こちらの湯、いかがでしょう。','では、次の一杯を。','これは、少し意地が悪いかもしれません。','お顔に「知らない」と書いてありますよ。','最後の一杯です。'],
  h1:x=>`では、もう一つだけ。${x}`, h2:x=>`県まで言わせるのですね。${x}です。`,
  good:['正解です。悔しいので、次は難しくします。','お見事。……どなたに教わりました？','正解です。その顔、覚えておきますね。'], late:['正解です。県まで聞けば、そうでしょうね。','ええ、正解です。少し時間がかかりましたけれど。'],
  bad:['残念。','ちがいます。','惜しくもありません。'],
  end:[[13,'参りました。次は、湯のほうを変えておきます。'],[9,'いい舌をお持ちですね。数字に舌があれば、ですけれど。'],[5,'ほどほどのお手前。湯加減なら、ちょうどいいのですが。'],[0,'まずは、お湯につかってからにしましょうか。']]},
 hiru:{name:'昼の案内役',nick:'日和',yomi:'ひより',nan:'あ、わたし日和。またおやつ持ってくるね。',img:'kao2/hiru-raku.webp',calm:'kao2/hiru-ki.webp',mode:'name',hints:2,pool:D.filter(d=>ok(d)&&EASY.includes(d.id)),near:false,
  hi:['有名な湯だけにしておくね。食べながらでもいい？'],
  q:['まずは、この湯。','次はこれ。','どこだと思う？','これ、けっこう好きな数字。','最後の一問！'],
  h1:x=>`じゃあヒント。${x}`, h2:x=>`もう言っちゃうけど、${x}だよ。`,
  good:['正解！ ひとくちあげる。あ、もうなかった。','当たり！ すごい、数字だけなのに。','正解！'], late:['正解！ ヒント、出しすぎたかな。','当たり。最後は県で決めたでしょ。'],
  bad:['ざんねん。','ちがったー。','そっちじゃないよ。'],
  end:[[13,'ほとんど全部わかっちゃった。小夜さんのところ、行ってみる？'],[9,'いい感じ！ 半分は勘でしょ。'],[5,'まあまあ！ 次はもっと当たるよ。'],[0,'だいじょうぶ、湯は逃げないから。冷めるけど。']]},
 tsuki:{name:'月夜の用心棒',nick:'朔',yomi:'さく',nan:'……朔だ。月のない夜の、朔。',img:'okami2-tsuki.jpg',mode:'hot',hints:0,pool:D.filter(d=>d.g!=='x'&&d.t!=null&&sure(d,'t')),
  hi:['二つ並べる。熱いほうを選べ。迷う湯は出さない。……迷う顔は、見たい。'],
  q:['一本目。','二本目。','三本目。','四本目。息が上がっているな。','最後だ。'],
  good:['よし。','……見事。','その目は、確かだ。'],late:['よし。'],bad:['浅い。','斬られていたぞ。','逆だ。'],
  end:[[13,'負けを認める。背中は、あなたに預ける。'],[9,'悪くない。次は、もう少し近い湯を並べる。'],[5,'半分は当たる。二つに一つだからな。'],[0,'……下がっていろ。湯冷めする。']]},
 lab:{name:'湯の分析官',nick:'澪',yomi:'みお',nan:'澪です。報告書の著者欄、並べておきますね。',img:'okami2-lab.jpg',mode:'ph',hints:1,pool:D.filter(d=>d.g!=='x'&&d.ph!=null&&sure(d,'p')),
  hi:['湯の名前だけ言います。pHを当ててください。分析書を見るのは反則です。私は見ますけど。'],
  q:['検体その一。','検体その二。','検体その三。これは、いい数字ですよ。','検体その四。','最後の検体です。'],
  h1:x=>`しかたないですね。${x}`,
  good:['正解です。再現性、ありますか？','正解！ 記録しておきます。','合ってます。舌にpH計、入ってます？'],late:['正解。泉質から読みましたね。それは正攻法です。'],bad:['外れ値です。','ちがいます。誤差では済みません。','はい、測り直し。'],
  end:[[13,'共同研究、しませんか。'],[9,'有意差あり。まぐれではないと認めます。'],[5,'もう少しサンプルがほしいですね。もう一回。'],[0,'これは……貴重なデータです。悪い意味で。']]},
 machi:{name:'都心の掘削人',nick:'岩音',yomi:'いわね',nan:'岩音。現場で呼ぶときは、大きめの声でね。',img:'okami2-machi.jpg',mode:'dig',hints:0,
  hi:['深さだけ言うから、出てくる湯の温度を当てて。全部、本当に掘られた井戸だよ。'],
  q:['一本目、掘るよ。','次の現場。','三本目。これは揉めたと思う。','四本目。','最後の一本。予算が尽きた。'],
  good:['当たり。現場、来る？','そう。掘る前に言ってほしかった。','いい勘。地質屋さん？'],late:['当たり。'],bad:['はずれ。もう掘っちゃったけど。','ちがう。追加費用だね。','掘ってみないと分からないって、言ったでしょ。'],
  end:[[13,'次の井戸、位置はあなたが決めて。'],[9,'半分以上当たるなら、占い師より上。'],[5,'地面の下は、だいたいこんなもの。'],[0,'……埋め戻そっか。']]},
 majo:{name:'熱の魔女',nick:'燈子',yomi:'とうこ',nan:'名は燈子。魔女に名前を聞けたのは、あなたが勝ったからよ。',img:'okami2-majo.jpg',mode:'heat',hints:0,pool:D.filter(d=>d.g!=='x'&&d.q&&d.t!=null&&sure(d,'t')),
  hi:['湯の力は、熱さだけでは決まらないの。量と掛け合わせた「熱出力」が大きいほうを選んで。'],
  q:['ひとつめの問い。','ふたつめ。','みっつめ。名前にだまされないで。','よっつめ。','最後の問いよ。'],
  good:['正解。見えているのね。','そう、そちらが強い。','いい目。弟子にならない？'],late:['正解。'],bad:['名前に負けたわね。','ちがう。量を忘れている。','残念。熱さだけ見たでしょう。'],
  end:[[13,'もう教えることはないわ。呪文は、4.186よ。'],[9,'筋がいい。あとは掛け算だけ。'],[5,'魔法ではないの。掛け算なの。'],[0,'今日は、ぬるいお茶でも飲んで帰って。']]},
 kagi:{name:'源泉の鍵番',nick:'環',yomi:'たまき',nan:'……環。覚えなくても、いい。……覚えて。',img:'okami2-kagi.jpg',mode:'ken',hints:0,
  hi:['……三つの県。いちばん湯が湧いている県の鍵を、選んで。'],
  q:['……一つめの鍵。','……二つめ。','……三つめ。','……四つめ。','……最後の鍵。'],
  good:['……開いた。','……正解。','……音がした。'],late:['……正解。'],bad:['……合わない。','……ちがう鍵。','……折れた。'],
  end:[[13,'……全部開いた。この鍵、あげる。'],[9,'……だいたい開いた。'],[5,'……半分は、窓から入った。'],[0,'……鍵穴が、ちがう。']]},
 umi:{name:'海の案内人',nick:'凪',yomi:'なぎ',nan:'凪っていうの。名前のわりに、よく流されるんだ。',img:'okami2-umi.jpg',mode:'where',hints:1,pool:D.filter(d=>d.g!=='x'&&d.t!=null&&!d.n.includes(d.p)),
  hi:['湯の名前を言うね。何県にあるか当てて！ 海がない県にも行くよ。'],
  q:['まずは、ここ！','次の港！','三つめ。港じゃないかも。','四つめ！','さいごの寄港地！'],h1:x=>`ヒントね。${x}`,
  good:['大当たり！','正解！ 船、いらなかったね。','そのとおり！'],late:['正解！ 数字で分かるの、すごい。'],bad:['ざんねん、流された！','ちがう海に出ちゃった。','方角が逆！'],
  end:[[13,'地図、もういらないね。'],[9,'いい航海だったね！'],[5,'何回か、漂流した。'],[0,'……ここ、どこ？']]},
 uso:{name:'街角の嘘つき',nick:'真',yomi:'まこと',nan:'名前は真。……これは本当。ほんとに。',img:'okami2-uso.jpg',mode:'lie',hints:0,pool:D.filter(d=>d.g!=='x'&&d.t!=null&&sure(d,'t')),
  hi:['三つ言うけど、一つは嘘。見抜けたら、次は本当のことを言ってあげる。'],
  q:['じゃあ、いくよ。','二つめ。今度は顔に出さない。','三つめ。実は全部本当。……っていうのが嘘。','四つめ。','最後。信じていいよ？'],
  good:['ばれた。','えー、なんで分かったの。','正解。ちょっと悔しい。'],late:['ばれた。'],bad:['それは本当。','だまされた。','ひどい、信じてくれないんだ。それは本当なのに。'],
  end:[[13,'あなたには嘘をつかない。……これも嘘かも。'],[9,'けっこう疑い深いね。'],[5,'半分だまされるくらいが、付き合いやすい。'],[0,'いい人なんだね、ほんとに。']]},
 ban:{name:'湯けむりの番人',nick:'霞',yomi:'かすみ',nan:'霞、といいます。この名前だけは、作りものではありません。',img:'okami2-ban.jpg',mode:'fake',hints:0,
  hi:['九人を抜けてきたのですね。ここから先は、ない湯の話です。本物の中に、ひとつだけ作りものを混ぜました。'],
  q:['まずは、泉質から。','もうひとつ。本物のほうが、嘘くさいでしょう？','三つめ。声に出して読むと、分かるかもしれません。','四つめ。顔を見ても、分かりませんよ。','最後です。このページの湯から、三つ。ひとつは、わたしの湯。'],
  good:['見つかってしまいました。','お上手。','ばれましたか。……舌、出てました？'],late:['見つかってしまいました。'],bad:['それは、本物です。','ふふ。本物のほうを疑いましたね。','本物に、失礼ですよ。'],
  end:[[13,'全部見抜かれたら、湯けむりになって消えるしかありません。……またどうぞ。'],[9,'半分以上は、本物を信じられたのですね。'],[5,'信じすぎず、疑いすぎず。ちょうどいい湯加減です。'],[0,'ここまで騙されてくださる方は、大切にいたします。']]}
};
let me=null,qs=[],i=0,pt=0,hint=0,log=[],best={}; try{best=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){best={}}
const flowers=n=>`<span class="fl" aria-label="花 ${n}">${'✿'.repeat(n)}<i>${'✿'.repeat(3-n)}</i></span>`;
/* 表情：kao2/<相手>-<ki喜|do怒|ai哀|raku楽|haji恥>.webp。KAO にいない相手は元の1枚のまま */
const KAO=new Set(['yoru','hiru','tsuki','lab','machi','majo','kagi','umi','uso','ban']), kao=(k,f)=>`kao2/${k}-${f}.webp`;
let run=0;
const NINE=Object.keys(W).filter(k=>k!=='ban'), won=()=>NINE.filter(k=>(best[k]||0)>=9).length, open10=()=>won()===NINE.length||location.hash==='#juunin';
function door(){const b=root.querySelector('[data-k=ban]'),n=won(),o=open10(); b.disabled=!o; b.classList.toggle('lock',!o);
  b.querySelector('span').innerHTML=o?'湯けむりの番人<em><ruby>霞<rt>かすみ</rt></ruby></em><small>ない湯を見抜く</small>':`？？？<small>九人全員から ✿9以上で開く（いま ${n}／${NINE.length}人）</small>`;
  for(const t of root.querySelectorAll('.who button')){const v=best[t.dataset.k]; let e=t.querySelector('i'); if(v!=null){if(!e){e=document.createElement('i');t.append(e);} e.textContent='✿'+v; e.classList.toggle('ok',v>=9);}}}
door(); addEventListener('hashchange',door);
function face(k){me=W[k]; $('.st').hidden=false; root.dataset.who=k; $('.st .bg').src=me.img; look(''); act('');
  if(KAO.has(k)) for(const f of ['ki','do','ai','raku','haji']) new Image().src=kao(k,f);}
function look(f){const k=root.dataset.who,m=$('.st .fg'),u=f&&KAO.has(k)?kao(k,f):(me.calm||me.img); m.classList.toggle('k',u.startsWith('kao2/')); if(m.getAttribute('src')===u) return; m.src=u; m.classList.remove('sw'); void m.offsetWidth; m.classList.add('sw');}
function act(m){const s=$('.st'); s.classList.remove('good','bad'); void s.offsetWidth; if(m) s.classList.add(m);}
function say(t,sub){$('.say').innerHTML=`<b>${me.name}・${me.nick}</b><p>${t}</p>${sub?`<small>${sub}</small>`:''}`; const e=$('.say'); e.classList.remove('in'); void e.offsetWidth; e.classList.add('in');}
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
  else if(w.mode==='dig'){const pf=['富山','沖縄','埼玉']; for(const a of shuf(SHIN).slice(0,N)){const v=[a[3]]; for(const d of shuf(SHIN)) if(v.length<3&&!SHIN.some(e=>e[1]===a[1]&&e[2]===a[2]&&e[3]===d[3])&&v.every(x=>Math.abs(x-d[3])>=9)) v.push(d[3]);
    out.push({a:{n:a[0]},l:`<em>${pf[a[1]]}</em>で<em>${a[2].toLocaleString()}m</em>掘った。湯は、何℃？`,o:v.sort((x,y)=>x-y).map(x=>({t:x.toFixed(1)+'℃',g:x===a[3]})),f:`${esc(a[0])}の井戸は<em>${a[3]}℃</em>。`,s:`100mで3℃上がる目安なら、${(15+a[2]*.03).toFixed(1)}℃のはずだった。`});}}
  else if(w.mode==='heat'){for(const a of shuf(w.pool)){if(out.length>=N) break; if(used.has(a.id)) continue; const b=shuf(w.pool).find(d=>!used.has(d.id)&&d.id!==a.id&&H(a)/H(d)>=2&&H(a)/H(d)<=30); if(!b) continue; used.add(a.id).add(b.id); const o=shuf([{t:a.n,g:true},{t:b.n,g:false}]);
    out.push({a,l:`<em>${esc(o[0].t)}</em>と<em>${esc(o[1].t)}</em>。大きな熱を出しているのは？`,o,f:`<em>${esc(a.n)}</em>は${fmtP(H(a))}、${esc(b.n)}は${fmtP(H(b))}。`,s:`${esc(a.n)}は${deg(a)}・毎分${a.q.toLocaleString()}L、${esc(b.n)}は${deg(b)}・毎分${b.q.toLocaleString()}L。`});}}
  else if(w.mode==='ken'){let g=0; while(out.length<N&&g++<400){const v=shuf(KEN).slice(0,3).sort((x,y)=>y[11]-x[11]); if(used.has(v[0][0])||v[0][11]/v[1][11]<1.3) continue; used.add(v[0][0]);
    out.push({a:{n:v[0][0]},l:'いちばん多く湧いている県は。',o:shuf(v.map((k,n)=>({t:k[0],g:n===0}))),f:`<em>${v[0][0]}</em>。`,s:v.map(k=>`${k[0]} 毎分${k[11].toLocaleString()}L（源泉${k[2].toLocaleString()}本）`).join('、')+'。'});}}
  else if(w.mode==='where') for(const a of shuf(w.pool).slice(0,N)){const v=[a.p]; for(const d of shuf(w.pool)) if(v.length<3&&!v.includes(d.p)) v.push(d.p);
    out.push({a,l:`<em>${esc(a.n)}</em>は、何県？`,o:shuf(v).map(x=>({t:x,g:x===a.p})),f:`${esc(a.n)}は<em>${a.p}</em>。`,h:`泉温は<em>${deg(a)}</em>、${a.k==='―'?'成因は'+gname(a):'泉質は'+esc(a.k)}。`});}
  else if(w.mode==='fake'){
    const FK=['含電子-ナトリウム-塩化物泉','酸性・含窒素-カルシウム-硫酸塩泉','単純演算温泉','含銀-ナトリウム・カルシウム-炭酸水素塩泉','並列-ナトリウム-塩化物・硫酸塩泉','アルカリ性単純電解泉'];
    const R=shuf(D.filter(d=>d.g!=='x'&&d.k!=='―'&&!/ほか|と|、|泉・|該当/.test(d.k)&&d.k.length>=7)).filter((d,n,a)=>a.findIndex(e=>e.k===d.k)===n), F=shuf(FK);
    for(let n=0;n<N-1;n++){const [b,c]=R.splice(0,2); out.push({a:{n:'泉質'+(n+1)},l:'この中に、ない泉質がひとつ。',o:shuf([{t:F[n],g:true},{t:b.k,g:false},{t:c.k,g:false}]),f:`<em>${esc(F[n])}</em>は、ありません。`,s:`${esc(b.k)}は${esc(b.n)}（${b.p}）、${esc(c.k)}は${esc(c.n)}（${c.p}）の、本物の泉質。`});}
    const x=D.find(d=>d.g==='x'), T=d=>`${d.n}（${d.p}）${deg(d)}・毎分${d.q.toLocaleString()}L`, [b,c]=shuf(D.filter(d=>d.g!=='x'&&d.q&&d.t!=null&&!EASY.includes(d.id)&&d.nw));
    out.push({a:x,l:'実在しない湯は、どれでしょう。',o:shuf([x,b,c]).map(d=>({t:T(d),g:d===x})),f:`<em>${esc(x.n)}</em>は、ありません。`,s:'作りものです。くわしい種明かしは、このページのいちばん下に。'});}
  else if(w.mode==='lie'){let g=0; while(out.length<N&&g++<400){const [a,b,c]=shuf(w.pool); if([a,b,c].some(d=>used.has(d.id))) continue; const f=shuf(w.pool).find(d=>d.tl==null&&(d.t<=lo(a)-22||d.t>=hi(a)+22)); if(!f) continue; [a,b,c].forEach(d=>used.add(d.id));
    out.push({a,l:'この中に、嘘がひとつ。どれでしょう。',o:shuf([{t:`${a.n}は ${f.t}℃`,g:true},{t:`${b.n}は ${deg(b)}`,g:false},{t:`${c.n}は ${deg(c)}`,g:false}]),f:`嘘は<em>${esc(a.n)}</em>。本当は<em>${deg(a)}</em>。`});}}
  else for(const a of shuf(w.pool).slice(0,N)){const v=[a.ph]; for(const d of shuf(w.pool)) if(v.length<3&&v.every(x=>Math.abs(x-d.ph)>=1.2)) v.push(d.ph); out.push({a,o:v.sort((x,y)=>x-y).map(x=>({t:'pH '+x.toFixed(1),g:x===a.ph}))});}
  return out;}
function start(k){qs=build(W[k]); i=0;pt=0;run=0;log=[]; root.dataset.st='play'; face(k); ask();}
function ask(){hint=0; hud(); act(''); look(''); show(me.q[i]);}
function body(){const {a,b,l}=qs[i],m=me.mode; if(l) return l; return m==='hot'?`<em>${esc(a.p<b.p?a.n:b.n)}</em>と<em>${esc(a.p<b.p?b.n:a.n)}</em>。どちらが熱い。`:m==='ph'?`<em>${esc(a.n)}</em>（${a.p}）。pHは、いくつでしょう。`:first(a);}
function show(line){const {a,o}=qs[i], left=3-hint, m=me.mode;
  say(line+'<br>'+body()+(hint>0&&m==='name'?'<br>'+second(a):''), `いま当てれば ✿${left}つ`);
  btns([...o.map(d=>[esc(d.t),'op',()=>ans(d.g)]),...(hint<me.hints?[[hint?'県を聞く':'ヒントを聞く','hint',()=>{hint++; look(hint===2?'haji':'ki'); show(hint===2?me.h2(`<em>${a.p}</em>`):me.h1(qs[i].h||(m==='ph'?`泉質は<em>${a.k==='―'?'資料が空欄':esc(a.k)}</em>。`:'')));}]]:[])]);
  $('.bt').dataset.c=o.length;}
function ans(g){const {a,b}=qs[i], p=g?3-hint:0, m=me.mode; pt+=p; log.push({a,p}); act(g?'good':'bad'); hud();
  run=g?(run>0?run+1:1):(run<0?run-1:-1); look(g?(run>=3||me.calm?'raku':'ki'):(run<=-2?'ai':'do'));
  const fact=qs[i].f?qs[i].f:m==='hot'?`<em>${esc(a.n)}</em>は${deg(a)}、${esc(b.n)}は${deg(b)}。`:m==='ph'?`${esc(a.n)}は<em>pH ${a.ph}</em>。`:`<em>${esc(a.n)}</em>（${a.p}）${g?'です':'でした'}。`;
  say(pick(g?(hint===me.hints&&hint?me.late:me.good):me.bad)+' '+fact, qs[i].s||esc(HN[a.id]||''));
  btns([[i<N-1?'次の湯へ':'結果を見る','go',()=>{i++; i<N?ask():end();}]]); $('.bt button').focus({preventScroll:true});}
function end(){const k=root.dataset.who, was=open10(), nb=!(best[k]>=pt); if(nb){best[k]=pt; try{localStorage.setItem(KEY,JSON.stringify(best))}catch(e){}}
  door(); const now=!was&&open10();
  root.dataset.st='end'; act(pt>=9?'good':''); look(pt>=13?'haji':pt>=9?'raku':pt>=5?'ki':'ai'); $('.hud').innerHTML=`<span>おしまい</span><span>✿ ${pt}／${N*3}</span>`;
  say(me.end.find(e=>pt>=e[0])[1]+(pt>=9?`<br>${me.nan}`:''), `<span class="lg">${log.map(l=>`<span>${esc(l.a.n)}${flowers(l.p)}</span>`).join('')}</span>${nb?'この端末での最高記録です。':`この端末の最高は ✿${best[k]}。`}${now?'<br><b class="dr">九人に認められました。奥の扉が開いています。</b>':''}`);
  btns([...(k==='ban'?[['種明かしを見る','go',()=>{const d=[...document.querySelectorAll('details')].find(x=>x.textContent.includes('印西排熱')); d.open=true; d.scrollIntoView({behavior:'smooth',block:'center'});}]]:now?[['奥の扉へ','go',()=>meet('ban')]]:[]),['もう一度',k==='ban'||now?'hint':'go',()=>start(k)],['相手を選びなおす','hint',()=>{delete root.dataset.st; $('.st').hidden=true; root.querySelector('.who button').focus({preventScroll:true});}]]);}
function meet(k){face(k); root.dataset.st='hi'; qs=[]; hud(); say(me.hi[0],me.hints?'正解は ✿3つ。ヒントを聞くたびに1つ減ります。全部で5問。':'正解は ✿3つ。ヒントはありません。全部で5問。'); btns([['はじめる','go',()=>start(k)]]);}
root.querySelectorAll('.who button').forEach(b=>b.addEventListener('click',()=>meet(b.dataset.k)));
})();
