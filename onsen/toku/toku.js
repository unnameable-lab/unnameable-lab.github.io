/* 温泉を解く 壱。式はページの各問の下に書いたとおり。別実装（Python・iapws・OR-Tools）と突き合わせ済み */
const $=i=>document.getElementById(i), NS='http://www.w3.org/2000/svg';
const med=a=>{a=a.slice().sort((x,y)=>x-y);const n=a.length;return n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2};
function plot(id,h,x0,x1,y0,y1,o){ // y0=下 y1=上
  const box=$(id),w=box.clientWidth||340,m={l:40,r:12,t:20,b:36,...(o.m||{})};box.innerHTML='';
  const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox',`0 0 ${w} ${h}`);s.setAttribute('role','img');s.setAttribute('aria-label',o.label);box.append(s);
  const X=v=>m.l+(v-x0)/(x1-x0)*(w-m.l-m.r),Y=v=>h-m.b-(v-y0)/(y1-y0)*(h-m.t-m.b);
  const add=(t,a,tx)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(tx!=null)e.textContent=tx;s.append(e);return e};
  for(const v of o.yt){add('line',{class:'g',x1:m.l,x2:w-m.r,y1:Y(v),y2:Y(v)});add('text',{class:'s',x:m.l-6,y:Y(v)+4,'text-anchor':'end'},o.yf?o.yf(v):v)}
  for(const v of o.xt)add('text',{class:'s',x:X(v),y:h-m.b+16,'text-anchor':'middle'},o.xf?o.xf(v):v.toLocaleString());
  add('text',{class:'s',x:4,y:11},o.yl);add('text',{class:'s',x:w-m.r,y:h-3,'text-anchor':'end'},o.xl);
  const line=(p,a)=>add('path',{d:p.map(([x,y],i)=>(i?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1)).join(''),fill:'none','stroke-width':2.2,...a});
  return {X,Y,add,line,w,h};
}
/* 問一 */
const FT=Math.log(2*Math.sqrt(1e-6*10*3.156e7)/.1)-.29, ram=(z,q)=>{const A=q/60*4186*FT/(2*Math.PI*2.5);return 15+.03*A*(1-Math.exp(-z/A))};
function q1(){const q=10**+$('a1').value,Q=q<100?Math.round(q):Math.round(q/10)*10;$('a1o').textContent='毎分'+Q.toLocaleString()+'L';
  $('a1a').innerHTML=`毎分${Q.toLocaleString()}Lなら、1,500mの底で60℃の湯は、地表で<b>${ram(1500,Q).toFixed(1)}℃</b>。${(60-ram(1500,Q)).toFixed(1)}℃冷めます。`;
  const p=plot('f1',300,0,2600,0,95,{label:'井戸の深さと泉温',yt:[0,20,40,60,80],xt:[0,500,1000,1500,2000,2500],yl:'泉温（℃）',xl:'井戸の深さ（m）'});
  for(const w of WELL)p.add('circle',{cx:p.X(w[0]),cy:p.Y(w[1]),r:3.4,fill:w[2]<100?'var(--s1)':'var(--s2)',opacity:.5});
  p.line([[0,15],[2600,93]],{stroke:'var(--mute)','stroke-dasharray':'5 4'});const L=[];for(let z=0;z<=2600;z+=50)L.push([z,z?ram(z,Q):15]);p.line(L,{stroke:'var(--ink)','stroke-width':2.8});}
{const B=[[0,500],[500,1000],[1000,1500],[1500,9999]];$('t1').innerHTML='<tr><th>深さ</th><th>本数</th><th>目安</th><th>冷めた場合</th><th>実際</th></tr>'+B.map(([a,b])=>{const w=WELL.filter(w=>w[0]>=a&&w[0]<b);return `<tr><td>${b>9000?a.toLocaleString()+'m〜':a.toLocaleString()+'〜'+b.toLocaleString()+'m'}</td><td>${w.length}本</td><td>${med(w.map(w=>15+.03*w[0])).toFixed(1)}℃</td><td>${med(w.map(w=>ram(w[0],w[2]))).toFixed(1)}℃</td><td><b>${med(w.map(w=>w[1])).toFixed(1)}℃</b></td></tr>`}).join('');}
/* 水の性質 */
const psat=t=>{const T=t+273.15,h=1-T/647.096;return 22064*Math.exp(647.096/T*(-7.85951783*h+1.84408259*h**1.5-11.7866497*h**3+22.6807411*h**3.5-15.9618719*h**4+1.80122502*h**7.5))};
const rho=t=>{const h=1-(t+273.15)/647.096,c=h**(1/3);return 322*(1+1.99274064*c+1.09965342*c**2-.510839303*c**5-1.75493479*c**16-45.5170352*c**43-6.7469445e5*c**110)};
const tsat=p=>{let a=1,b=373;for(let i=0;i<50;i++){const m=(a+b)/2;psat(m)<p?a=m:b=m}return (a+b)/2};
/* 問二 */
const SRC=[['玉川',98],['熱海',72.2],['蔵王',55.5],['伊東',48.7],['湯之谷',44.1]];let src=1;
$('b5').innerHTML=SRC.map(([n,t],i)=>`<button type="button" data-k="${i}">${n} ${t}℃</button>`).join('');
const loss=(tw,ta,v)=>{const dp=psat(tw)-.6*psat(ta),e=dp*(.089+.0782*v)*1000,c=.0665*(tw-ta)/dp*e,r=.95*5.67e-8*((tw+273.15)**4-(ta+273.15)**4);return [e,c,r]};
function q2(){const [A,D,Ta,v]=['b1','b2','b3','b4'].map(i=>+$(i).value),u=['m²','cm','℃','m/s'];['b1','b2','b3','b4'].forEach((i,n)=>$(i).nextElementSibling.textContent=$(i).value+u[n]);
  [...$('b5').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===src));
  const l=loss(42,Ta,v),S=l[0]+l[1]+l[2],C=D/100*991.4*4180,kw=S*A/1000,need=t=>S*A/(4180*(t-42))*60,[n,t]=SRC[src];
  const run=[[0,42]];let tw=42,s=0,t40=null;const sum=x=>loss(x,Ta,v).reduce((a,b)=>a+b);while(s<6*3600){tw-=sum(tw)*30/C;s+=30;if(t40==null&&tw<=40)t40=s/60;if(s%300===0)run.push([s/3600,tw])}
  const f=x=>x<10?x.toFixed(1):Math.round(x).toLocaleString();
  $('ba').innerHTML=`逃げる熱は${kw.toFixed(1)}kWで、その<b>${Math.round(l[0]/S*100)}%</b>が蒸発です。湯を足さないと、42℃から40℃まで<b>${t40?Math.round(t40)+'分':'6時間以上'}</b>。42℃を保つには、${n}の湯で毎分<b>${f(need(t))}L</b>足りればいい計算です${src!==4?`（湯之谷の44.1℃なら毎分${f(need(44.1))}L）`:'。98℃の玉川なら毎分'+f(need(98))+'Lで済みます'}。`;
  const p=plot('f2',230,0,6,15,43,{label:'湯船の温度の下がり方',yt:[20,25,30,35,40],xt:[0,1,2,3,4,5,6],yl:'湯の温度（℃）',xl:'湯を足さずに経った時間（時間）'});
  p.add('rect',{x:p.X(0),y:p.Y(43),width:p.X(6)-p.X(0),height:p.Y(41)-p.Y(43),fill:'var(--s3)',opacity:.25});p.add('text',{class:'s',x:p.X(6)-4,y:p.Y(41)+13,'text-anchor':'end'},'41〜43℃');p.line(run.filter(a=>a[1]>=15),{stroke:'var(--s2)','stroke-width':3});}
