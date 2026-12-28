'use strict';
const tableAudio = (() => {
 const toggle = document.getElementById('sound');
 const key = 'midnight-club.sound';
 const masterLevel=0.62;
 let enabled = true, tune = true, context, volume, paper, cardBus, outputBus;
 try { const saved = localStorage.getItem(key); enabled = saved !== 'off'; tune = saved !== 'sfx'; } catch {}
 function label() {
  toggle.textContent = !enabled ? '音 OFF' : tune ? '音 ON' : '曲 なし';
  toggle.setAttribute('aria-pressed',String(enabled));
 }
 function unlock() {
  if (!enabled) return;
  try {
   if (!context) {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    context = new Audio();
    volume = context.createGain();
    volume.gain.value = masterLevel;
    cardBus=context.createGain();cardBus.connect(volume);
    outputBus=volume;
    const limiter=context.createDynamicsCompressor();
    limiter.threshold.value=-12;limiter.knee.value=8;limiter.ratio.value=5;
    volume.connect(limiter);limiter.connect(context.destination);
    paper = context.createBuffer(1, Math.ceil(context.sampleRate * 0.18), context.sampleRate);
    const samples = paper.getChannelData(0);
    for (let i=0;i<samples.length;i++) samples[i]=Math.random()*2-1;
   }
   if (context.state !== 'running') context.resume().catch(()=>{});
   band.refresh();
  } catch {}
 }
 document.addEventListener('click', unlock, true);
 toggle.onclick = () => {
  // 音 ON → 曲 なし（効果音だけ）→ 音 OFF
  if(!enabled){enabled=true;tune=true}else if(tune)tune=false;else enabled=false;
  try { localStorage.setItem(key,!enabled?'off':tune?'on':'sfx'); } catch {}
  unlock();band.refresh();
  if(volume) volume.gain.value = enabled ? masterLevel : 0;
  label();
  if(enabled) play('chip');
 };
 function pulse(source, output, t, duration, level) {
  const gain=context.createGain();
  gain.gain.setValueAtTime(0.0001,t);
  gain.gain.exponentialRampToValueAtTime(level,t+0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001,t+duration);
  output.connect(gain);gain.connect(outputBus);
  source.onended=()=>{source.disconnect();output.disconnect();gain.disconnect();};
  source.start(t);source.stop(t+duration+0.002);
 }
 function rustle(t, frequency, duration, level) {
  const src=context.createBufferSource(),filter=context.createBiquadFilter();
  src.buffer=paper;filter.type='bandpass';filter.Q.value=0.85;
  filter.frequency.setValueAtTime(frequency,t);
  filter.frequency.exponentialRampToValueAtTime(frequency*0.48,t+duration);
  src.connect(filter);pulse(src,filter,t,duration,level);
 }
 function ring(t, frequency, duration, level, end=frequency, shape="sine") {
  const osc=context.createOscillator();
  osc.type=shape;
  osc.frequency.setValueAtTime(frequency,t);
  osc.frequency.exponentialRampToValueAtTime(end,t+duration);
  pulse(osc,osc,t,duration,level);
 }
 // Keep each run of metal strikes slightly different without changing game randomness.
 let winIndex=0,lossIndex=0;
 function metal(t,f,level,tail){
  ring(t,f,tail,level);
  ring(t,f*2.37,tail*0.43,level*0.36);
  ring(t,f*3.16,0.045,level*0.2);
 }
 function impact(t,strength=1){
  ring(t,250,0.13,0.47*strength,76,'triangle');
  ring(t,540,0.052,0.20*strength,160);
  rustle(t,1550,0.057,0.48*strength);
 }
 let dealIndex=0;
 function shootCard(t){
  const f=[900,1120,980,1240][dealIndex++%4];
  rustle(t,4900,0.105,0.83);
  ring(t,f,0.075,0.15,f*2.1,'sawtooth');
  rustle(t+0.052,2400,0.080,0.60);
  impact(t+0.10,0.68);
 }
 function snapCard(t){
  rustle(t,3900,0.060,0.96);
  ring(t,740,0.068,0.28,235,'triangle');
  impact(t+0.014,0.94);
  metal(t+0.058,1150,0.12,0.09);
 }
 function hitCue(t){
  ring(t,430,0.086,0.47,1680,'triangle');
  ring(t+0.077,1680,0.32,0.47,1710);
  ring(t+0.084,3380,0.18,0.12,3400);
 }
 function payout(t,amount){
  if(amount>=20){crash(t,0.6,1.1);coins(t+0.12,Math.min(60,amount*1.4),1.5,0.85)}
  metal(t,940,0.48,0.29);
  metal(t+0.17,1270,0.48,0.30);
  metal(t+0.34,1690,0.52,0.48);
  const start=t+0.48;
  const spacing=[0.065,0.078,0.092][winIndex++%3];
  for(let i=0;i<4;i++)metal(start+i*spacing,1300+i*200,0.17,0.19);
 }
 function disappointment(t){
  // 負けは静かに。低い音がひとつ沈み、チップが卓をすべっていく。
  const base=[196,185,208][lossIndex++%3];
  ring(t,base,1.25,0.34,base*0.74);
  ring(t,base*1.5,0.7,0.09,base*1.1);
  for(let i=0;i<7;i++)rustle(t+0.30+i*0.13,1500-i*110,0.11,0.17-i*0.017);
 }
 function streakUp(t,n){
  const root=523*Math.pow(1.0595,Math.min(n,8)*2-4);
  [1,1.26,1.5,2,2.52].slice(0,Math.min(5,n+1)).forEach((f,i)=>metal(t+i*0.085,root*f,0.55,0.26));
 }
 function afterHours(t){
  [392,494,587,740,659,587,494,587,440,554,659,880].forEach((f,i)=>{ring(t+i*0.62,f,2.2,0.16);ring(t+i*0.62,f*2,0.9,0.035)});
  [196,165,220].forEach((f,i)=>ring(t+i*2.48,f,2.5,0.17));
 }
 let drops=null;
 function rain(on){
  if(!on){if(drops){const d=drops;drops=null;try{d.level.gain.setTargetAtTime(0.0001,context.currentTime,0.25);d.src.stop(context.currentTime+1.5)}catch{}}return}
  if(!context||!volume||drops)return;
  const buf=context.createBuffer(1,context.sampleRate*3,context.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const src=context.createBufferSource(),low=context.createBiquadFilter(),level=context.createGain();
  src.buffer=buf;src.loop=true;low.type='lowpass';low.frequency.value=1500;
  level.gain.setValueAtTime(0.0001,context.currentTime);level.gain.setTargetAtTime(0.16,context.currentTime,0.6);
  src.connect(low);low.connect(level);level.connect(volume);src.start();drops={src,level};
  src.onended=()=>{src.disconnect();low.disconnect();level.disconnect()};
 }
 function softenCards(t,duration){
  const g=cardBus.gain;
  g.cancelScheduledValues(t);g.setValueAtTime(0.19,t);
  g.setValueAtTime(0.19,t+duration);
  g.linearRampToValueAtTime(1,t+duration+0.07);
 }
 /* ざらついた長い金属音の素。シンバルの尾に使う */
 let hiss;
 function wash(t,length,level,cut){
  if(!hiss){
   hiss=context.createBuffer(1,context.sampleRate*2,context.sampleRate);
   const d=hiss.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  }
  const src=context.createBufferSource(),high=context.createBiquadFilter();
  src.buffer=hiss;src.loop=true;high.type='highpass';high.frequency.setValueAtTime(cut,t);high.frequency.linearRampToValueAtTime(cut*1.5,t+length);
  src.connect(high);pulse(src,high,t,length,level);
 }
 /* カシャーン：割れる頭＋そろわない倍音の長い尾 */
 function crash(t,power=1,pitch=1){
  impact(t,1.5*power);
  wash(t,0.16,0.95*power,2300);
  wash(t+0.012,1.9*power,0.42*power,4600);
  [1870,2630,3390,4310,5470,6890,8230].forEach((f,i)=>ring(t+i*0.0035,f*pitch*(0.985+Math.random()*0.03),1.5-i*0.13,(0.20-i*0.018)*power));
 }
 /* コインの雪崩。はじめに密で、だんだんまばらに落ちきる */
 function coins(t,count,span,level=1){
  for(let i=0;i<count;i++){
   const at=t+span*Math.pow(i/count,1.55)+Math.random()*0.03,f=2300+Math.random()*3900,v=(0.09+Math.random()*0.11)*level;
   ring(at,f,0.07+Math.random()*0.12,v,f*0.985);ring(at,f*1.51,0.045,v*0.55);
   if(i%4===0)rustle(at,5200+Math.random()*2600,0.05,0.26*level);
   if(i%9===0)impact(at,0.34*level);
  }
 }
 /* チャキーン：刃を抜くこすれ音と、澄んで長く残る高い響き。近い音を2つずつ重ねてうならせる */
 function chakin(t,power=1){
  rustle(t,3200,0.045,0.8*power);rustle(t+0.055,7200,0.06,0.95*power);
  ring(t+0.05,2100,0.09,0.36*power,5200,'triangle');
  [[3520,.24],[3547,.20],[5290,.17],[5336,.14],[7060,.11],[8920,.08],[10650,.05]].forEach(([f,v],i)=>ring(t+0.085+i*0.002,f,2.1-i*0.2,v*power));
 }
 /* ガシャーン：重い一撃と、金物とガラスがなだれ落ちる破片 */
 function smash(t,power=1){
  impact(t,1.4*power);ring(t,165,0.4,0.5*power,38,'triangle');
  wash(t,0.42,0.85*power,650);
  for(let i=0;i<34;i++){
   const at=t+Math.pow(Math.random(),1.7)*0.75,f=380+Math.random()*1500;
   ring(at,f,0.10+Math.random()*0.16,0.17*power,f*0.97,'square');ring(at,f*2.76,0.09,0.13*power);
   if(i%2)rustle(at,2400+Math.random()*5200,0.07,0.42*power);
  }
 }
 function heartbeat(t){for(const at of [0,0.62,1.12])for(const [d,v] of [[0,0.7],[0.17,0.5]])ring(t+at+d,74,0.16,v,41)}
 function caught(t){
  smash(t,0.8);ring(t,196,0.9,0.34,92,'sawtooth');ring(t,208,0.9,0.30,96,'sawtooth');
  [0.42,0.60].forEach(d=>{ring(t+d,155,0.15,0.4,150,'square')});
 }
 function jackpot(t,kind){
  band.duck(kind==='jackpot'?3.7:1.8);
  if(kind!=='jackpot'){
   // 引き分けと相手のブラックジャックは、短い溜めと一発だけ。
   for(let i=0;i<9;i++)rustle(t+i*(0.11-i*0.004),1500+i*190,0.06,0.3);
   if(kind==='doubleNatural')crash(t+1.27,0.72,0.9);
   else{crash(t+1.27,0.62,0.55);ring(t+1.29,220,1.1,0.32,70,'triangle')}
   return;
  }
  // 溜め：リールがガシャガシャと加速しながら、サイレンが昇る。
  let at=0;
  for(let i=0;at<0.98;i++){
   const k=at/0.98;
   impact(t+at,0.55+k*0.5);rustle(t+at,2600+k*3800,0.05,0.42+k*0.3);metal(t+at,980+k*1900,0.12+k*0.08,0.07);
   at+=0.105-k*0.066;
  }
  ring(t+0.05,420,0.95,0.13,3100,'sawtooth');ring(t+0.05,633,0.95,0.08,4650,'triangle');
  // 抜き放つチャキーン、一拍おいて、崩れ落ちるガシャーン。
  chakin(t+1.13);
  const hit=t+1.44;
  smash(hit);  crash(hit,1.15);ring(hit,118,0.5,0.62,42);
  coins(hit+0.12,96,2.8,1.35);
  // 払い出しのベル。半音ずつ上がって4周。
  for(let n=0;n<4;n++)[1,1.26,1.498,2,1.498,2,2.52,2.996].forEach((r,i)=>{
   const f=784*Math.pow(1.0595,n)*r,when=hit+0.26+n*0.46+i*0.057;
   ring(when,f,0.13,0.105,f,'square');ring(when,f*2,0.16,0.10);
  });
  crash(hit+2.12,0.75,1.12);
  [1568,1976,2349,3136].forEach((f,i)=>metal(hit+2.12+i*0.02,f,0.17,1.1));
  try{navigator.vibrate&&navigator.vibrate([40,60,40,50,40,40,40,30,40,30,40,130,60,220,320,60,60,40,50,40,40,40,40,40,40,40,40,40,40,500,220])}catch{}
 }
 function play(kind,delay=0,amount=1) {
  if(!enabled || !volume || document.hidden) return;
  const t=context.currentTime+delay;
  outputBus=(kind==='deal'||kind==='flip')?cardBus:volume;
  if(kind==='hit')softenCards(t,0.37);
  if(kind==='win'||kind==='loss'||kind==='push')softenCards(t,0.78);
  switch(kind){
   case 'deal': shootCard(t);break;
   case 'flip': snapCard(t);break;
   case 'hit': hitCue(t);break;
   case 'stand': impact(t,1.16);metal(t+0.075,760,0.19,0.21);break;
   case 'blade':
    rustle(t,6100,0.14,0.68);
    ring(t,700,0.105,0.34,2440,'triangle');
    metal(t+0.075,1720,0.31,0.72);
    ring(t+0.09,2560,0.48,0.12,2590);break;
   case 'ultimate':
    ring(t,210,0.26,0.37,1750,'triangle');
    for(let i=0;i<5;i++)metal(t+0.10+i*0.052,770+i*188,0.16,0.11);
    impact(t+0.47,1.25);metal(t+0.48,1420,0.39,0.65);break;
   case 'trick': ring(t,1950,0.14,0.23,380,'triangle');metal(t+0.14,1600,0.22,0.24);break;
   case 'heart': band.duck(1.6);heartbeat(t);break;
   case 'caught': band.set(-1);caught(t);break;
   case 'raise': for(let i=0;i<6;i++){impact(t+i*0.055,0.5+i*0.07);metal(t+i*0.055,900+i*170,0.16,0.12)} break;
   case 'door': ring(t,92,1.5,0.4,61);rustle(t+0.1,420,0.17,0.4);rustle(t+0.42,360,0.17,0.34);metal(t+0.95,330,0.3,1.3);break;
   case 'chip': for(const offset of [0,0.078,0.14]){ring(t+offset,1450+offset*2300,0.09,0.18);ring(t+offset,3100,0.043,0.06)} break;
   case 'streak': streakUp(t,amount);break;
   case 'after': afterHours(t);break;
   case 'wash': rustle(t,5200,0.12,0.5);rustle(t+0.09,6400,0.10,0.42);metal(t+0.20,1900,0.35,0.16);break;
   case 'win': payout(t,amount);break;
   case 'loss': disappointment(t);break;
   case 'push': ring(t,510,0.10,0.14);ring(t+0.13,510,0.12,0.11);break;
   case 'jackpot':case 'dealerNatural':case 'doubleNatural':jackpot(t,kind);break;
  }
 }
 label();
 /* 店の曲（music.mp3）。勝っていないうちは壁越しにこもって聞こえ、連勝するほど扉が開く。
    負けた瞬間に止まり、次の相手の前で、止まったところから続きが鳴る。 */
 const band=(()=>{
  const cut=[380,850,2100,5600,19000],loud=[0.34,0.34,0.36,0.40,0.46];
  let song,door,gain,level=0,playing=false,stop=0;
  function build(){
   song=new Audio('music.mp3');song.loop=true;song.preload='auto';
   door=context.createBiquadFilter();door.type='lowpass';door.Q.value=0.5;door.frequency.value=cut[0];
   gain=context.createGain();gain.gain.value=0.0001;
   context.createMediaElementSource(song).connect(door);door.connect(gain);gain.connect(volume);
  }
  function refresh(){
   if(!context)return;
   const now=context.currentTime;
   if(!enabled||!tune||level<0||document.hidden){
    if(!playing)return;
    playing=false;
    gain.gain.cancelScheduledValues(now);gain.gain.setTargetAtTime(0.0001,now,level<0?0.025:0.08);
    stop=setTimeout(()=>song.pause(),350);
    return;
   }
   if(!song)build();
   if(!playing){
    playing=true;clearTimeout(stop);
    door.frequency.cancelScheduledValues(now);door.frequency.setValueAtTime(cut[level],now);
    song.play().catch(()=>{playing=false});
   }
   door.frequency.setTargetAtTime(cut[level],now,0.5);
   gain.gain.cancelScheduledValues(now);gain.gain.setTargetAtTime(loud[level],now,0.45);
  }
  /* 大きな音のあいだだけ、曲を下げる */
  function duck(seconds){
   if(!playing)return;
   const now=context.currentTime;
   gain.gain.cancelScheduledValues(now);gain.gain.setTargetAtTime(0.05,now,0.06);gain.gain.setTargetAtTime(loud[level],now+seconds,0.5);
  }
  return{refresh,duck,set(n){level=n<0?-1:Math.min(4,n);refresh()}};
 })();
 document.addEventListener('visibilitychange',()=>band.refresh());
 return {play,rain,music:n=>band.set(n)};
})();
