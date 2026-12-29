'use strict';
const cast = [
['bar','バーテンダー・澪','今夜は私が配る番。おかわり、いる？','お強いのね。伝票もお願いしていい？','もう一杯？　カードの話よ。'],
['street','街角の玲','終電まで一局。負けたら歩いて帰るわ。','負けた。駅まで一緒に歩く？','タクシー代、ありがと。'],
['crystal','水晶読み・雪乃','未来が見えるの。自分の手元以外は。','予言どおり。……今書いたけど。','ほら当たり。占い代もいただくわ。'],
['blade','月下の椿','引き際の美しい人、好きよ。','お見事。今ちょっと見とれた。','その勇気、しまう鞘が要るわね。'],
['key','鍵屋の小夜','この卓の鍵？　運のいい人には開いてるわ。','合鍵、作った覚えはないけどな。','鍵は開いてたわ。押す扉を引いたのね。'],
['lab','研究員・翠','仮説を立てたわ。あなた、もう一枚引きたそう。','この結果、二人だけの秘密にしない？','研究費のご協力、どうも。'],
['nun','礼拝堂のルカ','幸運を祈ってる。どちらの、とは言ってないわ。','祈りが通じた。宛先、そっちだったのね。','懺悔は無料。次の一局は有料よ。'],
['cafe','夜喫茶の凪','濃いめにする？　今夜の勝負。','チップ多めね。接客がよかったから？','苦い顔。お砂糖、二つね。'],
['scout','探偵・冴','顔に出るタイプ？　私、よく見てるから。','その顔は覚えた。次は見逃さない。','容疑は晴れたわ。運を隠し持ってはいない。'],
['pilot','航海士・リオ','目的地は21。通過しても折り返せないよ。','着陸、お上手。隣の席、空いてる？','揺れたね。チップだけ降りてもらうよ。']
];
/* 十人の名札がそろった夜にだけ、最後に出てくる */
const owner=['owner','オーナー','全員に勝った人は、久しぶり。……手札は隠さないわ。','この店、あなたに売ろうかしら。','看板はまだ、私のものね。'];
/* 名前は暁（あき）。一度勝って、次に会った夜に名乗る。それまでは画面のどこにも出さない */
const nameOwner=()=>{if(badges.has('named')){owner[1]='オーナー・暁';owner[2]='座って。……暁でいいわ、二人の時は。'}};
nameOwner();
/* 負けて悔しがる顔。img/<役>-lost.webp を置いたら、ここに役の名前を足す */
const lostFaces=new Set([]);
const $ = id => document.getElementById(id);
function shuffled(items){
 const list=items.slice();
 for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
 return list;
}
function newDeck(){return shuffled(['♠','♥','♦','♣'].flatMap(suit=>['A','2','3','4','5','6','7','8','9','10','J','Q','K'].map(rank=>({rank,suit}))))}
function points(hand){
 let sum=0,aces=0;
 for(const c of hand){if(c.rank==='A'){aces++;sum++}else sum+=Number(c.rank)||10}
 return sum+(aces&&sum<=11?10:0);
}
let order,round,bank,deck,player,dealer,finished,line,status;
let ledger=[],busy=false;
let remaining=nightlyCheats,peeked=false,activeTrick='';
/* 育ち具合は一晩、ほかは1局かぎり */
let cheatLevel={peek:0,swap:0,force:0,ledger:0},cheatUsed=false,caughtNow=false,force=0,cover=false,padded=false;
function updateTrickCount(){
 const label='いかさま 残り'+remaining+'回';
 $('cheat').textContent='いかさま ×'+remaining;$('cheat').setAttribute('aria-label',label);
 $('allowance').textContent='今夜あと'+remaining+'回、1局に1回。使うほど育ち、見破られやすくなる。'+(order&&rule().watch?'冴は、特に目ざとい。':'')+(order&&rule().allSeeing?'オーナーには、全部見えている。':'');
}
let knownCard=null, highlight=null, daringFrom=0;
let streak=0, greeting='';
let sky='';
/* 一度でも結末を見た人の、ふつうの夜にだけ出る。確かめるときは URL の末尾に #sky=dark など */
function drawSky(){
 const ask=/^#sky=(\w+)$/.exec(location.hash);
 if(ura)return '';
 if(ask&&skies[ask[1]])return ask[1];
 return endings.some(e=>album.has(e.id))&&Math.random()<.6?pick(Object.keys(skies)):'';
}
function showSky(){
 const s=skies[sky];$('sky').hidden=!s||roleNow()==='owner';
 if(s)$('sky').innerHTML='<b>'+s.name+'</b>'+s.text;
}
let doubles=nightlyDoubles,doubled=false,confessed=false,confessing=false,tricked=false,fixedStake=0,lie={},newBadge=false;
const roleNow=()=>order[round][0];
const ruleRole=()=>ura?'plain':roleNow(),rule=()=>quirks[ruleRole()];
/* 霧の夜は、オーナーのほかには見破られない */
const riskNow=(level,key)=>sky==='fog'&&roleNow()!=='owner'?0:riskOf(ruleRole(),level,key);
const shortName=name=>name.split(/[・の]/).pop();
/* 相手の癖で見えるものを、手番の一言にする */
function tell(){
 const q=rule();
 if(q.color)return '次の札の色は '+('♥♦'.includes(deck.at(-1).suit)?'赤':'黒');
 if(q.lock&&!peeked)return (points([dealer[1]])===10?'伏せ札は 施錠中 ── 10点の札':'伏せ札は 開いてる ── 10点ではない');
 if(q.odds){
  const n=player.length;
  if(!(n in lie)){
   const real=Math.round(100*deck.filter(c=>points([...player,c])>21).length/deck.length);
   lie[n]=Math.random()<.2?(real>=50?real-25-Math.floor(Math.random()*25):real+25+Math.floor(Math.random()*25)):real;
  }
  return '翠の見立て　バースト率 '+lie[n]+'％';
 }
 return 'もう1枚引く？　ここで止める？';
}
function reset(back=false){ura=back===true;document.body.dataset.ura=ura?'1':'';streak=0;bout=[0,0];between=endless=false;doubles=nightlyDoubles;fixedStake=ura?20:0;highlight=null;sky=drawSky();document.body.dataset.sky=sky;remaining=sky==='fog'?3:nightlyCheats;cheatLevel={peek:0,swap:0,force:0,ledger:0};ledger=[];order=[cast[0],...shuffled(cast.slice(1))];round=0;bank=100;start()}
/* ---- 裏の夜。暁に勝った人だけ。賭けは20枚で、いかさまをするのは相手のほう ----
   本物は「伏せ札」がずれる。表の札がずれるのと、伏せ札が光るだけなのは、ひっかけ。局が進むほど速い。
   動くのを待たずに止めても、すり替えは行われる（見る前に終わるだけ） */