/* 問三 */
const patm=h=>101.325*(1-2.25577e-5*h)**5.25588, BPD=[];{let p=101.325;for(let z=0;z<=1000;z++){const t=tsat(p);BPD.push(t);p+=rho(t)*9.80665/1000}}
const HOT=[['下湯原',27,39.8],['嬉野',30,90],['小浜',80,93.9],['小浜・湯本',90,100.1],['強羅',308,47],['箱根・食塩泉',400,92],['小涌谷の上',500,89]];
function q3(){const h=+$('c1').value,o=$('c1').nextElementSibling;o.textContent=h>=0?h.toLocaleString()+'m':'地下'+(-h).toLocaleString()+'m';
  const t=h>=0?tsat(patm(h)):BPD[-h];$('ca').innerHTML=h>=0?`標高${h.toLocaleString()}mでは、水は<b>${t.toFixed(1)}℃</b>で沸きます。${h>=700&&h<=850?'玉川の湯は98℃。ほとんど沸きながら湧いています。':''}`:`地下${(-h).toLocaleString()}mでは、<b>${t.toFixed(0)}℃</b>まで沸かずにいられます。上がるにつれて圧力が抜け、途中で沸きはじめます。`;
  const p=plot('f3',300,0,300,-1000,0,{label:'深さと沸点',yt:[-1000,-800,-600,-400,-200,0],yf:v=>v?(-v).toLocaleString():'地表',xt:[0,100,200,300],yl:'深さ（m）',xl:'温度（℃）'});
  for(const w of WELL)if(w[0]<=1000)p.add('circle',{cx:p.X(w[1]),cy:p.Y(-w[0]),r:3,fill:'var(--s1)',opacity:.4});
  p.line(BPD.filter((_,i)=>i%10===0).map((t,i)=>[t,-i*10]),{stroke:'var(--ink)','stroke-width':2.8});
  for(const [n,z,t] of HOT)p.add('circle',{cx:p.X(t),cy:p.Y(-z),r:5,fill:'var(--s2)',stroke:'var(--card)','stroke-width':1.5});
  p.add('text',{x:p.X(112),y:p.Y(-400)+4},'箱根・食塩泉 92℃');p.add('text',{x:p.X(230),y:p.Y(-150),'text-anchor':'start'},'沸く');p.add('text',{x:p.X(150),y:p.Y(-700)},'沸かない');
  if(h<0)p.add('circle',{cx:p.X(t),cy:p.Y(h),r:7,fill:'none',stroke:'var(--s2)','stroke-width':3});}
