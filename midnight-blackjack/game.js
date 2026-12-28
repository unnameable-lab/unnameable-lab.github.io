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
const nightlyLimit=4;
let remaining=nightlyLimit,peeked=false,activeTrick='';
const roundEffects=new Set();
function updateTrickCount(){
 const label='いかさま 残り'+remaining+'回';
 $('cheat').textContent='いかさま ×'+remaining;$('cheat').setAttribute('aria-label',label);
 $('allowance').textContent='残り'+remaining+'回。'+(order&&rule().trickCost?'冴の前では2回ぶん減ります。':'使う技をタップ。');
}
let knownCard=null, highlight=null, daringFrom=0;
let streak=0, greeting='';
let doubles=nightlyDoubles,doubled=false,confessed=false,confessing=false,tricked=false,fixedStake=0,lie={},newBadge=false;
const roleNow=()=>order[round][0];
const rule=()=>quirks[roleNow()];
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
function reset(){streak=0;doubles=nightlyDoubles;fixedStake=0;highlight=null;remaining=nightlyLimit;ledger=[];order=[cast[0],...shuffled(cast.slice(1))];round=0;bank=100;start()}
function start(){
 knownCard=null;daringFrom=0;activeTrick='';peeked=false;daringHit=false;roundEffects.clear();
 doubled=confessed=confessing=tricked=false;lie={};
 $('dc').replaceChildren();$('pc').replaceChildren();
 deck=newDeck();player=[deck.pop()];dealer=[deck.pop()];player.push(deck.pop());dealer.push(deck.pop());finished=false;
 mood.open(streak);if(roleNow()==='owner')tableAudio.music(4);
 greeting=(streak>=4&&rattled[order[round][0]])||order[round][2];
 line=greeting;status=tell();
 const p=points(player)===21,d=points(dealer)===21;
 if(p||d)finish(p&&d?'push':p?'win':'lose',p&&d?'両者ブラックジャック':p?'ブラックジャック！':'相手がブラックジャック',p);else render();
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
function closingLine(change){
 const row=replies[order[round][0]];
 if(activeTrick==='leave')return row[4];
 if(change===0)return 'おあいこね。あなたと私、気が合うのかも。';
 if(peeked)return row[change>0?0:1];
 if(daringHit)return row[change>0?2:3];
 return order[round][change>0?3:4];
}
function finish(outcome,reason,natural=false){
 if(outcome==='push'&&rule().tieLoses){outcome='lose';reason='引き分けは'+shortName(order[round][1])+'の勝ち'}
 const bonus=roundEffects.has('bonus'),cover=roundEffects.has('cover');
 if(doubled)reason='倍賭け・'+reason;
 if(bonus&&outcome==='win')reason+='・裏配当';
 if(cover&&outcome==='lose')reason+='・損失補填';
 settle(payout({role:roleNow(),outcome,natural,doubled,tricked,bonus,cover,fixed:fixedStake}),reason);
}
function settle(change,reason){
 newBadge=change>0&&badges.add(roleNow());
 if(change>0)streak++;else if(change<0)streak=0;
 finished=true;bank+=change;ledger.push(change);line=closingLine(change);
 status=reason+'　'+(change>0?'＋'+change:change<0?'−'+Math.abs(change):'±0')+' チップ';
 if(round===order.length-1&&!ownerWaits())status+=' ｜ 最終 '+bank+' 枚';
 const priority=daringHit&&change>0?4:peeked?3:activeTrick?2:1;
 if(!highlight||priority>=highlight.priority){
  const action=daringHit&&change>0?daringFrom+'点から引いて '+points(player)+'点で勝利':peeked?'伏せ札をのぞいて '+reason:reason;
  highlight={priority,text:(roleNow()==='owner'?'最後の一局':'第'+(round+1)+'局')+'　'+order[round][1]+'戦。'+action+'。'};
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
const canDouble=()=>!finished&&!busy&&!doubled&&!confessed&&doubles>0&&player.length===2&&!rule().open;
function doubleDown(){
 if(!canDouble())return;
 doubled=true;doubles--;mood.raise();tableAudio.play('raise');showStake();showDouble();
}
function showStake(){
 const n=stakeOf(roleNow(),doubled,fixedStake),s=document.createElement('small');
 s.className='stake';s.textContent='賭け '+n;
 $('round').textContent=roleNow()==='owner'?'最後の一局':'第 '+(round+1)+' 局 / 10';
 $('round').append(s);
}
function showDouble(){
 $('double').hidden=finished||rule().open||doubled||player.length!==2||confessed||!doubles;
 $('double').textContent='倍賭け';$('double').dataset.left='あと'+doubles;
}
/* 名札が十人ぶんそろっていれば、10局目のあとに扉が開く */
const ownerWaits=()=>round===9&&order.length===10&&badges.complete()&&bank>=20;
function invite(){
 $('invite-stake').textContent='賭けは持ち点の半分、'+Math.floor(bank/2)+'枚。';
 tableAudio.play('door');$('invite').showModal();
}
$('accept').onclick=()=>{$('invite').close();order.push(owner);fixedStake=Math.floor(bank/2);round++;start()};
$('decline').onclick=()=>{$('invite').close();goHome()};
$('invite').oncancel=e=>e.preventDefault();
$('double').onclick=doubleDown;
function stand(){
 if(finished)return;while(points(dealer)<(rule().stop||17))dealer.push(deck.pop());
 const d=points(dealer),p=points(player);
 if(d>21)finish('win','相手がバースト');else if(p===d)finish('push','引き分け');else finish(p>d?'win':'lose',p>d?'あなたの勝ち':'ディーラーの勝ち');
}
const courtArt={J:['scout','pilot','blade','lab'],Q:['bar','key','crystal','nun'],K:['street','blade','cafe','pilot']};
function cards(target,hand,hidden){
 const pile=$(target);
 let revealTime=0;
 hand.forEach((c,i)=>{
  const down=hidden&&i===1;
  const previous=pile.children[i];
  if(previous && (down || previous.dataset.hidden!=='yes'))return;
  const el=document.createElement('span');
  el.className='card';
  el.setAttribute('role','img');
  if(hidden&&i===1){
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
 const [role,name]=order[round];$('photo').src='img/'+artOf(role)+'.webp';$('photo').alt=name;$('inspect').style.setProperty('--scene','url("img/'+artOf(role)+'.webp")');$('quirk').textContent=rule().text;$('name').textContent=name;$('tag').textContent='TONIGHT’S DEALER';
 const opening=$('pc').children.length===0;
 if(opening){$('ps').textContent='…';$('ds').textContent='…';$('quote').textContent='「'+greeting+'」'}
 showStake();showDouble();$('double').disabled=true;
 $('bank').textContent='持ち点 '+(finished?bank-ledger.at(-1):bank)+' 枚';
 $('message').textContent=finished?'勝負判定中…':status;
 $('cheat').hidden=finished||!!rule().open;updateTrickCount();$('cheat').disabled=true;
 const revealTime=Math.max(cards('dc',dealer,!finished&&!peeked&&!rule().open),cards('pc',player,false));
 const natural=finished&&((player.length===2&&points(player)===21)||(dealer.length===2&&points(dealer)===21));
 const last=finished&&round===order.length-1;
 $('hit').hidden=$('stand').hidden=finished;$('next').hidden=!finished;$('next').textContent=last?(ownerWaits()?'店の奥の扉が、開いている':'今夜の伝票を見る'):'次のディーラーへ';
 busy=true;
 for(const id of ['hit','stand','next'])$(id).disabled=true;
 const pause=matchMedia('(prefers-reduced-motion: reduce)').matches?0:revealTime;
 setTimeout(async()=>{
  $('ps').textContent=points(player)+' 点';
  $('ds').textContent=(finished||peeked||rule().open)?points(dealer)+' 点':points([dealer[0]])+' ＋ ？';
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
   const change=ledger[ledger.length-1];
   mood.settle(change,streak,bank,{name:order[round][1],line,big:natural||daringHit||doubled||streak>=3||roundEffects.has('bonus')||role==='owner',badge:newBadge?badges.count():0});
   if(change>0&&lostFaces.has(role))$('photo').src='img/'+role+'-lost.webp';
   tableAudio.play(change>0?'win':change<0?'loss':'push',0,change);
   await new Promise(resolve=>setTimeout(resolve,220));
   $('quote').textContent='「'+line+'」';

  }
  busy=false;$('cheat').disabled=remaining===0||finished;for(const id of ['hit','stand','next','double'])$(id).disabled=false;
 },pause);
}
function closeNight(){
 const beaten=order.filter((_,i)=>ledger[i]>0),lost=order.filter((_,i)=>ledger[i]<0);
 const stay=beaten.find(d=>d[0]==='owner')||beaten[Math.floor(Math.random()*beaten.length)]||order[0];
 return finale({bank,beaten,stay,last:lost.at(-1)||order[0]});
}
function goHome(){$('next').disabled=true;closeNight().then(()=>{showReceipt();$('next').disabled=false})}
function showReceipt(){
   const shown=badges.has('owner')||order.length>10?[...cast,owner]:cast;
   $('roster').replaceChildren(...shown.map(([role,name])=>{
    const tag=document.createElement('figure'),img=new Image(),cap=document.createElement('figcaption'),got=badges.has(role);
    img.src='img/'+artOf(role)+'.webp';img.alt=name+(got?'（勝ったことがある）':'（まだ勝っていない）');
    cap.textContent=got?shortName(name):'──';tag.className=got?'got':'';tag.append(img,cap);return tag;
   }));
   $('badge-count').textContent=badges.complete()?(badges.has('owner')?'名札は、オーナーのぶんまでそろった。':'名札 10／10。店の奥の扉が開いている。'):'名札 '+badges.count()+'／10　勝った相手の名札が残ります';
   $('total').textContent=bank+' チップ';
   $('record').textContent=ledger.filter(n=>n>0).length+'勝　'+ledger.filter(n=>n<0).length+'敗　'+ledger.filter(n=>n===0).length+'分';
   $('memory').textContent=highlight.text;
   const now=endingOf(bank);
   $('album').replaceChildren(...endings.map(e=>{const s=document.createElement('span'),seen=album.has(e.id);s.textContent=seen?e.name:'？？？';s.className=(seen?'seen':'')+(e===now?' now':'');return s}));
   $('ending').showModal();
  }
$('hit').onclick=()=>{if(!busy&&!finished){tableAudio.play('hit');hit()}};$('stand').onclick=()=>{if(!busy&&!finished){tableAudio.play('stand');stand()}};
$('next').onclick=()=>{if(busy||!finished)return;if(ownerWaits()){invite();return}if(round===order.length-1){goHome();return}round++;start()};
$('next').textContent='次のディーラーへ';
$('ending').oncancel=e=>e.preventDefault();
$('again').onclick=()=>{$('ending').close();reset()};
$('help').onclick=()=>$('rules').showModal();$('close').onclick=()=>$('rules').close();reset();

$('inspect').onclick=()=>{$('original').src=$('photo').src;$('original').alt=$('photo').alt;$('gallery').showModal()};
$('dismiss').onclick=()=>$('gallery').close();

const tricks=[
 ['peek','伏せ札のぞき','相手の伏せ札を開く','見えた？　二人だけの秘密ね。'],
 ['next','花占い','次に配る札を見る','当たるまで花びらを数えたの。'],
 ['swap','花吹雪','山札の上2枚を入れ替える','一瞬、花のほうを見てて。'],
 ['bottom','裏メニュー','山札の底の札を一番上へ','こちら、表には載せていません。'],
 ['cover','女王の保険','この局の負けを2枚に抑える','負け顔って、高く売れるのよ。'],
 ['bonus','裏配当','この局で勝てばさらに10枚','今夜の伝票、ゼロを足しておいたわ。'],
 ['leave','勝ち逃げ','3枚を払ってこの局を降りる','急用って便利な言葉よね。'],
 ['odds','バースト鑑定','次の1枚で飛ぶ確率を見る','勘ですって？　ちゃんと数えたわ。']
];
const cardLabel=c=>c.suit+' '+c.rank;
function applyTrick(key){
 switch(key){
  case 'peek':
   peeked=true;$('ds').textContent=points(dealer)+' 点';cards('dc',dealer,false);
   return '伏せ札は '+cardLabel(dealer[1]);
  case 'next':return '次の札は '+cardLabel(deck.at(-1));
  case 'swap':{
   const top=deck.length-1;
   [deck[top],deck[top-1]]=[deck[top-1],deck[top]];
   return 'すり替え完了。次は '+cardLabel(deck[top]);
  }
  case 'bottom':deck.push(deck.shift());return '底から仕込んだ札は '+cardLabel(deck.at(-1));
  case 'cover':return 'この局は負けても −2 枚';
  case 'bonus':return 'この局で勝てば ＋20 枚';
  case 'leave':return 'この局を −3 枚で終了';
  case 'odds':{
   const bust=deck.filter(c=>points([...player,c])>21).length;
   return 'バースト率 '+Math.round(100*bust/deck.length)+'％（'+bust+'／'+deck.length+'枚）';
  }
 }
}
const trickMotifs={
 peek:['♠','#91dffa'],next:['✿','#ffc78e'],swap:['❀','#ff93c5'],bottom:['♦','#6fe7d9'],
 cover:['♛','#c7b6ff'],bonus:['●','#f6c85d'],leave:['✦','#9de9ff'],odds:['◇','#92eeb3']
};
function cueSkill(key,title,ultimate){
 const dialog=$('peek'),[symbol,color]=trickMotifs[key];
 dialog.dataset.rank=ultimate?'ultimate':'skill';
 dialog.style.setProperty('--aura',ultimate?'#ffe191':color);
 $('tech-rank').textContent=ultimate?'秘 奥 義':'技 発 動';
 $('tech-name').textContent=title;
 const count=ultimate?22:12;
 $('tech-particles').replaceChildren(...Array.from({length:count},(_,i)=>{
  const mote=document.createElement('i'),angle=i*2.39996;
  mote.textContent=symbol;
  mote.style.setProperty('--dx',Math.round(Math.cos(angle)*(65+i%4*30))+'px');
  mote.style.setProperty('--dy',Math.round(Math.sin(angle)*(85+i%5*33))+'px');
  mote.style.setProperty('--spin',(i%2?90:-120)+'deg');
  return mote;
 }));
 tableAudio.play(ultimate?'ultimate':'trick');
}
tricks.forEach(([key,title,description,quote],i)=>{
 const art='img/'+(i?'trick-'+i:'peek')+'.webp';
 const button=document.createElement('button');
 button.innerHTML='<img alt="" src="'+art+'"><span><b>'+title+'</b><small>'+description+'</small></span>';
 button.onclick=()=>{
  if(busy||finished||!remaining||roundEffects.has(key))return;
  remaining=Math.max(0,remaining-(rule().trickCost||1));tricked=true;activeTrick=key;cueSkill(key,title,remaining===0);
  if(['peek','cover','bonus'].includes(key))roundEffects.add(key);
  $('cheat').disabled=!remaining;updateTrickCount();
  $('peek-title').textContent=title;$('trick-art').src=art;$('trick-art').alt=title+'のカットイン';
  $('trick-line').textContent='「'+quote+'」';$('secret').textContent=applyTrick(key);
  if(['next','swap','bottom'].includes(key)){
   knownCard=deck.at(-1);showForecast();lie={};
  }
  status=tell();$('message').textContent=status;
  $('tricks').close();$('peek').showModal();
 };
 $('choices').append(button);
});
$('cheat').onclick=()=>{if(busy||finished||!remaining)return;
 tricks.forEach(([key],i)=>{$('choices').children[i].disabled=roundEffects.has(key)});
 $('tricks').showModal()};
$('skip-trick').onclick=()=>$('tricks').close();
$('return-table').onclick=()=>$('peek').close();
$('peek').addEventListener('close',()=>{
 if(activeTrick==='leave'&&!finished){settle(-3,'勝ち逃げ');return}
 $('stand').focus();
});
