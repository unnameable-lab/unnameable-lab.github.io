// 札の絵（fuda-*.jpg）を作り直す：node tsunagari/fuda.mjs fuda-3.jpg
// data.js の N の順に、works.js のサムネを 160px 角・8列の1枚にまとめる（ffmpeg が要る）。できたら index.html の SP.src を新しい名前に直す
import fs from "node:fs";import{execFileSync}from"node:child_process";import{fileURLToPath}from"node:url";
const D=fileURLToPath(new URL(".",import.meta.url)),R=D+"../",B="https://unnameable-lab.github.io/",out=process.argv[2];
if(!out||fs.existsSync(D+out))throw new Error("まだない名前を渡す（例 fuda-2.jpg）");
const window={};new Function("window",fs.readFileSync(R+"works.js","utf8"))(window);
const {N,PX}=new Function(fs.readFileSync(D+"data.js","utf8")+";return{N,PX}")();
const all=window.ITEMS.flatMap(x=>x.children?.some(c=>c.yt)?x.children:[x]);
const src=Object.entries(N).map(([k,q])=>{const x=all.find(x=>q[0]=="="?x.title==q.slice(1):x.title.startsWith(q));if(!x?.thumb)throw new Error("サムネがない: "+q);
  const u=new URL(x.thumb,B).href,f=R+u.slice(B.length);return{k,f:u.startsWith(B)&&fs.existsSync(f)?f:u}});
const fl=src.map(({k},i)=>`[${i}:v]scale=160:160:force_original_aspect_ratio=increase,crop=160:160:(iw-160)*${PX[k]??.5}:(ih-160)/2,setsar=1,format=yuv420p[v${i}]`).join(";")+";"+src.map((_,i)=>`[v${i}]`).join("")+`xstack=inputs=${src.length}:fill=black:layout=${src.map((_,i)=>i%8*160+"_"+(i>>3)*160).join("|")}[o]`;
execFileSync("ffmpeg",["-loglevel","error",...src.flatMap(s=>["-i",s.f]),"-filter_complex",fl,"-map","[o]","-frames:v","1","-q:v","5",D+out],{stdio:"inherit"});
console.log(out,src.length+"枚",(fs.statSync(D+out).size>>10)+"KB");