let ura=false,sham=null,shamTimer=0,called='';
const exposed={
 bar:'……見てたの？　グラスのほうを見ててよ。',street:'うわ、最悪。いまの、ネオンのせいにしといて。',crystal:'見破られる未来だけ、見えなかった。',blade:'不覚。……斬るなら、早くしろ。',
 key:'私の手元を開けたの、あなたが初めて。',lab:'観測された時点で、私の負けね。',nun:'……懺悔します。袖の中に、あと三枚。',cafe:'ばれた。……カップの底に隠せばよかった。',
 scout:'探偵が現行犯って、笑えないわね。',pilot:'あー、進路変更、見られてた？'
};
/* 手口は十人十色。p＝すり替える局の割合、fake＝ひっかけだけの局の割合、decoys＝ひっかけの種類（up 表の札がずれる／glint 伏せ札が光る）、
   wait＝動くまでのミリ秒、speed＝動く長さの倍率、both＝表の札もいっしょに動かす、twice＝先にひっかけを1回入れる、dx＝ずれる幅 */
const hands={
 bar:    {text:'素直に、伏せ札をずらす',p:.5,fake:.25,decoys:['up'],wait:[700,2400],speed:1.1},
 street: {text:'終電前。配ってすぐに動かす',p:.45,fake:.35,decoys:['up','glint'],wait:[120,600],speed:1},
 crystal:{text:'水晶の光で、目をくらます',p:.4,fake:.45,decoys:['glint'],wait:[600,2600],speed:1},
 blade:  {text:'一閃。まばたきより速い',p:.5,fake:.2,decoys:['up'],wait:[700,2600],speed:.5},
 key:    {text:'表の札も、いっしょに動かす',p:.45,fake:.4,decoys:['up'],wait:[600,2600],speed:1,both:true},
 lab:    {text:'一度目は、かならず陽動',p:.45,fake:.4,decoys:['up','glint'],wait:[500,1800],speed:1,twice:true},
 nun:    {text:'めったにしない。疑うほうが罪',p:.2,fake:.5,decoys:['up','glint'],wait:[600,2600],speed:1},
 cafe:   {text:'ほんの少しだけ、ゆっくりずらす',p:.5,fake:.3,decoys:['glint'],wait:[600,2600],speed:1.9,dx:.3},
 scout:  {text:'目を離すまで、じっと待つ',p:.5,fake:.3,decoys:['up','glint'],wait:[2600,5200],speed:.85},
 pilot:  {text:'大きく揺らして、ごまかす',p:.45,fake:.45,decoys:['up'],wait:[600,2600],speed:.8,dx:1.9}
};
function planSham(){
 clearTimeout(shamTimer);sham=null;
 if(!ura||finished)return;
 const h=hands[roleNow()],r=Math.random(),real=r<h.p,fake=!real&&r<h.p+h.fake;
 const seq=real?(h.twice?[pick(h.decoys),'real']:['real']):fake?[pick(h.decoys)]:[];
 sham={kind:real?'real':fake?seq[0]:'none',seq,moved:false,last:'',card:null};
 const go=()=>{
  if(finished||!sham||!sham.seq.length)return;
  if(busy||document.querySelector('dialog[open]')||document.hidden){shamTimer=setTimeout(go,350);return}
  if(peeked&&sham.kind==='real'&&!sham.moved){sham.kind='none';sham.seq=[];return}
  moveSham(sham.seq.shift());
  if(sham.seq.length)shamTimer=setTimeout(go,900+Math.random()*900);
 };
 if(seq.length)shamTimer=setTimeout(go,h.wait[0]+Math.random()*(h.wait[1]-h.wait[0]));
}
function loadSham(){
 const up=points([dealer[0]]);
 dealer[1]=sham.card={rank:up===11?'9':up===10?'10':up===9?'A':String(11-up),suit:'♠♥♦♣'[Math.floor(Math.random()*4)]};
}
function moveSham(kind=sham.kind){
 const h=hands[roleNow()],real=kind==='real',dc=$('dc').children;
 sham.last=kind;if(real){sham.moved=true;loadSham()}
 if(calm()){status=real?'伏せ札が、さっきと少し違う':kind==='up'?'表の札が、少しずれた':'伏せ札が、光った';$('message').textContent=status;return}
 for(const slot of real&&h.both?[dc[0],dc[1]]:[dc[kind==='up'?0:1]]){
  slot.style.setProperty('--sham',Math.max(170,(620-32*round)*h.speed)+'ms');slot.style.setProperty('--dx',h.dx||1);
  slot.classList.remove('land');   // 残すと、揺れ終わりに配る動きがもう一度走る
  slot.classList.add(kind==='glint'?'sham-glint':'sham-slip');
  setTimeout(()=>slot.classList.remove('sham-glint','sham-slip'),1250);
 }
 tableAudio.play('flip');
}
$('call').onclick=()=>{
 if(!ura||busy||finished||!sham)return;
 const hit=sham.kind==='real'&&sham.moved;
 called=hit?'hit':'miss';tableAudio.play(hit?'raise':'caught');
 settle(hit?20:-20,hit?'見破った。袖から札が落ちた':!sham.last?'まだ、何も起きていなかった':sham.last==='up'?'動いたのは、表の札だった':'伏せ札は、光っただけだった');
};
function start(){
 knownCard=null;daringFrom=0;activeTrick='';peeked=false;daringHit=false;cheatUsed=caughtNow=cover=padded=between=blank=seat=given=false;force=endless?99:0;
 doubled=confessed=confessing=tricked=false;lie={};called='';sham=null;clearTimeout(shamTimer);
 $('dc').replaceChildren();$('pc').replaceChildren();
 deck=newDeck();player=[deck.pop()];dealer=[deck.pop()];player.push(deck.pop());dealer.push(deck.pop());finished=false;
 mood.open(streak);if(roleNow()==='owner')tableAudio.music(4);
 showSky();
 greeting=(roleNow()==='owner'&&boutLine.open[bout.join('-')])||(streak>=4&&rattled[order[round][0]])||order[round][2];
 line=greeting;status=ura&&round===0?'伏せ札が動いたら、見破る':tell();
 if(endless)status='夜は、まだ終わっていない。相手は止まれない';
 endless=false;
 const p=points(player)===21,d=points(dealer)===21;
 if(p||d)finish(p&&d?'push':p?'win':'lose',p&&d?'両者ブラックジャック':p?'ブラックジャック！':'相手がブラックジャック',p);else{planSham();render()}
}
// Each row holds a peek win/loss, a daring hit win/loss, and a retreat.
const replies={
 bar:['見てもいいわ。今夜の一杯はそっち持ちね。','ちゃんと見た？　じゃあ今の負け、私のせいにはできないね。','あそこでおかわり？　……次の一杯は私が出すわ。','注文は通っちゃったの。お会計、お願いね。','三枚置いて帰るの？　律儀な飲み逃げね。'],
 street:['その目、終電の時刻表くらいよく読むね。','札まで見て迷子？　駅まで送ろうか。','赤になりかけで渡り切るタイプか。手に汗かいた。','駆け込み、間に合わなかったね。一本歩く？','ここで抜けるんだ。終電ならまだあるよ。'],
 crystal:['水晶、貸すまでもなかったわね。','未来は見えてたのに。その先があったわね。','そんな未来、私の水晶には映らなかった。','割れたのは予想だけ。水晶は無事よ。','逃げる姿まで見えてたわ。……いまのは本当。'],
 blade:['見切ったか。目はいいな。','見えてなお踏み込んだか。嫌いじゃない。','あそこから踏み込むとは。一本取られた。','踏み込みが深い。次は半歩だけにしろ。','その引き際、見事。追わずにおこう。'],
 key:['鍵穴からよく見えたでしょう。どうぞお通り。','鍵穴から見てたのに、押す方を間違えた？','最後の一枚で開けるなんて、うちで働く？','もう一ひねりで、鍵が折れちゃったわね。','出口の鍵なら三枚で。毎度。'],
 lab:['観察してから判断。きれいな手順ね。','観察は正確。考察は追試ね。','成功例として記録するわ。推奨はしないけど。','その一枚が要ると思った理由、レポートでお願い。','実験中止ね。撤収費は三枚です。'],
 nun:['覗いたことは黙っておきます。今日だけ。','札は見えても、救いは見えませんでしたね。','その一枚、私まで祈ってしまいました。','その勇気に祝福を。チップはこちらへ。','三枚の寄進、確かに。足元にお気をつけて。'],
 cafe:['裏を見て決めたのね。通の頼み方だわ。','裏メニューを読んでも、苦い日はあるよ。','その追加注文、ほんとに飲み切ったのね。','最後の一杯、ちょっと濃すぎたね。','お持ち帰りね。袋代は三枚です。'],
 scout:['証拠を見てから勝負した。筋が通ってる。','証拠は揃ってたのよ。推理を聞かせて。','あそこで引くとは。調書にどう書こう。','現場に残ってたのは、余計な一枚ね。','三枚だけ残して姿を消す。特徴は覚えたわ。'],
 pilot:['計器を読んで着陸。いい腕ね。','計器は正常。航路を見直そうか。','あの高度からもう一段？　よく着地したね。','ちょっと飛びすぎ。着陸料、いただくよ。','途中下船ね。忘れ物、ない？']
};
replies.owner=['見えていて、なお勝つのね。','見えていたのに？　いい夜ね。','その一枚を引ける人、待ってたの。','欲張りは嫌いじゃないわ。払えるなら。','帰るの？　扉は開けておくわ。'];
let daringHit=false;
/* オーナーとの三本勝負。先に二本取ったほうの勝ち。between は、次の一本が残っているあいだ */
let bout=[0,0],between=false,delta=0,blank=false,seat=false,given=false,endless=false;
const kanji=['一','二','三'],scoreText=()=>bout[0]+'−'+bout[1];
const boutLine={
 win:['あら。一本、取られたわね。','二本目は、あなたの夜ね。'],lose:['まず一本。まだ、本気ではないのだけど。','これで並んだわ。次が最後ね。'],
 open:{'1-0':'次は、少しだけ本気を出すわ。','0-1':'もう後がないわね。……座り直す？','1-1':'三本目なんて、いつ以来かしら。'}
};
function closingLine(change){
 const row=replies[order[round][0]];
 if(called)return called==='hit'?exposed[roleNow()]:'疑ったのね。傷ついたぶん、いただくわ。';
 if(caughtNow)return caughtLine[roleNow()];
 if(change===0)return 'おあいこね。あなたと私、気が合うのかも。';
 if(activeTrick==='peek')return row[change>0?0:1];
 if(daringHit)return row[change>0?2:3];
 return order[round][change>0?3:4];
}
function finish(outcome,reason,natural=false){
 if(outcome==='push'&&sky==='rain'&&roleNow()!=='owner'){outcome='win';reason='雨の夜の引き分けは、あなたの勝ち'}
 if(outcome==='push'&&seat){outcome='win';reason='引き分けは、店主の勝ち'}
 if(outcome==='push'&&rule().tieLoses){outcome='lose';reason=(reason.startsWith('札を')?reason.replace('引き分け',''):'')+'引き分けは'+shortName(order[round][1])+'の勝ち'}
 if(sham?.card&&dealer[1]===sham.card&&outcome==='lose'&&points(player)<=21)reason='札を、すり替えられていた';
 if(doubled)reason='倍賭け・'+reason;
 if(padded&&outcome==='win')reason+='・水増し';
 if(cover&&outcome==='lose')reason+='・帳消し';
 if(roleNow()==='owner'){
  const won=outcome==='win';bout[won?0:1]++;
  if(Math.max(...bout)<2){
   between=finished=true;delta=0;line=caughtNow?caughtLine.owner:boutLine[won?'win':'lose'][bout[won?1:0]];
   status=reason+'　'+(won?'一本取った':'一本取られた')+'　'+scoreText();render();return;
  }
  reason+='・'+scoreText();
 }
 settle(payout({role:ruleRole(),sky:roleNow()==='owner'?'':sky,outcome,natural,doubled,tricked,padded,cover,fixed:fixedStake}),reason);
}
function settle(change,reason){
 newBadge=change>0&&badges.add(roleNow());
 if(change>0)streak++;else if(change<0)streak=0;
 finished=true;delta=change;bank+=change;ledger.push(change);line=closingLine(change);
 status=reason+'　'+(change>0?'＋'+change:change<0?'−'+Math.abs(change):'±0')+' チップ';
 if(round===order.length-1&&!ownerWaits())status+=' ｜ 最終 '+bank+' 枚';
 const priority=caughtNow||daringHit&&change>0?4:activeTrick&&change>0?3:activeTrick?2:1;
 if(!highlight||priority>=highlight.priority){
  const action=daringHit&&change>0?daringFrom+'点から引いて '+points(player)+'点で勝利':caughtNow?'いかさまを見破られた':activeTrick&&change>0?'いかさまで'+reason:reason;
  highlight={priority,role:roleNow(),text:(roleNow()==='owner'?'三本勝負':'第'+(round+1)+'局')+'　'+order[round][1]+'戦。'+action+'。'};
 }
 render();
}
function hit(){if(finished)return;if(points(player)>=18){daringHit=true;daringFrom=points(player)}player.push(deck.pop());
 const p=points(player),q=rule();
 if(p>21){
  if(q.mercy&&!confessed){confessed=confessing=true;daringHit=false;status=p+'点。……いまの一枚は、見なかったことに。';render();return}
  finish('lose','バースト');
 }else if(q.five&&player.length===5)finish('win','5枚で着陸成功');
 else if(p===21)stand();
 else{status=tell();render()}
}
/* 倍賭け。最初の2枚のうちだけ、一晩に3回 */
const canDouble=()=>!finished&&!busy&&!doubled&&!confessed&&doubles>0&&player.length===2&&!rule().open&&!ura;
function doubleDown(){
 if(!canDouble())return;
 doubled=true;doubles--;mood.raise();tableAudio.play('raise');showStake();showDouble();
}
function showStake(){
 const n=stakeOf(ruleRole(),doubled,fixedStake),s=document.createElement('small');
 s.className='stake';s.textContent='賭け '+n;
 $('round').textContent=roleNow()==='owner'?kanji[bout[0]+bout[1]-(finished?1:0)]+'本目　'+scoreText():ura?'裏 '+(round+1)+' 局 / 10':'第 '+(round+1)+' 局 / 10';
 $('round').append(s);
}
function showDouble(){
 $('call').hidden=finished||!ura;
 $('double').hidden=ura||finished||rule().open||doubled||player.length!==2||confessed||!doubles;
 $('double').textContent='倍賭け';$('double').dataset.left='あと'+doubles;
}
/* 名札が十人ぶんそろっていれば、10局目のあとに扉が開く */
const ownerWaits=()=>!ura&&round===9&&order.length===10&&badges.complete()&&bank>=20;
function invite(){
 const promised=badges.has('owner')&&!badges.has('named'),again=badges.has('named');
 $('invite-title').textContent=promised?'約束だったわね。':again?'また、来たのね。':'三本、付き合って。';
 $('invite-line').textContent=promised?'「私の名前。暁と書いて、あき」':again?'「名前を呼ぶ人が、ひとり増えたわ」':'「十人ぶんの名札、そろえたのね」';
 if(promised){badges.add('named');nameOwner()}
 $('invite-stake').textContent='三本勝負。賭けは持ち点の半分、'+Math.floor(bank/2)+'枚。';
 tableAudio.play('door');$('invite').showModal();
}
$('accept').onclick=()=>{$('invite').close();order.push(owner);bout=[0,0];fixedStake=Math.floor(bank/2);round++;start()};
$('decline').onclick=()=>{$('invite').close();goHome()};
$('invite').oncancel=e=>e.preventDefault();
$('double').onclick=doubleDown;
function stand(){
 if(finished)return;
 let back=0;
 if(sham?.kind==='real'&&!sham.moved&&!peeked&&dealer.length===2){sham.moved=true;loadSham()}
 if(sham?.card&&dealer[1]===sham.card&&points(dealer)===11)deck.push({rank:'10',suit:'♠'});
 if(blank);
 else if(rule().read&&!force){
  // 勝つまで引く。飛ぶ札は底へ戻す。戻しきったら、飛ぶしかない
  while(points(dealer)<points(player)){
   if(back<rule().read&&points([...dealer,deck.at(-1)])>21){deck.unshift(deck.pop());back++}
   else dealer.push(deck.pop());
  }
 }else while(points(dealer)<(rule().stop||17))dealer.push(deck.pop());
 const swapped=back?'札を'+back+'枚戻して、':'';
 const willing=points(dealer);
 for(let i=0;i<force&&points(dealer)<=21;i++)dealer.push(deck.pop());
 const d=points(dealer),p=points(player);
 if(d>21)finish('win',force&&willing<=21?'引かせて、バーストさせた':swapped+'相手がバースト');else if(p===d)finish('push',swapped+'引き分け');else finish(p>d?'win':'lose',p>d?'あなたの勝ち':swapped+(swapped?d+'点':'ディーラーの勝ち'));
}
const courtArt={J:['scout','pilot','blade','lab'],Q:['bar','key','crystal','nun'],K:['street','blade','cafe','pilot']};
function cards(target,hand,hidden){
 const pile=$(target);
 let revealTime=0;
 hand.forEach((c,i)=>{
  const down=hidden&&(i===1||sky==='dark'&&i===0&&roleNow()!=='owner');
  const previous=pile.children[i];
  if(previous && (down || previous.dataset.hidden!=='yes'))return;
  const el=document.createElement('span');
  el.className='card';
  el.setAttribute('role','img');
  if(down){
   el.classList.add('back'); el.setAttribute('aria-label','伏せ札');
   el.innerHTML='<b class="seal">♠</b>';
  }else{
   if('♥♦'.includes(c.suit))el.classList.add('red');
   el.setAttribute('aria-label',c.suit+' '+c.rank);
   const index='<b class="index">'+c.rank+'<small>'+c.suit+'</small></b>';
   const art=courtArt[c.rank];
   const center=art?'<img class="cameo" alt="" src="img/'+art['♠♥♦♣'.indexOf(c.suit)]+'.webp">':'<strong class="emblem">'+c.suit+'</strong>';
   el.innerHTML=index+'<span class="medal">'+center+'</span>'+index;
  }
  const slot=document.createElement('span');
  slot.className='card slot';slot.dataset.hidden=down?'yes':'no';
  const turn=document.createElement('span');turn.className='turn';
  el.classList.add('face');turn.append(el);
  if(!down){
   const reverse=document.createElement('span');reverse.className='card back reverse';
   reverse.innerHTML='<b class="seal">♠</b>';reverse.setAttribute('aria-hidden','true');turn.append(reverse);
  }
  slot.append(turn);
  const opening=player.length===2&&dealer.length===2&&!previous;
  const lag=opening?(i*2+(target==='dc'?1:0))*70:target==='dc'?Math.max(0,i-1)*90:0;
  revealTime=Math.max(revealTime,lag+(down?340:510));
  if(!previous)tableAudio.play('deal',lag/1000);
  if(!down)tableAudio.play('flip',lag/1000+0.21);
  slot.style.setProperty('--lag',lag+'ms');
  if(previous){previous.replaceWith(slot)}else{slot.classList.add('land');pile.append(slot)}
  if(!down)slot.classList.add('flip');
  if(i===hand.length-1)pile.scrollLeft=pile.scrollWidth;
 });
 return revealTime;
}
function showBlackjack(playerNatural,dealerNatural,hand){
 const dialog=$('cutin');
 if(dialog.open)return Promise.resolve();
 $('winner').textContent=playerNatural&&dealerNatural?'両者 ブラックジャック':playerNatural?'あなたのブラックジャック':'ディーラーのブラックジャック';
 $('bj-pair').replaceChildren(...hand.map(card=>{
  const face=document.createElement('b');
  face.textContent=card.rank+' '+card.suit;
  if('♥♦'.includes(card.suit))face.className='scarlet';
  return face;
 }));
 dialog.showModal();
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 tableAudio.play(playerNatural&&dealerNatural?'doubleNatural':playerNatural?'jackpot':'dealerNatural');
 const strike=setTimeout(()=>tableAudio.play('blade'),reduced?0:1250);
 return new Promise(resolve=>dialog.addEventListener('close',()=>{clearTimeout(strike);resolve()},{once:true}));
}
$('bj-close').onclick=()=>$('cutin').close();
$('bj-demo').onclick=()=>showBlackjack(true,false,[{rank:'A',suit:'♠'},{rank:'K',suit:'♥'}]);
function showForecast(){
 const el=$('forecast');
 el.hidden=finished||!knownCard||knownCard!==deck.at(-1);
 if(!el.hidden)el.textContent='次の札 '+cardLabel(knownCard);
}
function render(){
 showForecast();
 const [role,name]=order[round];$('photo').src='img/'+artOf(role)+'.webp';$('photo').alt=name;$('inspect').style.setProperty('--scene','url("img/'+artOf(role)+'.webp")');$('quirk').textContent=ura?hands[role].text:rule().text;$('quirk').dataset.kind=ura?'手口':'癖';$('name').textContent=name;$('tag').textContent='TONIGHT’S DEALER';
 const opening=$('pc').children.length===0;
 if(opening){$('ps').textContent='…';$('ds').textContent='…';$('quote').textContent='「'+greeting+'」'}
 showStake();showDouble();$('double').disabled=$('call').disabled=true;
 $('bank').textContent='持ち点 '+(finished?bank-delta:bank)+' 枚';
 $('message').textContent=finished?'勝負判定中…':status;
 $('cheat').hidden=finished;updateTrickCount();$('cheat').disabled=true;
 const revealTime=Math.max(cards('dc',dealer,!finished&&!peeked&&!rule().open),cards('pc',player,false));
 const natural=finished&&!tricked&&((player.length===2&&points(player)===21)||(dealer.length===2&&points(dealer)===21));
 const last=finished&&!between&&round===order.length-1;
 $('hit').hidden=$('stand').hidden=finished;$('next').hidden=!finished;$('next').textContent=between?kanji[bout[0]+bout[1]]+'本目へ':last?(ownerWaits()?'店の奥の扉が、開いている':'今夜の伝票を見る'):'次のディーラーへ';
 busy=true;
 for(const id of ['hit','stand','next'])$(id).disabled=true;
 const pause=matchMedia('(prefers-reduced-motion: reduce)').matches?0:revealTime;
 setTimeout(async()=>{
  $('ps').textContent=points(player)+' 点';
  $('ds').textContent=(finished||peeked||rule().open)?points(dealer)+' 点':sky==='dark'&&roleNow()!=='owner'?'？ ＋ ？':points([dealer[0]])+' ＋ ？';
  if(confessing){
   $('message').textContent=status;tableAudio.play('push');
   await new Promise(r=>setTimeout(r,1300));
   deck.unshift(player.pop());$('pc').lastElementChild.remove();
   confessing=false;knownCard=null;showForecast();
   $('ps').textContent=points(player)+' 点';status='取り消しは一度きり。引く？　止める？';$('message').textContent=status;
  }
  if(natural){
   const p=player.length===2&&points(player)===21,d=dealer.length===2&&points(dealer)===21;
   await showBlackjack(p,d,p?player:dealer);
  }
  if(finished){
   $('message').textContent=status;
   const change=between?(status.includes('一本取った')?12:-12):delta;
   mood.settle(change,streak,bank,{name:order[round][1],line,big:natural||called==='hit'||daringHit||doubled||streak>=3||(activeTrick&&change>0)||role==='owner',badge:newBadge?badges.count():0,mark:between?'一本':''});
   if(change>0&&lostFaces.has(role))$('photo').src='img/'+role+'-lost.webp';
   tableAudio.play(change>0?'win':change<0?'loss':'push',0,change);
   await new Promise(resolve=>setTimeout(resolve,220));
   $('quote').textContent='「'+line+'」';

  }
  busy=false;$('cheat').disabled=remaining===0||finished||cheatUsed;for(const id of ['hit','stand','next','double','call'])$(id).disabled=false;
 },pause);
}
function closeNight(){
 const beaten=order.filter((_,i)=>ledger[i]>0),lost=order.filter((_,i)=>ledger[i]<0);
 const stay=beaten.find(d=>d[0]==='owner')||beaten[Math.floor(Math.random()*beaten.length)]||order[0];
 return finale({bank,ura,beaten,stay,last:lost.at(-1)||order[0]});
}
function goHome(){$('next').disabled=true;closeNight().then(fate=>{showReceipt(fate);$('next').disabled=false})}
/* 自己最高。表と裏で別々に、この端末にだけ残る。理不尽な末路の夜は数えない */
function record(kind,value){
 const key='midnight-club.best';let data={};
 try{data=JSON.parse(localStorage.getItem(key))||{}}catch{}
 if(value!==null&&!(data[kind]>=value)){data[kind]=value;try{localStorage.setItem(key,JSON.stringify(data))}catch{}}
 return data[kind]??null;
}
function showReceipt(fate){
   const shown=badges.has('owner')||order.length>10?[...cast,owner]:cast;
   $('roster').replaceChildren(...shown.map(([role,name])=>{
    const tag=document.createElement('figure'),img=new Image(),cap=document.createElement('figcaption'),got=badges.has(role);
    img.src='img/'+artOf(role)+'.webp';img.alt=name+(got?'（勝ったことがある）':'（まだ勝っていない）');
    cap.textContent=got?shortName(name):'──';tag.className=got?'got':'';tag.append(img,cap);return tag;
   }));
   $('badge-count').textContent=badges.complete()?(badges.has('owner')?'名札は、オーナーのぶんまでそろった。':'名札 10／10。店の奥の扉が開いている。'):'名札 '+badges.count()+'／10　勝った相手の名札が残ります';
   $('total').textContent=(fate?0:bank)+' チップ';
   if(fate){const s=document.createElement('small');s.textContent=(bank>0?bank+' 枚は、':'')+fate.took;$('total').append(s)}
   $('record').textContent=ledger.filter(n=>n>0).length+'勝　'+ledger.filter(n=>n<0).length+'敗　'+ledger.filter(n=>n===0).length+'分';
   slipInfo={ending:(fate||endingOf(bank,ura)).name,chips:fate?0:bank,record:$('record').textContent,sky:skies[sky]?.name};$('keep').textContent='伝票を画像で残す';
   const high=record(ura?'ura':'night',fate?null:bank);
   if(high!==null)$('record').append('　'+(ura?'裏の':'')+'自己最高 '+high);
   $('ura').hidden=!badges.has('owner');$('ura').textContent=ura?'もう一度、裏の夜へ':'裏の夜へ';
   if(album.has('heir'))$('badge-count').textContent='店の鍵は、あなたが持っている。';
   $('memory').textContent=highlight.text;
   const now=fate||endingOf(bank,ura),odd=[...absurds,heir].filter(a=>album.has(a.id));
   $('album').replaceChildren(...[...endings,...odd].map(e=>{const s=document.createElement('span'),seen=album.has(e.id);s.textContent=seen?e.name:'？？？';s.className=(seen?'seen':'')+(e===heir?' heir':odd.includes(e)?' odd':'')+(e===now?' now':'');return s}));
   $('ending').showModal();
  }