/* 問四 */
const hav=(a,b)=>{const r=Math.PI/180,h=Math.sin((b[2]-a[2])*r/2)**2+Math.cos(a[2]*r)*Math.cos(b[2]*r)*Math.sin((b[3]-a[3])*r/2)**2;return 2*6371.0088*Math.asin(Math.sqrt(h))};
const len=t=>t.reduce((s,a,i)=>s+hav(P[a],P[t[(i+1)%t.length]]),0);
const nn=a=>{const t=[a],r=new Set(P.map((_,i)=>i));r.delete(a);while(r.size){const c=t[t.length-1];let b=-1,m=1e9;for(const j of r){const d=hav(P[c],P[j]);if(d<m){m=d;b=j}}t.push(b);r.delete(b)}return t};
const RT=[TOUR,P.map((_,i)=>nn(i)).reduce((a,b)=>len(b)<len(a)?b:a),P.map((_,i)=>i).sort((a,b)=>P[b][2]-P[a][2])],KM=RT.map(len);let rt=0,land=null,anim=0,path4=null;
function q4(){const box=$('f4'),w=box.clientWidth||340,x0=123,x1=146.2,y0=23.8,y1=45.7,k=Math.cos(35*Math.PI/180),sc=w/((x1-x0)*k),h=(y1-y0)*sc,X=v=>((v-x0)*k*sc).toFixed(1),Y=v=>((y1-v)*sc).toFixed(1);
  [...$('d1').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===rt));
  const t=RT[rt],d=t.map((i,n)=>(n?'L':'M')+X(P[i][3])+' '+Y(P[i][2])).join('')+'Z';
  box.innerHTML=`<svg viewBox="0 0 ${w} ${h.toFixed(0)}" role="img" aria-label="湯めぐりの順路の地図">${land?`<path d="${land.map(r=>r.map((c,i)=>(i?'L':'M')+X(c[0])+' '+Y(c[1])).join('')+'Z').join('')}" fill="var(--band)" stroke="var(--line)"/>`:''}<path id="p4" d="${d}" fill="none" stroke="var(--s2)" stroke-width="2" stroke-linejoin="round"/>${P.map(c=>`<circle cx="${X(c[3])}" cy="${Y(c[2])}" r="2.6" fill="var(--ink)"/>`).join('')}<circle id="m4" r="6" fill="var(--s2)" stroke="var(--card)" stroke-width="2" visibility="hidden"/></svg>`;
  path4=$('p4');cancelAnimationFrame(anim);
  $('da').innerHTML=rt===0?`<b>${Math.round(KM[0]).toLocaleString()} km</b>。1日30km歩いても、${Math.round(KM[0]/30)}日かかります。いちばん長い一歩は、長崎の小浜から西表島までの約1,110km。`:`<b>${Math.round(KM[rt]).toLocaleString()} km</b>。最短より${Math.round((KM[rt]/KM[0]-1)*100)}%長くなります。${rt===1?'目の前のいちばん近い湯を選びつづけると、取り残した湯へあとで戻ることになる。出発点を全部試した中の、いちばんましな結果です。':'東と西を行ったり来たりするためです。'}`;}
