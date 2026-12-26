/* 「解く」シリーズ共通：図の枠 plot、中央値 med、切り替え chip。onsen/toku/toku.js と同じもの */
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
const chip=(i,f)=>$(i).addEventListener('click',e=>{const b=e.target.closest('button');if(b)f(+b.dataset.k)});
const redraw=f=>{f();let ww=innerWidth,t;addEventListener('resize',()=>{if(innerWidth===ww)return;ww=innerWidth;clearTimeout(t);t=setTimeout(f,150)})};
/* ここから下は「湯のまわりを解く 陸」以降の共通部品。つまみの値 V、曲線 curve、横棒 hbar、自由な絵 svg */
const V=(i,f)=>{const e=$(i),v=+e.value;e.nextElementSibling.textContent=f(v);return v};
const on=(ids,f)=>ids.split(' ').forEach(i=>$(i).oninput=f);
const N0=n=>Math.round(n).toLocaleString();
function svg(id,h,f,label){const w=$(id).clientWidth||320;$(id).innerHTML=`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label||''}">${f(w)}</svg>`}
function curve(id,o){const p=plot(id,o.h||220,o.x[0],o.x[1],o.y[0],o.y[1],{label:o.yl,yt:o.yt,xt:o.xt,yl:o.yl,xl:o.xl,yf:o.yf,xf:o.xf});
 for(const [fn,c,name,nx,dy] of o.f){const L=[];for(let i=0;i<=200;i++){const x=o.x[0]+(o.x[1]-o.x[0])*i/200,y=fn(x);if(isFinite(y)&&y>=o.y[0]&&y<=o.y[1])L.push([x,y])}if(L.length)p.line(L,{stroke:c||'var(--s1)','stroke-width':3});if(name)p.add('text',{x:p.X(nx),y:p.Y(fn(nx))+(dy||-9),'text-anchor':'middle',style:`fill:${c||'var(--s1)'};font-weight:700`},name)}
 if(o.pt&&o.pt[1]>=o.y[0]&&o.pt[1]<=o.y[1])p.add('circle',{cx:p.X(o.pt[0]),cy:p.Y(o.pt[1]),r:7,fill:'var(--s2)'});return p}
function hbar(id,rows,max,f,l=104,r=62){svg(id,rows.length*32+4,w=>rows.map(([n,v,hot],i)=>{const W=Math.max(1,Math.min(1,v/max)*(w-l-r)),y=i*32+4;return `<text x="${l-8}" y="${y+17}" text-anchor="end"${hot?' font-weight="700"':''}>${n}</text><rect x="${l}" y="${y}" width="${W}" height="23" rx="3" fill="var(--${hot?'s2':'s1'})"/><text x="${l+W+6}" y="${y+17}">${f(v)}</text>`}).join(''),'横棒の比較')}