$('hit').onclick=()=>{if(!busy&&!finished){tableAudio.play('hit');hit()}};$('stand').onclick=()=>{if(!busy&&!finished){tableAudio.play('stand');stand()}};
$('next').onclick=()=>{if(busy||!finished)return;if(between){start();return}if(ownerWaits()){invite();return}if(round===order.length-1){goHome();return}round++;start()};
$('next').textContent='次のディーラーへ';
$('ending').oncancel=e=>e.preventDefault();
$('again').onclick=()=>{$('ending').close();reset()};
/* 伝票を1枚の絵にする。共有できる端末では共有、そうでなければ保存 */
async function drawReceipt(){
 await document.fonts.ready;
 const c=document.createElement('canvas'),g=c.getContext('2d'),W=c.width=1080,H=c.height=1350;
 const img=new Image();img.src='img/'+artOf(highlight.role||'bar')+'.webp';await img.decode();
 const serif='"Hiragino Mincho ProN","Yu Mincho","Noto Serif JP","Noto Serif CJK JP",serif',sans='"Hiragino Sans","Noto Sans JP","Noto Sans CJK JP",sans-serif';
 g.fillStyle=ura?'#1a0810':'#0c1a22';g.fillRect(0,0,W,H);
 const k=W/img.width,ih=img.height*k;g.drawImage(img,0,-ih*.03,W,ih);
 const v=g.createLinearGradient(0,470,0,880),b=ura?'26,8,16':'12,26,34';v.addColorStop(0,'rgba('+b+',0)');v.addColorStop(1,'rgba('+b+',1)');g.fillStyle=v;g.fillRect(0,470,W,H-470);
 g.strokeStyle='#d2ae74';g.lineWidth=3;g.strokeRect(28,28,W-56,H-56);g.lineWidth=1;g.strokeRect(38,38,W-76,H-76);
 g.textAlign='center';
 const put=(t,y,size,color,font=serif,weight=500)=>{g.fillStyle=color;let s=size;do{g.font=weight+' '+s+'px '+font;s-=2}while(g.measureText(t).width>W-150);g.fillText(t,W/2,y)};
 put(ura?'午前零時のブラックジャック　裏の夜':'午前零時のブラックジャック',850,38,'#e8cf9a');
 put(slipInfo.ending,945,74,'#ffe3a0',serif,800);
 put(slipInfo.chips+' チップ',1050,66,'#ffdb8d','Georgia,serif',700);
 put(slipInfo.record+(slipInfo.sky?'　'+slipInfo.sky+'の夜':''),1112,32,'#f3e8d2',sans);
 put(highlight.text,1172,29,'#cfd6d2',sans);
 put('unnameable-lab.github.io/midnight-blackjack',1262,27,'#b89d6b',sans);
 return new Promise(r=>c.toBlob(r,'image/png'));
}
let slipInfo={};
$('keep').onclick=async()=>{
 $('keep').disabled=true;
 try{
  const d=new Date(),n=v=>String(v).padStart(2,'0'),file=new File([await drawReceipt()],'midnight-'+d.getFullYear()+n(d.getMonth()+1)+n(d.getDate())+'-'+n(d.getHours())+n(d.getMinutes())+'.png',{type:'image/png'});
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[file]}))await navigator.share({files:[file]});
  else{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
 }catch(e){if(e.name!=='AbortError')$('keep').textContent='保存できませんでした'}
 $('keep').disabled=false;
};
$('ura').onclick=()=>{$('ending').close();tableAudio.play('door');reset(true)};
$('help').onclick=()=>$('rules').showModal();$('close').onclick=()=>$('rules').close();reset();

