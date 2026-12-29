'use strict';
/* 勝ち負けの明暗（1局ごと）・連勝の熱・その夜の結末。game.js より先に読む。 */
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 小さな粒の絵。canvas ひとつにつき1つ作る */
function particles(canvas){
 const g=canvas.getContext('2d');
 let list=[],emit=null,running=false,last=0,W=0,H=0,carry=0;
 function size(){
  const r=Math.min(devicePixelRatio||1,2),b=canvas.getBoundingClientRect();
  W=b.width;H=b.height;
  if(canvas.width!==Math.round(W*r)||canvas.height!==Math.round(H*r)){canvas.width=Math.round(W*r);canvas.height=Math.round(H*r)}
  g.setTransform(r,0,0,r,0,0);
 }
 const draw={
  chip(p){
   g.scale(1,Math.max(.12,Math.abs(Math.cos(p.a))));
   g.fillStyle=p.c;g.beginPath();g.arc(0,0,p.r,0,7);g.fill();
   g.strokeStyle='#fff2cf';g.lineWidth=p.r*.24;g.setLineDash([p.r*.42,p.r*.63]);g.beginPath();g.arc(0,0,p.r*.86,0,7);g.stroke();
   g.setLineDash([]);g.lineWidth=1;g.strokeStyle='#ffe7a6';g.beginPath();g.arc(0,0,p.r*.55,0,7);g.stroke();
  },
  petal(p){g.rotate(p.a);g.scale(1,.45+.5*Math.abs(Math.sin(p.a*1.3)));g.fillStyle=p.c;g.beginPath();g.moveTo(0,-p.r);g.bezierCurveTo(p.r,-p.r*.6,p.r*.7,p.r*.7,0,p.r);g.bezierCurveTo(-p.r*.7,p.r*.7,-p.r,-p.r*.6,0,-p.r);g.fill()},
  spark(p){g.fillStyle=p.c;g.globalAlpha*=.5+.5*Math.sin(p.a*6);g.beginPath();g.arc(0,0,p.r,0,7);g.fill()},
  rain(p){g.strokeStyle=p.c;g.lineWidth=p.r;g.beginPath();g.moveTo(0,0);g.lineTo(-3,p.len);g.stroke()},
  bubble(p){g.strokeStyle='#e9fbff';g.lineWidth=1.2;g.beginPath();g.arc(0,0,p.r,0,7);g.stroke();g.fillStyle='#d5f3ff33';g.fill();g.fillStyle='#fff';g.beginPath();g.arc(-p.r*.35,-p.r*.35,p.r*.16,0,7);g.fill()}
 };
 function add(p){list.push(Object.assign({t:0,wait:0,life:3,vx:0,vy:0,ay:0,a:Math.random()*6,va:0,shrink:0,alpha:1},p))}
 function frame(now){
  const dt=Math.min(.05,(now-last)/1000||0);last=now;size();g.clearRect(0,0,W,H);
  if(emit){carry+=dt*emit.rate;while(carry>1){carry--;emit.make(add,W,H)}}
  list=list.filter(p=>{
   if(p.wait>0){p.wait-=dt;return true}
   p.t+=dt;p.vy+=p.ay*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt;
   if(p.t>p.life||p.y>H+60)return false;
   const k=1-p.shrink*p.t/p.life;
   g.save();g.globalAlpha=p.alpha*Math.min(1,p.t*8,(p.life-p.t)*3);g.translate(p.x,p.y);g.scale(k,k);draw[p.kind](p);g.restore();
   return true;
  });
  if(list.length||emit)requestAnimationFrame(frame);else{running=false;g.clearRect(0,0,W,H)}
 }
 function wake(){if(running||calm())return;running=true;last=performance.now();requestAnimationFrame(frame)}
 return{
  burst(make){if(calm())return;size();make(add,W,H);wake()},
  stream(rate,make){emit=rate?{rate,make}:null;carry=0;if(rate)wake()},
  clear(){list=[];emit=null}
 };
}
/* 台詞は文の切れ目で改行する */
const phrases=text=>(text.match(/[^。？]+[。？]*[」\s]*/g)||[]).map(t=>{const s=document.createElement('em');s.className='ph';s.textContent=t;return s});
const pick=a=>a[Math.floor(Math.random()*a.length)];
const gold=['#d9a336','#b5303f','#1f7a68','#e9c25a'];
const petals=(add,W)=>add({kind:'petal',x:Math.random()*W*1.2,y:-12,r:5+Math.random()*6,vx:-18-Math.random()*22,vy:42+Math.random()*40,va:1+Math.random()*2,life:14,c:pick(['#ffc4d8','#ff9fc0','#ffe3ea'])});
const sparks=(add,W,H)=>add({kind:'spark',x:Math.random()*W,y:H*(.3+Math.random()*.7),r:1+Math.random()*2,vy:-14-Math.random()*22,va:.6,life:3.5,c:'#ffe29a'});