$('dg').onclick=()=>{q4();const L=path4.getTotalLength(),t0=performance.now(),T=matchMedia('(prefers-reduced-motion:reduce)').matches?1:9000,m=$('m4');path4.style.strokeDasharray=L;const f=n=>{const u=Math.min(1,(n-t0)/T),q=path4.getPointAtLength(L*u);path4.style.strokeDashoffset=L*(1-u);m.setAttribute('visibility','visible');m.setAttribute('cx',q.x);m.setAttribute('cy',q.y);if(u<1)anim=requestAnimationFrame(f);else path4.style.strokeDasharray=''};anim=requestAnimationFrame(f)};
/* 問五 */
const PH=[['玉川',1.2],['蔵王（川原湯）',1.45],['草津（湯畑）',2.0],['万座（苦湯）',2.2],['水道水のつもり',7.0],['伊東',8.4],['新山根',10.8],['都幾川',11.3],['白馬八方',11.4]];
for(const [i,d] of [['e1',0],['e2',8]])$(i).innerHTML=PH.map(([n,p],k)=>`<option value="${k}"${k===d?' selected':''}>${n} pH${p}</option>`).join('');
const net=p=>10**-p-10**(p-14),mix=(a,b,f)=>{const x=(1-f)*net(a)+f*net(b);const s=Math.sqrt(x*x+4e-14);return x>=0?-Math.log10((x+s)/2):14+Math.log10((-x+s)/2)};
function q5(){const [na,a]=PH[+$('e1').value],[nb,b]=PH[+$('e2').value],f=+$('e3').value/100;$('e3').nextElementSibling.textContent=$('e3').value+'%';
  const x=net(a),y=net(b),r=x*y<0?Math.abs(x/y):null;
  $('ea').innerHTML=`混ぜるとpH<b>${mix(a,b,f).toFixed(2)}</b>。pHの数字をただ平均すると${((1-f)*a+f*b).toFixed(2)}です。`+(r?`ちょうど中性にするには、${na}の湯1Lに${nb}の湯が${r>=1000?'約'+Math.round(r).toLocaleString():r>=10?r.toFixed(0):r.toPrecision(2)}L要ります。`:'');
  const p=plot('f5',240,0,100,0,14,{label:'混ぜた割合とpH',yt:[0,2,4,6,8,10,12,14],xt:[0,25,50,75,100],xf:v=>v+'%',yl:'pH',xl:'湯Bの割合'});
  p.line([[0,a],[100,b]],{stroke:'var(--mute)','stroke-dasharray':'5 4'});const L=[];for(let i=0;i<=1000;i++)L.push([i/10,mix(a,b,i/1000)]);p.line(L,{stroke:'var(--s2)','stroke-width':3});p.add('circle',{cx:p.X(f*100),cy:p.Y(mix(a,b,f)),r:6,fill:'var(--s2)',stroke:'var(--card)','stroke-width':2});}
