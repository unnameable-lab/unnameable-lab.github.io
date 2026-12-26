/* 湯守：源泉と沢の水だけで湯船を42℃に保つゲーム。泉温は本ページの配列 D の代表値、湯の勢いは湧出量を対数で縮めたもの。
   k = 1秒あたりに湯船の湯が入れ替わる割合。dT/dt = k×(入る湯の温度 − 湯船の温度) */
(()=>{
const root=document.getElementById('yumori'); if(!root) return;
const P=[ // [名前, 県, 泉温, 湧出量L/分, 景色]
['玉川','秋田',98,9000,'yama'],['小浜','長崎',93.9,10417,'umi'],['黒薙','富山',92.5,954,'tani'],['湯の峰','和歌山',92.5,885,'tani'],['和倉','石川',89.1,1600,'umi'],
['熱海','静岡',72.2,18000,'umi'],['草津','群馬',69.7,32300,'yama'],['銀山','山形',66.5,460,'yuki'],['百観音','埼玉',57.3,2250,'machi'],['蔵王','山形',55.5,5700,'yuki'],['伊東','静岡',48.7,34000,'umi']];
const LO=41,HI=43,COLD=15,SEC=12,N=5,KC=.035,KEY='onsen-yumori-v1';
const cv=root.querySelector('canvas'),cx=cv.getContext('2d'),bt=root.querySelector('.push'),go=root.querySelector('.go'),msg=root.querySelector('.msg'),cover=root.querySelector('.cover'),say=cover.querySelector('figcaption');
const kh=q=>.03+.045*Math.min(1,Math.max(0,(Math.log10(q)-2.6)/1.95));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W=0,H=290,st='wait',run=[],ri=0,T=42,valve=0,hold=false,tm=0,ok=0,each=[],G=[],puffs=[],clock=0,last=0,gt=0,best=0,raf=0;
try{best=+localStorage.getItem(KEY)||0}catch(e){}
function size(){const w=cv.parentElement.clientWidth,r=Math.min(3,devicePixelRatio||1); W=w; cv.width=w*r; cv.height=H*r; cv.style.height=H+'px'; cx.setTransform(r,0,0,r,0,0);}
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t)), rgb=a=>`rgb(${a})`;
const water=t=>t<42?mix([58,120,168],[236,196,112],Math.max(0,(t-36)/6)):mix([236,196,112],[226,84,40],Math.min(1,(t-42)/7));
function poly(p,f){cx.beginPath(); p.forEach(([x,y],i)=>i?cx.lineTo(x*W,y):cx.moveTo(x*W,y)); cx.closePath(); cx.fillStyle=f; cx.fill();}
const rnd=i=>{const s=Math.sin(i*127.1+11.7)*43758.5; return s-Math.floor(s)};
function scene(k){
  const g=cx.createLinearGradient(0,0,0,190); g.addColorStop(0,'#0a141d'); g.addColorStop(1,'#24486a'); cx.fillStyle=g; cx.fillRect(0,0,W,H);
  cx.fillStyle='#e9d9a8'; for(let i=0;i<26;i++){cx.globalAlpha=.25+.5*rnd(i+50); cx.fillRect(rnd(i)*W,rnd(i+99)*90,1.5,1.5);} cx.globalAlpha=1;
  if(k==='yama'){
    poly([[0,190],[.12,140],[.3,120],[.5,150],[.62,96],[.7,62],[.76,62],[.86,104],[1,150],[1,190]],'#12222f');
    poly([[.7,62],[.76,62],[.79,76],[.75,86],[.73,72],[.69,88],[.67,75]],'#4d6b84');
    cx.strokeStyle='rgba(214,226,232,.35)'; cx.lineWidth=7; cx.lineCap='round'; cx.beginPath(); cx.moveTo(.73*W,56); cx.bezierCurveTo(.68*W,42,.8*W,34,.72*W,14); cx.stroke();
  }else if(k==='umi'){
    cx.fillStyle='#f0e2b4'; cx.beginPath(); cx.arc(.74*W,52,17,0,7); cx.fill();
    cx.fillStyle='#17405f'; cx.fillRect(0,122,W,70); cx.fillStyle='rgba(240,226,180,.55)'; for(let i=0;i<9;i++){const w=34-i*2; cx.fillRect(.74*W-w/2+Math.sin(clock*1.5+i)*4,127+i*6,w,1.8);}
    poly([[0,122],[0,104],[.1,96],[.22,110],[.34,122]],'#0f202c');
    cx.fillStyle='#0b161e'; cx.fillRect(.45*W,117,26,5); cx.fillRect(.45*W+11,106,2,11); cx.fillStyle='#ffca6b'; cx.fillRect(.45*W+20,113,3,3);
  }else if(k==='yuki'){
    poly([[0,190],[0,110],[.2,72],[.4,112],[.6,78],[.82,116],[1,86],[1,190]],'#35556f');
    for(let i=0;i<4;i++){const x=.04+i*.24,y=122+(i%2)*10; cx.fillStyle='#101c25'; cx.fillRect(x*W,y,.16*W,70); poly([[x-.025,y+3],[x+.08,y-24],[x+.185,y+3]],'#e6edf0'); cx.fillStyle='#ffc562'; for(let j=0;j<3;j++) cx.fillRect((x+.02+j*.048)*W,y+14,.026*W,13);}
    cx.fillStyle='#fff'; for(let i=0;i<34;i++){const y=(rnd(i+7)*190+(still?0:clock*(12+10*rnd(i))))%190; cx.globalAlpha=.75; cx.beginPath(); cx.arc((rnd(i+31)*W+Math.sin(clock+i)*6),y,1.5,0,7); cx.fill();} cx.globalAlpha=1;
  }else if(k==='tani'){
    poly([[0,190],[0,40],[.14,66],[.27,118],[.4,190]],'#142836'); poly([[1,190],[1,26],[.84,60],[.7,112],[.56,190]],'#0f202c'); poly([[.2,190],[.36,120],[.5,96],[.64,124],[.8,190]],'#2b4c66');
    cx.fillStyle='rgba(222,236,242,.75)'; cx.fillRect(.495*W,98,5,92);
    cx.strokeStyle='#8c3b2a'; cx.lineWidth=3; cx.beginPath(); cx.moveTo(.2*W,104); cx.quadraticCurveTo(.5*W,126,.8*W,100); cx.stroke(); cx.lineWidth=1; for(let i=1;i<8;i++){const u=i/8,x=(.2+.6*u)*W,y=(1-u)*(1-u)*104+2*u*(1-u)*126+u*u*100; cx.beginPath(); cx.moveTo(x,y); cx.lineTo(x,y-9); cx.stroke();}
  }else{
    for(let i=0;i<9;i++){const x=i/9*W,w=W/9-3,h=44+rnd(i+3)*70; cx.fillStyle=i%2?'#101d27':'#182b39'; cx.fillRect(x,190-h,w,h); cx.fillStyle='#ffca6b'; for(let a=0;a<3;a++)for(let b=0;b<h/14-1;b++) if(rnd(i*31+a*7+b)>.5) cx.fillRect(x+5+a*(w-8)/3,196-h+b*14,4,6);}
  }
}
function guest(p){
  const {x,y,c}=p, hot=T>HI,cold=T<LO; cx.save(); cx.translate(x+(cold&&!still?Math.sin(clock*40+x)*1.4:0),y);
  cx.fillStyle=hot?'#e2643f':cold?'#a9bccb':'#e8b48c'; cx.beginPath(); cx.arc(0,0,11,0,7); cx.fill();
  if(p.out){cx.beginPath(); cx.ellipse(0,20,10,13,0,0,7); cx.fill();}
  cx.fillStyle='#1b2125'; cx.beginPath(); cx.arc(0,-3,11,Math.PI*1.02,Math.PI*1.98); cx.fill(); cx.fillStyle=c; cx.fillRect(-7,-16,14,5);
  cx.strokeStyle='#1b2125'; cx.lineWidth=1.5; cx.lineCap='round'; cx.beginPath();
  if(hot){cx.moveTo(-6,-1);cx.lineTo(-2,1);cx.lineTo(-6,3);cx.moveTo(6,-1);cx.lineTo(2,1);cx.lineTo(6,3);}
  else{cx.arc(-4,cold?3:1,2.2,cold?Math.PI:0,cold?0:Math.PI);cx.moveTo(6.2,cold?3:1);cx.arc(4,cold?3:1,2.2,cold?Math.PI:0,cold?0:Math.PI);}
  cx.stroke(); cx.beginPath(); if(hot) cx.arc(0,6.5,2.2,0,7); else cx.arc(0,cold?9:4,3,cold?Math.PI*1.2:.4,cold?Math.PI*1.8:2.7); cx.stroke(); cx.restore();
}
function draw(){
  const s=run[ri]||P[5],top=202,L=16,R=W-72; scene(s[4]);
  cx.fillStyle='#0c1318'; cx.fillRect(0,186,W,H-186);
  cx.fillStyle='#3a2a1e'; cx.fillRect(L-8,top-6,R-L+16,78); cx.fillStyle='#5b4330'; for(let x=L-8;x<R+8;x+=22) cx.fillRect(x,top-6,20,78);
  cx.fillStyle='#241a13'; cx.fillRect(L,top-2,R-L,48);
  const wc=water(T);
  for(const p of G.filter(p=>!p.out)) guest(p);
  cx.fillStyle=rgb(wc); cx.beginPath(); cx.moveTo(L,top+46); for(let x=L;x<=R;x+=6) cx.lineTo(x,top+9+(still?0:Math.sin(x*.06+clock*3)*1.8)); cx.lineTo(R,top+9); cx.lineTo(R,top+46); cx.closePath(); cx.globalAlpha=.93; cx.fill(); cx.globalAlpha=1;
  cx.fillStyle='#7a5a3e'; cx.fillRect(L-10,top+44,R-L+20,7);
  for(const p of G.filter(p=>p.out)) guest(p);
  // 湯口
  cx.fillStyle='#6e7d57'; cx.fillRect(0,top-46,46,9); cx.fillStyle='#4d5a3b'; cx.fillRect(28,top-46,3,9);
  if(st==='play'){cx.fillStyle=valve>.5?'#ffe3a0':'#7fb4da'; const w=valve>.5?5+8*(kh(s[3])-.03)/.045:5; cx.beginPath(); cx.moveTo(42,top-44); cx.quadraticCurveTo(56,top-42,56,top+10); cx.lineTo(56-w,top+10); cx.quadraticCurveTo(54-w,top-36,42,top-37); cx.fill();}
  cx.fillStyle='#fff'; for(const p of puffs){cx.globalAlpha=.07*p.l; for(const q of [1,.75,.5]){cx.beginPath(); cx.arc(p.x,p.y,(12+16*(1-p.l))*q,0,7); cx.fill();}} cx.globalAlpha=1;
  // 温度計 36〜48℃
  const x=W-40,y0=250,y1=34,Y=t=>y0+(y1-y0)*Math.min(1,Math.max(0,(t-36)/12));
  cx.fillStyle='rgba(8,14,18,.72)'; cx.fillRect(x-14,y1-18,54,H-y1+18); cx.fillStyle='#33424c'; cx.fillRect(x,y1,10,y0-y1); cx.fillStyle='#00a888'; cx.fillRect(x-4,Y(HI),18,Y(LO)-Y(HI));
  cx.fillStyle='#fff'; cx.beginPath(); cx.moveTo(x+11,Y(T)); cx.lineTo(x-7,Y(T)-7); cx.lineTo(x-7,Y(T)+7); cx.fill();
  cx.font='600 12px "Barlow Condensed","Zen Kaku Gothic New",sans-serif'; cx.textAlign='left'; cx.fillText('43',x+17,Y(HI)+4); cx.fillText('41',x+17,Y(LO)+4);
  // 文字
  cx.textAlign='left'; cx.fillStyle='#fff'; cx.font='700 17px "Zen Kaku Gothic New",sans-serif'; 
  if(st==='play'||st==='intro'){cx.fillText(s[0],14,26); cx.font='13px "Zen Kaku Gothic New",sans-serif'; cx.fillText(`${s[1]}　源泉 ${s[2]}℃`,14,46);
    cx.fillStyle='rgba(255,255,255,.25)'; cx.fillRect(14,56,120,4); cx.fillStyle='#ffca6b'; cx.fillRect(14,56,120*(1-(st==='play'?tm/SEC:0)),4);
    cx.fillStyle='#fff'; cx.font='700 34px "Barlow Condensed",sans-serif'; cx.textAlign='right'; cx.fillText(T.toFixed(1)+'℃',W-66,38);
    if(st==='intro'){cx.fillStyle='rgba(8,14,18,.6)'; cx.fillRect(0,92,W,48); cx.fillStyle='#fff'; cx.textAlign='center'; cx.font='700 18px "Zen Kaku Gothic New",sans-serif'; cx.fillText(`${ri+1}湯目　${s[0]}`,W/2,122);}}
}
function reset(){T=40.5;valve=0;tm=0;ok=0;gt=0;G=[];}
function step(dt){
  clock+=dt;
  if(st==='intro'){tm+=dt; if(tm>1.3){st='play';reset();}}
  else if(st==='play'){
    const s=run[ri]; valve+=((hold?1:0)-valve)*Math.min(1,dt/.22);
    T+=(valve*kh(s[3])*(s[2]-T)+(1-valve)*KC*(COLD-T))*dt; tm+=dt;
    const inb=T>=LO&&T<=HI; if(inb) ok+=dt; gt+=dt;
    const cap=Math.max(3,Math.min(8,Math.floor((W-150)/34)));
    if(inb&&gt>.6&&G.filter(p=>!p.out).length<cap){gt=0; const used=new Set(G.filter(p=>!p.out).map(p=>p.i)); let i=0; while(used.has(i)) i++; G.push({i,x:88+i*(W-172)/cap,y:200,out:0,v:0,c:['#fff','#f2b84b','#7fb4da'][i%3]});}
    if(!inb&&gt>.45){gt=0; const p=G.filter(p=>!p.out).pop(); if(p){p.out=1;p.v=-250;}}
    if(tm>=SEC){each.push(ok); ri++; hold=false; if(ri>=N) end(); else{st='intro';tm=0;G=[];T=40.5;}}
  }
  for(const p of G) if(p.out){p.v+=560*dt;p.y+=p.v*dt;p.x+=46*dt;} G=G.filter(p=>p.y<H+40);
  if(!still&&Math.random()<dt*(T-34)*.9) puffs.push({x:20+Math.random()*(W-90),y:206,l:1}); for(const p of puffs){p.l-=dt*.55;p.y-=dt*42;p.x+=dt*10;} puffs=puffs.filter(p=>p.l>0);
}
function loop(t){const dt=Math.min(.05,(t-last)/1000||0); last=t; step(dt); draw(); root.dataset.st=st; root.dataset.t=T.toFixed(2); if(st!=='wait'&&st!=='end') raf=requestAnimationFrame(loop);}
function start(){size(); const a=P.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} run=a.slice(0,N); ri=0;each=[];G=[];puffs=[];T=40.5;tm=0;st='intro';hold=false; go.hidden=true;bt.hidden=false;cover.hidden=true;bt.focus({preventScroll:true}); msg.textContent='緑の帯（41〜43℃）にいると、客が増える'; last=performance.now(); cancelAnimationFrame(raf); raf=requestAnimationFrame(loop);}
function end(){
  st='end'; const s=each.reduce((a,b)=>a+b,0), n=Math.round(s*10)/10, R=n>=50?['湯守','客はあなたに気づかない。湯加減がよいとき、湯守はいないことになっている。']:n>=36?['見習い','ときどき名湯、ときどき事故。']:n>=20?['薪割り','熱意は伝わった。湯にではなく、客の肌に。']:['客','守る側ではなく、つかる側の才能がある。'];
  const nb=n>best; if(nb){best=n; try{localStorage.setItem(KEY,n)}catch(e){}}
  const hi=each.indexOf(Math.max(...each)),lo=each.indexOf(Math.min(...each));
  msg.innerHTML=`<b>60秒のうち ${n.toFixed(1)}秒　${R[0]}</b><span>${R[1]}</span><span>${n>=1?`いちばん守れたのは${run[hi][0]}（${each[hi].toFixed(1)}秒）、手を焼いたのは${run[lo][0]}（${each[lo].toFixed(1)}秒）。`:''}${nb?'この端末での最高記録':'この端末の最高は '+best.toFixed(1)+'秒'}</span>`;
  say.textContent=n>=50?'いいお湯でした。':n>=36?'おおむね、いいお湯でした。':n>=20?'今日は、少し荒れましたね。':'……沢の水、足しておきますね。'; cover.hidden=false;
  ri=N-1; go.textContent='もう一度'; go.hidden=false; bt.hidden=true; press(false);
}
function press(v){hold=v&&st==='play'; bt.classList.toggle('on',!!v); }
bt.addEventListener('pointerdown',e=>{e.preventDefault(); try{bt.setPointerCapture(e.pointerId)}catch(_){} press(true);});
for(const n of ['pointerup','pointercancel','lostpointercapture']) bt.addEventListener(n,()=>press(false));
bt.addEventListener('contextmenu',e=>e.preventDefault());
bt.addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='Enter'){e.preventDefault(); press(true);}}); bt.addEventListener('keyup',()=>press(false)); bt.addEventListener('blur',()=>press(false));
go.addEventListener('click',start);
addEventListener('resize',()=>{size();draw();});
size(); G=[0,1,2].map(i=>({i,x:88+i*52,y:200,out:0,v:0,c:['#fff','#f2b84b','#7fb4da'][i]})); T=42; draw(); document.fonts&&document.fonts.ready.then(()=>{if(st==='wait') draw();});
if(best) msg.textContent+=`　この端末の最高は ${best.toFixed(1)}秒`;
})();