/* ---- 1局ごと ---- */
const mood=(()=>{
 const body=document.body,fx=particles(document.getElementById('fx')),swing=document.getElementById('swing'),call=document.getElementById('callout');
 let counter=0,later=0;
 /* 決め台詞を、秘奥義と同じ金文字の帯で斬り込ませる */
 function slash(name,line,big){
  call.innerHTML='<i></i><small></small><b></b>';
  call.children[1].textContent=name;call.children[2].replaceChildren(...phrases(line));
  void call.offsetWidth;call.className=big?'on big':'on';
  tableAudio.play('blade');
 }
 function heat(n){
  body.dataset.heat=Math.min(n,4);
  document.getElementById('name').dataset.streak=n>=2?n+'連勝中':'';
  if(n>=3)fx.stream(n>=4?9:5,petals);else fx.stream(0);
 }
 function count(from,to){
  const el=document.getElementById('bank'),id=++counter,t0=performance.now(),d=calm()?1:Math.abs(to-from)*55;
  (function step(now){
   if(id!==counter)return;
   const k=Math.min(1,Math.max(0,(now-t0)/d));el.textContent='持ち点 '+Math.round(from+(to-from)*k)+' 枚';
   if(k<1)requestAnimationFrame(step);
  })(t0);
 }
 return{
  raise(){body.dataset.stake='double';fx.burst((add,W,H)=>{for(let i=0;i<20;i++)add({kind:'chip',x:W*(.3+Math.random()*.4),y:H*.95,r:11+Math.random()*5,vx:(Math.random()-.5)*60,vy:-H*(.5+Math.random()*.3),ay:H*.95,va:8,life:1.5,wait:i*.02,c:pick(gold)})})},
  open(streak){tableAudio.music(streak);delete body.dataset.stake;counter++;clearTimeout(later);body.dataset.mood='';swing.className=call.className='';heat(streak)},
  settle(change,streak,bank,{name,line,big,badge,mark}){
   delete body.dataset.stake;if(change>0)tableAudio.music(streak);else if(change<=-5)tableAudio.music(-1);
   heat(streak);if(!mark)count(bank-change,bank);
   if(change===0){body.dataset.mood='push';return}
   const win=change>0;
   body.dataset.mood=win?'win':change<=-5?'loss':'slip';
   if(!win){
    fx.clear();
    const n=-change;
    fx.burst((add,W,H)=>{for(let i=0;i<Math.min(n,24);i++)add({kind:'chip',x:W*.5+(i%2?9:-9),y:H*.93,r:15,a:1.05,vx:(i%2?-1:1)*5,vy:-H*.36,ay:H*.10,shrink:.72,life:1.5,wait:.25+i*.13,c:'#6d737b',alpha:.85})});
    return;
   }
   swing.innerHTML='<b>'+(mark||'＋'+change)+'</b>'+(streak>=2&&!mark?'<small>'+streak+'連勝</small>':'')+(badge?'<small class="tag">名札 '+badge+'／10</small>':'');
   void swing.offsetWidth;swing.className='on';
   fx.burst((add,W,H)=>{
    const n=Math.min(90,16+change*1.3+streak*5);
    for(let i=0;i<n;i++)add({kind:'chip',x:Math.random()*W,y:-20,r:9+Math.random()*9,vx:(Math.random()-.5)*50,vy:60+Math.random()*120,ay:H*.9,va:5+Math.random()*9,life:3,wait:Math.random()*.9,c:pick(gold)});
    for(let i=0;i<24;i++)sparks((p)=>add(Object.assign(p,{wait:Math.random()*.6})),W,H);
   });
   if(streak>=2)tableAudio.play('streak',.35,streak);
   later=setTimeout(()=>slash(name,line,big),calm()?0:950);
  }
 };
})();