/* 問六 */
const fd=v=>+v.toExponential()[0],BF=[1,2,3,4,5,6,7,8,9].map(i=>Math.log10(1+1/i)),GD=[KEN5.flat().filter(v=>v),WELL.map(w=>w[2]),WELL.map(w=>w[0])];let gk=0;
const chi8=x=>{const h=x/2;return Math.exp(-h)*(1+h+h*h/2+h**3/6)};
function q6(){[...$('g1').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===gk));const v=GD[gk],n=v.length,c=BF.map((_,i)=>v.filter(x=>fd(x)===i+1).length),x=c.reduce((s,k,i)=>s+(k-n*BF[i])**2/(n*BF[i]),0),pv=chi8(x);
  $('ga').innerHTML=`${n}個のうち、1ではじまるのは<b>${Math.round(c[0]/n*100)}%</b>（法則では30%）。`+['法則とよく合います','1が少なめで、法則から少しずれます。人が「毎分200L」のように切りのよい量で書く癖も混ざっていそうです','まるで合いません。1,000m台まで掘る井戸が多いためで、桁のばらけない数字には、この法則は効きません'][gk]+`（p値 ${pv<.001?'0.001未満':pv.toFixed(3)}）。`;
  const p=plot('f6',240,.4,9.6,0,gk===2?70:40,{label:'頭の数字の割合',yt:gk===2?[0,20,40,60]:[0,10,20,30,40],yf:v=>v+'%',xt:[1,2,3,4,5,6,7,8,9],yl:'割合',xl:'頭の数字'});const bw=(p.X(2)-p.X(1))*.62;
  c.forEach((k,i)=>{const t=p.Y(k/n*100);p.add('rect',{x:p.X(i+1)-bw/2,y:t,width:bw,height:p.Y(0)-t,fill:'var(--s1)',rx:2})});p.line(BF.map((b,i)=>[i+1,b*100]),{stroke:'var(--s2)','stroke-width':2.4});BF.forEach((b,i)=>p.add('circle',{cx:p.X(i+1),cy:p.Y(b*100),r:4,fill:'var(--s2)'}));p.add('text',{x:p.X(3.2),y:p.Y(BF[2]*100)-12,style:'fill:var(--s2)'},'法則の線');}
$('a1').oninput=q1;for(const i of ['b1','b2','b3','b4'])$(i).oninput=q2;$('c1').oninput=q3;for(const i of ['e1','e2','e3'])$(i).oninput=q5;
const chip=(i,f)=>$(i).addEventListener('click',e=>{const b=e.target.closest('button');if(b)f(+b.dataset.k)});
chip('b5',k=>{src=k;q2()});chip('d1',k=>{rt=k;q4()});chip('g1',k=>{gk=k;q6()});
const all=()=>{q1();q2();q3();q4();q5();q6()};all();
fetch('../assets/land.json').then(r=>r.json()).then(j=>{land=typeof j[0][0][0]==='number'?j:j.flat();q4()}).catch(()=>{});
let ww=innerWidth,to;addEventListener('resize',()=>{if(innerWidth===ww)return;ww=innerWidth;clearTimeout(to);to=setTimeout(all,150)});