$('inspect').onclick=()=>{$('original').src=$('photo').src;$('original').alt=$('photo').alt;$('gallery').showModal()};
$('dismiss').onclick=()=>$('gallery').close();

const cardLabel=c=>c.suit+' '+c.rank;
/* ---- いかさま。4種だけ。使うたびに育ち、育つほど見破られやすい ---- */
const cheatArt={peek:['trick-1','trick-7','ougi-peek','ougi-peek'],swap:['trick-6','trick-2','ougi-swap','ougi-swap'],force:['trick-3','trick-3','ougi-force','ougi-force'],ledger:['peek','trick-5','ougi-ledger','ougi-ledger']};
/* 4つめは禁じ手。専用の絵が来るまでは秘奥義の絵を、色を抜いて使う */
/* 秘奥義の絵で、目の高さ（上から何割か）。目元の帯に使う */
const eyeLine={peek:.303,swap:.305,force:.205,ledger:.278};
const cheatLine={
 peek:['見えた？　二人だけの秘密ね。','三枚あるわ。好きなのを選んで。','全部見えてる。欲しい数字を言って。','今夜の筋書き、私が書き直した。'],
 swap:['落としたのは、あなたじゃないわ。','あら、その札。最初から私のよ。','席を替わりましょう。手札ごと。','この店、今からあなたのものよ。'],
 force:['もう一枚いかが？　断れないけど。','もう二枚だけ。夜はこれからよ。','止まり方、忘れさせてあげる。','朝は来ない。私が止めたから。'],
 ledger:['負けた分は、別の帳簿に。','ゼロの位置、ひとつずらしておいたわ。','そんな負け、どこにも書いてないけど？','今夜のことは、誰も覚えていない。']
};
const caughtLine={
 owner:'この店の手口はね、全部、私が教えたの。',
 bar:'グラス越しに、全部見えてたわよ。',street:'手元、ネオンで丸見え。走っても無駄だよ。',crystal:'それ、昨日の夢で見たわ。',
 blade:'……その手、動かすな。',key:'手口が古いわ。鍵屋を騙すには十年早い。',lab:'ばれないと思った？　全部、記録済みよ。',
 nun:'見ていたのは、神様だけじゃないの。',cafe:'その袖、さっきから重そうだったもの。',scout:'現行犯。言い訳なら聞いてあげる。',pilot:'レーダーに映ってたよ。ずっと。'
};
const cheatMotif={peek:['✿','#91dffa'],swap:['❀','#ff93c5'],force:['♦','#6fe7d9'],ledger:['●','#f6c85d']};
const stageName=['壱 の 手','弐 の 手','秘 奥 義','禁 じ 手'];
function stagePips(level){return level>2?'◆◆◆◆':'●'.repeat(level+1)+'○'.repeat(2-level)}
function cueSkill(key,title,level){
 const dialog=$('peek'),[symbol,color]=cheatMotif[key],last=level>=2;dialog.classList.toggle('taboo',level===3);
 dialog.dataset.rank=last?'ultimate':'skill';
 dialog.style.setProperty('--aura',last?'#ffe191':color);
 $('tech-eyes').style.cssText=last?'--art:url("img/'+cheatArt[key][2]+'.webp");--eye:'+eyeLine[key]:'';
 $('tech-rank').textContent=stageName[level];
 $('tech-name').textContent=title;
 $('tech-particles').replaceChildren(...Array.from({length:[10,16,26,34][level]},(_,i)=>{
  const mote=document.createElement('i'),angle=i*2.39996;
  mote.textContent=symbol;
  mote.style.setProperty('--dx',Math.round(Math.cos(angle)*(65+i%4*30))+'px');
  mote.style.setProperty('--dy',Math.round(Math.sin(angle)*(85+i%5*33))+'px');
  mote.style.setProperty('--spin',(i%2?90:-120)+'deg');
  return mote;
 }));
 tableAudio.play(last?'ultimate':'trick',last?.35:0);if(level===3)tableAudio.play('door');
}
/* 選ばせる。選ぶまでテーブルには戻れない */
function choose(options,grid){
 $('return-table').hidden=true;$('pick').className=grid||'';
 $('pick').replaceChildren(...options.map(([label,note,act,off])=>{
  const b=document.createElement('button');b.disabled=!!off;b.className=/[♥♦]/.test(label)?'scarlet':'';
  b.textContent=label;if(note){const s=document.createElement('small');s.textContent=note;b.append(s)}
  b.onclick=()=>{tableAudio.play('flip');$('secret').textContent=act();$('pick').replaceChildren();$('return-table').hidden=false;$('return-table').focus()};
  return b;
 }));
}
function redraw(id,hand){
 $(id).replaceChildren();cards(id,hand,id==='dc'&&!peeked&&!rule().open);
 $('ps').textContent=points(player)+' 点';
 $('ds').textContent=peeked||rule().open?points(dealer)+' 点':sky==='dark'&&roleNow()!=='owner'?'？ ＋ ？':points([dealer[0]])+' ＋ ？';
}
function setNext(index){deck.push(...deck.splice(index,1));knownCard=deck.at(-1);return '次の札は '+cardLabel(knownCard)}
/* 山から A と10点の札を抜いて、21点の手をつくる */
function perfectHand(){return [c=>c.rank==='A',c=>points([c])===10].map(ok=>{const i=deck.findIndex(ok);return i<0?{rank:ok({rank:'A'})?'A':'K',suit:'♠'}:deck.splice(i,1)[0]})}
const cheatDo={
 peek(level){
  if(level===3){blank=peeked=true;player=perfectHand();redraw('dc',dealer);redraw('pc',player);return 'あなた 21点　相手は '+points(dealer)+'点のまま'}
  peeked=true;redraw('dc',dealer);
  const hole='伏せ札は '+cardLabel(dealer[1]);
  if(level===0){knownCard=deck.at(-1);return hole+'　次は '+cardLabel(knownCard)}
  const after=c=>{const p=points([...player,c]);return p>21?p+'点 飛ぶ':'引けば '+p+'点'};
  if(level===1)choose(deck.slice(-3).reverse().map(c=>[cardLabel(c),after(c),()=>setNext(deck.indexOf(c))]),'three');
  else choose(['A','2','3','4','5','6','7','8','9','10','J','Q','K'].map(rank=>{
   const c=deck.find(d=>d.rank===rank);const p=c?points([...player,c]):0;return [rank,!c?'なし':p>21?'×':p+'点',()=>setNext(deck.indexOf(c)),!c];
  }),'ranks');
  return hole+'。次の札は？';
 },
 swap(level){
  if(level===3){seat=peeked=true;dealer=player;player=perfectHand();redraw('pc',player);redraw('dc',dealer);return 'あなた 21点　相手 '+points(dealer)+'点'}
  if(level===2){
   peeked=true;redraw('dc',dealer);
   choose([['丸ごと交換する','あなたが '+points(dealer)+'点になる',()=>{[player,dealer]=[dealer,player];redraw('pc',player);redraw('dc',dealer);return 'あなた '+points(player)+'点　相手 '+points(dealer)+'点'}],
           ['このままでいい','あなたは '+points(player)+'点',()=>'見ただけ。相手は '+points(dealer)+'点']]);
   return '相手 '+points(dealer)+'点　あなた '+points(player)+'点';
  }
  if(level===0){
   choose(player.flatMap((c,i)=>deck.slice(-2).reverse().map(n=>{
    const p=points(player.map((d,j)=>j===i?n:d));
    return [cardLabel(c)+' → '+cardLabel(n),p>21?p+'点 飛ぶ':p+'点になる',()=>{player[i]=deck.splice(deck.indexOf(n),1)[0];redraw('pc',player);return cardLabel(c)+' が '+cardLabel(n)+' に。'+points(player)+'点'},p>21];
   })),'pairs');
   return 'どれを、どれに替える？';
  }
  choose(player.map((c,i)=>{
   const p=points(player.map((d,j)=>j===i?dealer[0]:d));
   return [cardLabel(c),p>21?p+'点 飛ぶ':'渡すと '+p+'点',()=>{[player[i],dealer[0]]=[dealer[0],player[i]];redraw('pc',player);redraw('dc',dealer);return 'すり替え完了。'+points(player)+'点'},p>21];
  }),'three');
  return '相手の '+cardLabel(dealer[0])+' と、どれを替える？';
 },
 force(level){force=[1,2,99,99][level];endless=level===3;return ['相手は、あと1枚引かされる','相手は、あと2枚引かされる','相手は、21を超えるまで止まれない','この局も、次の局も、相手は止まれない'][level]},
 ledger(level){
  const worst=Math.min(0,...ledger);
  if(level===3&&roleNow()==='owner'){given=true;return 'この一本は、最初から勝ちだった'}
  if(level===3&&worst<0){
   const n=ledger.filter(v=>v<0).length,sum=ledger.reduce((a,v)=>a+Math.min(0,v),0);
   ledger=ledger.map(Math.abs);bank-=2*sum;$('bank').textContent='持ち点 '+bank+' 枚';
   return n+'つの負けを、全部勝ちに。＋'+(-2*sum)+' 枚';
  }
  if(level===2&&worst<0){
   const i=ledger.indexOf(worst);ledger[i]=-worst;bank-=2*worst;
   $('bank').textContent='持ち点 '+bank+' 枚';
   return '第'+(i+1)+'局の −'+(-worst)+' を ＋'+(-worst)+' に';
  }
  cover=true;padded=level>0;
  return level>=2?'負けがまだない。代わりに、この局を水増し':level?'勝てば2倍、負けても −2 枚':'この局は、負けても −2 枚';
 }
};
async function useCheat(key){
 const level=cheatLevel[key],{name}=cheats[key][level],risk=riskNow(level,key),dialog=$('peek');
 remaining--;tricked=cheatUsed=true;activeTrick=key;updateTrickCount();$('cheat').disabled=true;
 $('tricks').close();$('pick').replaceChildren();$('grown').textContent='';$('return-table').hidden=true;
 $('trick-art').src='img/'+cheatArt[key][level]+'.webp';$('trick-art').alt=name+'のカットイン';dialog.dataset.key=key;
 const caught=Math.random()<risk;
 if(risk>0){
  // 育った手ほど、ばれるかどうかの間がある
  dialog.dataset.rank='wait';$('peek-title').textContent=name;$('trick-line').textContent=shortName(order[round][1])+'の目が、手元に向いた。';$('secret').textContent='……';
  dialog.showModal();tableAudio.play('heart');
  await new Promise(r=>setTimeout(r,1500));
  dialog.close();
 }
 dialog.classList.remove('taboo');
 if(caught){
  caughtNow=true;dialog.dataset.rank='caught';$('trick-art').src='img/'+artOf(roleNow())+'.webp';
  $('tech-rank').textContent=name;$('tech-name').textContent='見破られた';$('tech-particles').replaceChildren();
  $('peek-title').textContent='見破られた';$('trick-line').textContent='「'+caughtLine[roleNow()]+'」';
  $('secret').textContent=roleNow()==='owner'?'この一本は、オーナーのもの':'賭けの2倍、−'+Math.abs(penalty(ruleRole(),doubled))+' 枚';tableAudio.play('caught');
 }else{
  cueSkill(key,name,level);
  $('peek-title').textContent=name;$('trick-line').textContent='「'+cheatLine[key][level]+'」';
  $('return-table').hidden=false;
  $('secret').textContent=cheatDo[key](level);
  if(level<3)cheatLevel[key]++;
  if(level<2){new Image().src='img/'+cheatArt[key][level+1]+'.webp';$('grown').textContent='次からは「'+cheats[key][level+1].name+'」に育つ'}
  else $('grown').textContent=level===2?'これ以上は、育てないほうがいい':'もう、元の店には戻れない';
 }
 if(caught)$('return-table').hidden=false;
 dialog.showModal();
}
$('cheat').onclick=()=>{
 if(busy||finished||!remaining||cheatUsed)return;
 $('choices').replaceChildren(...Object.keys(cheats).map(key=>{
  const level=cheatLevel[key],{name,text}=cheats[key][level],risk=Math.round(100*riskNow(level,key)),b=document.createElement('button');
  b.className='lv'+level+(risk>=100?' sure':'');
  b.innerHTML='<img alt="" src="img/'+cheatArt[key][level]+'.webp"><span><i>'+stagePips(level)+'</i><b>'+name+'</b><small>'+text+'</small><em>'+(risk?'見破られる '+risk+'％':'ばれない')+'</em></span>';
  b.onclick=()=>useCheat(key);return b;
 }));
 $('tricks').showModal();
};
$('skip-trick').onclick=()=>$('tricks').close();
$('return-table').onclick=()=>$('peek').close();
$('peek').oncancel=e=>{if($('return-table').hidden)e.preventDefault()};
$('peek').addEventListener('close',()=>{
 if($('peek').open||$('peek').dataset.rank==='wait'||finished)return;
 if(caughtNow&&roleNow()==='owner'){finish('lose','見破られた');return}
 if(given){finish('win','最初から勝ちだった');return}
 if(caughtNow){settle(penalty(ruleRole(),doubled),'見破られた');return}
 lie={};
 if(points(player)>21){finish('lose','バースト');return}
 if(points(player)===21){stand();return}
 status=tell();$('message').textContent=status;showForecast();showDouble();
 $('stand').focus();
});