/* 4連勝から先、次のディーラーの最初の一言 */
const rattled={
 owner:'……本当に、全部見えている顔ね。',
 street:'まだ勝つの？　……終電、もう一本遅らせるから。',
 crystal:'水晶が曇ってるの。あなたのせいよ、たぶん。',
 blade:'……間合いが読めない。こんな客は初めてだ。',
 key:'錠前、全部替えたのに。どこから入ったの？',
 lab:'確率の計算が合わない。ちょっと、こっち見ないで。',
 nun:'祈る順番、間違えたかしら。落ち着いて、私。',
 cafe:'あ、砂糖と塩、間違えた。……気にしないで。',
 scout:'調べはついてる。ついてるのに、勝てる気がしない。',
 pilot:'計器が全部、あなたの方を向いてるんだけど。'
};

/* ---- その夜の結末 ---- */
const endings=[
 {id:'after',name:'閉店後',min:170},
 {id:'sendoff',name:'お見送り',min:101},
 {id:'rain',name:'雨の帰り道',min:61},
 {id:'dishes',name:'皿洗い',min:-Infinity}
];
/* 裏の夜を大きく勝ち越したときだけの結末 */
const heir={id:'heir',name:'店を継ぐ夜',min:200};
const endingOf=(bank,ura)=>ura&&bank>=heir.min?heir:endings.find(e=>bank>=e.min);
/* 理不尽な末路。持ち点に関係なく10夜に1回ほど、ふつうの結末の出だしを断ち切って入る。持ち点は0になる。
   画面のどこにも予告しない（遊び方にも書かない）。一度でも結末を見た人にだけ起きる。
   確かめるときは URL の末尾に #rifujin（名前で選ぶなら #rifujin=sail など） */
