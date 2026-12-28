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
 function payout(t){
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
 function jackpot(t,kind){
  const win=kind==='jackpot',draw=kind==='doubleNatural';
  const base=win?590:draw?530:450;
  // Accelerating reel ticks, a sliding electronic whistle, then the payout bell.
  let offset=0;
  for(let i=0;i<12;i++){
   const f=base*Math.pow(win?1.10:1.064,i);
   ring(t+offset,f,0.115,0.14,f*(win?1.75:1.4),'triangle');
   ring(t+offset,f*1.48,0.075,0.075,f*1.65);
   if(win&&i%2===0)impact(t+offset,0.58);
   offset+=0.079-i*0.004;
  }
  ring(t+0.28,base,0.42,0.16,win?3200:1800);
  if(win)t+=0.19; // Leave a beat of silence before the bell lands.
  rustle(t+0.70,4100,0.15,0.62);
  if(win){
   impact(t+0.71,1.45);
   ring(t+0.72,480,0.24,0.28,1920,'sawtooth');
   [870,1380,2120].forEach(f=>metal(t+0.71,f,0.15,0.67));
   [0.85,0.94,1.05,1.18].forEach((at,i)=>metal(t+at,1250+i*160,0.11,0.30));
  }else if(draw){
   metal(t+0.71,1050,0.20,0.36);metal(t+0.99,1050,0.17,0.34);
  }else{
   ring(t+0.71,880,0.54,0.24,170,'triangle');metal(t+0.72,660,0.14,0.3);
  }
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
   case 'raise': for(let i=0;i<6;i++){impact(t+i*0.055,0.5+i*0.07);metal(t+i*0.055,900+i*170,0.16,0.12)} break;
   case 'door': ring(t,92,1.5,0.4,61);rustle(t+0.1,420,0.17,0.4);rustle(t+0.42,360,0.17,0.34);metal(t+0.95,330,0.3,1.3);break;
   case 'chip': for(const offset of [0,0.078,0.14]){ring(t+offset,1450+offset*2300,0.09,0.18);ring(t+offset,3100,0.043,0.06)} break;
   case 'streak': streakUp(t,amount);break;
   case 'after': afterHours(t);break;
   case 'wash': rustle(t,5200,0.12,0.5);rustle(t+0.09,6400,0.10,0.42);metal(t+0.20,1900,0.35,0.16);break;
   case 'win': payout(t);break;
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
  return{refresh,set(n){level=n<0?-1:Math.min(4,n);refresh()}};
 })();
 document.addEventListener('visibilitychange',()=>band.refresh());
 return {play,rain,music:n=>band.set(n)};
})();