const absurds=[
 {id:'hired',name:'採用',took:'制服代'},
 {id:'bill',name:'明朗会計',took:'お会計'},
 {id:'sail',name:'出航',took:'燃料代'},
 {id:'wrong',name:'人違い',took:'証拠品として押収'}
];
const absurdOdds=.1;
function drawAbsurd(bank){
 const ask=/^#rifujin(?:=(\w+))?$/.exec(location.hash);
 if(!ask&&(!endings.some(e=>album.has(e.id))||Math.random()>=absurdOdds))return null;
 const can=absurds.filter(a=>a.id!=='bill'||bank>=30),fresh=can.filter(a=>!album.has(a.id));
 return ask&&absurds.find(a=>a.id===ask[1])||pick(fresh.length?fresh:can);
}
/* 閉店後に一人だけ残った人の台詞 */
const secret={
 owner:['名前？　聞かれたのは、何年ぶりかしら。','次に来た夜に、教えてあげる。'],
 bar:['みんな帰ったわね。……この一本、売り物じゃないの。','あなたが勝つ夜まで、開けないって決めてた。'],
 street:['終電？　とっくに出たよ。知ってて座ってた。','ねえ、始発までに、あと何局できる？'],
 crystal:['今夜のこと、ひとつだけ見えなかったの。','あなたが帰る時間。……聞いてもいい？'],
 blade:['刀は置いた。勝負は、もう終わったからな。','こういう時、何を話せばいいか知らないんだ。'],
 key:['どの鍵も、もう閉めたわ。ひとつを除いて。','どれかは、自分で探して。夜は長いから。'],
 lab:['データは全部消したわ。今夜の分は、覚えておくことにした。','こんな結果、論文にしたら妬かれるもの。'],
 nun:['賭けごとは罪よ。だから、二人とも同罪ね。','懺悔は明日。今夜はまだ、明日じゃないわ。'],
 cafe:['閉店したのに、二人分淹れちゃった。','苦い？　……よかった。すぐには帰れないね。'],
 scout:['事件の最後は、犯人と二人きりになるものよ。','盗まれたものの話は、しないでおくわ。'],
 pilot:['次の目的地、まだ決めてないの。','あなたが言って。どこへでも飛ぶから。']
};
const farewell={
 owner:'次は、表の扉から入ってきて。',
 bar:'次は、私が飲む番にして。',
 street:'ほら、始発。送ってくれるんでしょ？',
 crystal:'来週のあなたも見えてるわ。ここに座ってる。',
 blade:'背中を見送るのは、慣れていないんだ。',
 key:'裏口の鍵、かけ忘れておくわね。',
 lab:'再現実験がしたいの。明日、空いてる？',
 nun:'今夜のことは、懺悔に入れなくていいわ。',
 cafe:'淹れ直しておくね。次に来るまでに。',
 scout:'尾行はしない。……今日はね。',
 pilot:'またこの時刻に着陸して。滑走路、空けておく。'
};
const note={
 owner:'負けたのに、いい顔で帰るのね。',
 bar:'今夜の一杯は、つけておきます。返しに来て。',
 street:'傘、入口に一本あります。返すのは今度で。',
 crystal:'次は勝つ、と出ています。たぶん。',
 blade:'負け方は、きれいだった。',
 key:'鍵は開けておきます。',
 lab:'失敗も記録しました。次の条件を決めましょう。',
 nun:'負けた人のためにも、祈る決まりです。',
 cafe:'角砂糖をひとつ、ポケットに入れておきました。',
 scout:'忘れ物があります。再戦の権利、一回分。',
 pilot:'欠航の夜もあります。次の便でどうぞ。'
};
const album=(()=>{
 const key='midnight-club.endings';
 let data={};
 try{data=JSON.parse(localStorage.getItem(key))||{}}catch{}
 return{
  has:id=>!!data[id],
  add(id){data[id]=1;try{localStorage.setItem(key,JSON.stringify(data))}catch{}}
 };
})();

/* 勝ったことのある相手の名札。この端末にだけ残る */
const badges=(()=>{
 const key='midnight-club.badges',all=['bar','street','crystal','blade','key','lab','nun','cafe','scout','pilot'];
 let data={};
 try{data=JSON.parse(localStorage.getItem(key))||{}}catch{}
 return{
  has:r=>!!data[r],count:()=>all.filter(r=>data[r]).length,complete:()=>all.every(r=>data[r]),
  add(r){if(data[r])return false;data[r]=1;try{localStorage.setItem(key,JSON.stringify(data))}catch{}return r!=='owner'}
 };
})();

const finale=(()=>{
 const dialog=document.getElementById('finale'),film=document.getElementById('film'),
  who=document.getElementById('film-who'),words=document.getElementById('film-words'),
  extra=document.getElementById('film-extra'),done=document.getElementById('film-done');
 const fx=particles(document.getElementById('film-fx'));
 let tap=null,cut=false,ready=0;
 const go=()=>{if(tap){const f=tap;tap=null;f()}};
 const wait=ms=>cut?Promise.resolve():new Promise(r=>{const id=ms?setTimeout(go,ms):0;ready=performance.now()+250;tap=()=>{clearTimeout(id);r()}});
 dialog.addEventListener('click',e=>{if(!e.target.closest('button')&&performance.now()>ready&&!dialog.dataset.hold)go()});
 function skip(){cut=true;delete dialog.dataset.hold;go()}
 document.getElementById('film-skip').onclick=skip;
 dialog.addEventListener('cancel',e=>{e.preventDefault();if(done.hidden)skip();else done.click()});
 /* 同じ絵を、ぼかした奥と、人物のまわりだけの手前に分け、別々の速さで寄せる */
 function shot(img,look='',ms=4000){
  img=artOf(img);
  const el=document.createElement('div');el.className='shot '+look;el.style.setProperty('--ms',ms+'ms');
  el.innerHTML='<img class="far" alt="" src="img/'+img+'.webp"><img class="mid" alt="" src="img/'+img+'.webp"><img class="near" alt="" src="img/'+img+'.webp">';
  film.append(el);
  const old=[...film.children].slice(0,-1);setTimeout(()=>old.forEach(o=>o.remove()),700);
 }
 function say(name,text,how='in'){who.textContent=name||'';words.replaceChildren(...phrases(text||''));words.className='';void words.offsetWidth;words.className=how}
 async function scene(img,look,name,text,ms){if(cut)return;if(img)shot(img,look,ms+800);say(name,text);await wait(ms)}

 async function after({beaten,stay}){
  const lines=stay[0]==='owner'&&badges.has('named')?['暁はね、夜が終わる時刻のことよ。','だから、あなたが帰るまで、朝にはしないの。']:secret[stay[0]];
  await scene('closed','','','午前三時。看板の灯りが落ちた。',3200);
  await scene(null,'','','今夜、あなたに負けた人たちが帰っていく。',2600);
  const pace=beaten.length>5?1150:1500;
  for(const [role,name] of beaten){if(role===stay[0]||cut)continue;tableAudio.play('chip');await scene(role,'pass',name,'',pace)}
  if(!cut){fx.clear();await scene('closed','','','……ひとり、帰らない。',2900)}
  if(!cut){fx.stream(8,(a,W,H)=>{petals(a,W);sparks(a,W,H)});tableAudio.music(4)}
  await scene(stay[0],'glow',stay[1],'「'+lines[0]+'」',5200);
  if(cut){film.replaceChildren();shot(stay[0],'glow',9000);fx.stream(8,(a,W,H)=>{petals(a,W);sparks(a,W,H)})}
  say(stay[1],lines[1],'blow');tableAudio.play('blade',.2);
 }
 async function sendoff({beaten}){
  await scene('street','dim','','店を出ると、まだ少し暗い。',2600);
  for(const [role,name] of beaten)await scene(role,'warm',name,'「'+farewell[role]+'」',3000);
  if(cut)film.replaceChildren();
  shot('street','dawn',9000);if(!cut)tableAudio.play('push');
  say('','また、午前零時に。');
 }
 async function rain({bank,last}){
  tableAudio.rain(true);
  fx.stream(130,(add,W,H)=>add({kind:'rain',x:Math.random()*(W+40),y:-30,len:16+Math.random()*16,r:.9,vx:-70,vy:720+Math.random()*260,life:2,alpha:.45,c:'#c9dcec'}));
  await scene('street','wet','','外は、雨だった。',3000);
  await scene('closed','lightsout','',bank===100?'勝ってもいない。負けてもいない。灯りだけが消えた。':'ふり返ると、店の灯りが消えた。',3600);
  film.replaceChildren();shot('street','wet far-away',9000);
  who.textContent='';words.textContent='';
  const slip=document.createElement('div');slip.className='slip';
  const h=document.createElement('small');h.textContent='伝票の裏に、手書きで';
  const p=document.createElement('p');p.replaceChildren(...phrases(note[last[0]]));
  const s=document.createElement('span');s.textContent='── '+last[1];
  slip.append(h,p,s);extra.replaceChildren(slip);
 }
 async function dishes({bank}){
  const total=Math.min(14,Math.max(4,Math.ceil((100-bank)/10)));
  await scene('bar','dim','','足りない分は、どうするの？',2800);
  if(!cut){
   shot('dishes','kitchen',30000);
   say('厨房の人','「はい、これ。割ったら増えるからね」');
   fx.stream(5,(add,W,H)=>add({kind:'bubble',x:Math.random()*W,y:H*.98,r:4+Math.random()*12,vx:(Math.random()-.5)*24,vy:-40-Math.random()*50,life:5,alpha:.45}));
   const plate=document.createElement('button'),left=document.createElement('p'),pile=document.createElement('div');
   plate.className='plate';plate.setAttribute('aria-label','皿を洗う');pile.className='pile';
   let n=total;
   const label=()=>{left.textContent=n?'あと '+n+' 枚　タップして洗う':'ぜんぶ、きれいになった。'};
   label();extra.replaceChildren(plate,left,pile);dialog.dataset.hold='1';
   plate.onclick=()=>{
    if(!n||plate.classList.contains('clean'))return;
    n--;plate.classList.add('clean');tableAudio.play('wash');pile.append(document.createElement('i'));label();
    if(n===Math.floor(total/2))say('厨房の人','「筋がいいね。カードより向いてるかも」');
    setTimeout(()=>{if(n)plate.classList.remove('clean');else{delete dialog.dataset.hold;go()}},n?330:900);
   };
   await wait(0);
  }
  delete dialog.dataset.hold;extra.replaceChildren();
  if(cut){film.replaceChildren();shot('dishes','kitchen',9000)}
  say('厨房の人','「これで貸し借りなし。まかない、食べてく？」');
 }
 /* ---- 理不尽な末路 ---- */
 function paper(head,rows,sign){
  const slip=document.createElement('div');slip.className='slip';
  const h=document.createElement('small');h.textContent=head;slip.append(h);
  if(typeof rows==='string'){const p=document.createElement('p');p.replaceChildren(...phrases(rows));slip.append(p)}
  else{
   const dl=document.createElement('dl');
   rows.forEach(([k,v],i)=>{const d=document.createElement('div'),a=document.createElement('dt'),b=document.createElement('dd');a.textContent=k;b.textContent=v;d.style.setProperty('--i',i);d.append(a,b);dl.append(d)});slip.append(dl);
  }
  if(sign){const s=document.createElement('span');s.textContent=sign;slip.append(s)}
  extra.replaceChildren(slip);
 }
 const last=(img,look,name,text)=>{if(cut)film.replaceChildren();shot(img,look,9000);say(name,text,'blow');tableAudio.play('blade',.2)};
 const absurd={
  async hired(){
   await scene('owner','glow',owner[1],'「待って。伝票の裏、読んだ？」',3200);
   if(!cut){paper('伝票の裏、いちばん下に小さく','この紙に触れた方は、当店の従業員とします。');tableAudio.play('flip');await wait(4200);extra.replaceChildren()}
   await scene('bar','dim','バーテンダー・澪','「やっと交代ね。私も、客だったのよ」',4200);
   last('closed','',owner[1],'「明日の午前零時から。遅刻は罰金ね」');
  },
  async bill({bank}){
   await scene('cafe','warm','夜喫茶の凪','「お帰りですか？　こちら、お会計です」',3200);
   const a=[.16,.09,.12,.2].map(k=>Math.max(1,Math.floor(bank*k))),rest=bank-a.reduce((x,y)=>x+y,0);
   paper('お会計',[['椅子代（背もたれ別）',a[0]],['背もたれ',a[1]],['お水（見ただけ）',a[2]],['微笑み　一回',a[3]],['この伝票の紙代',rest],['合計',bank]]);
   if(!cut){tableAudio.play('win',.9,20);say('夜喫茶の凪','「'+bank+'枚、ちょうどですね」');await wait(6500)}
   if(cut){film.replaceChildren();shot('cafe','warm',9000)}
   say('夜喫茶の凪','「いまの笑顔は、次回につけておきます」','blow');tableAudio.play('blade',.2);
  },
  async sail(){
   await scene('street','far-away','','外に出ようとして、足もとが揺れた。',3000);
   await scene('pilot','warm','航海士・リオ','「言ってなかった？　この店、船なの」',3600);
   await scene(null,'','航海士・リオ','「三分前に、岸を離れたよ」',3000);
   last('pilot','glow','航海士・リオ','「次の寄港は、六十年後。もう一局やる？」');
  },
  async wrong(){
   await scene('scout','warm','探偵・冴','「動かないで。手配中のいかさま師ね」',3200);
   await scene(null,'','探偵・冴','「背格好、年齢、指の癖。全部一致してる」',3400);
   await scene('street','dim','','翌朝、本物が捕まった。似ても似つかない。',3800);
   last('scout','glow','探偵・冴','「人違いだった。でも、書類はもう出したから」');
  }
 };
 const opening={after:['closed','','午前三時。看板の灯りが落ちた。'],sendoff:['street','dim','店を出ると、まだ少し暗い。'],rain:['street','wet','外は、雨だった。'],dishes:['bar','dim','足りない分は、どうするの？']};
 async function derail(kind,end,info){
  const [img,look,text]=opening[end];
  await scene(img,look,'',text,2600);
  if(!cut){tableAudio.play('caught');dialog.classList.add('snap');await scene(null,'','','……の、はずだった。',2000)}
  dialog.classList.remove('snap');
  await absurd[kind.id](info);
 }
 async function heirNight({beaten}){
  await scene('closed','','','午前三時。今夜は、誰も帰ろうとしない。',3400);
  for(const [role,name] of beaten){if(cut)break;tableAudio.play('chip');await scene(role,'pass',name,'',1100)}
  if(!cut){tableAudio.music(4);fx.stream(8,(a,W,H)=>{petals(a,W);sparks(a,W,H)})}
  await scene('owner','glow',owner[1],'「袖の中まで見抜く人に、もう隠すものがないの」',4600);
  await scene('closed','','','鍵が一本、カウンターを滑ってきた。',3200);
  if(cut){film.replaceChildren();fx.stream(8,(a,W,H)=>{petals(a,W);sparks(a,W,H)})}
  shot('owner','glow',9000);say(owner[1],'「看板の灯りは、明日からあなたが点けて」','blow');tableAudio.play('blade',.2);
 }
 const play={after,sendoff,rain,dishes,heir:heirNight};
 let running=false;
 return async function(info){
  if(running)return;running=true;tableAudio.music(-1);
  const end=endingOf(info.bank,info.ura),fate=end===heir?null:drawAbsurd(info.bank);
  cut=false;tap=null;done.hidden=true;document.getElementById('film-skip').hidden=false;
  film.replaceChildren();extra.replaceChildren();say('','');fx.clear();
  dialog.dataset.end=fate?'absurd':end.id;dialog.showModal();
  if(fate)await derail(fate,end.id,info);else await play[end.id](info);
  album.add((fate||end).id);
  document.getElementById('film-title').textContent=fate?'理不尽な末路　'+fate.name:'結末　'+end.name;
  dialog.classList.add('finished');done.hidden=false;document.getElementById('film-skip').hidden=true;done.focus({preventScroll:true});
  await new Promise(r=>{done.onclick=r});
  dialog.classList.remove('finished');document.getElementById('film-title').textContent='';
  tableAudio.rain(false);tableAudio.music(-1);fx.clear();dialog.close();film.replaceChildren();running=false;
  return fate;
 };
})();
/* 結末の絵は、遊んでいるあいだに読んでおく */
addEventListener('load',()=>setTimeout(()=>['closed','dishes'].forEach(n=>{new Image().src='img/'+n+'.webp'}),2500));
