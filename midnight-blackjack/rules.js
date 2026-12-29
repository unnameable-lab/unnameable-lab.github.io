'use strict';
/* 相手ごとの癖と、チップの増減。画面には触らない（自動対戦からも同じものを読む）。 */
const quirks={
 bar:    {text:'一杯目はおごり。負けても −5',onLoss:5},
 street: {text:'終電が近い。16点で止まる',stop:16},
 crystal:{text:'次の札の色が、いつも見える',color:true},
 blade:  {text:'引き分けは椿の勝ち。勝てば ＋15',tieLoses:true,plus:5},
 key:    {text:'伏せ札が10点の札か、教えてくれる',lock:true},
 lab:    {text:'バースト率を教える。5回に1回は嘘',odds:true},
 nun:    {text:'一度だけ、バーストを取り消せる',mercy:true},
 cafe:   {text:'濃いめの卓。1局15枚の勝負',base:15},
 scout:  {text:'いかさまを見破りやすい。使わず勝てば ＋15',watch:.25,cleanPlus:5},
 pilot:  {text:'5枚引いて21以内なら、着陸成功で勝ち',five:true},
 plain:  {text:''},   // 裏の夜は、癖をなくして手口だけにする
 owner:  {text:'次の札が見えていて、悪い札は二枚まで底へ戻す。引き分けも負け',open:true,read:2,allSeeing:true,tieLoses:true,flat:true}
};
/* いかさま。使うたびに一段育つ（一晩かぎり）。1局に1回、一晩に4回。育つほど見破られやすい */
const cheats={
 peek:[
  {name:'のぞき見',text:'伏せ札と、次の1枚を見る'},
  {name:'三枚読み',text:'伏せ札を見て、次の札を3枚から選ぶ'},
  {name:'千里眼',text:'伏せ札を見て、次の札を好きな数字にする'},
  {name:'夜の書き下ろし',text:'あなたは21点。相手がめくる札は、もう無い'}],
 swap:[
  {name:'捨て札',text:'自分の1枚を捨て、次の2枚から好きなほうを取る'},
  {name:'すり替え',text:'自分の1枚と、相手の表の札を入れ替える'},
  {name:'総取り替え',text:'相手の手を全部見て、手札を丸ごと交換できる'},
  {name:'店主交代',text:'あなたは21点、相手はあなたの手札。引き分けもあなたの勝ち'}],
 force:[
  {name:'もう一枚どうぞ',text:'相手は止まったあと、もう1枚引かされる'},
  {name:'遠慮なさらず',text:'相手は止まったあと、さらに2枚引かされる'},
  {name:'止まらない手',text:'相手は21を超えるまで、引くのをやめられない'},
  {name:'終わらない夜',text:'相手は21を超えるまで止まれない。次の局も'}],
 ledger:[
  {name:'二重帳簿',text:'この局は、負けても −2'},
  {name:'水増し',text:'この局は、勝てば2倍。負けても −2'},
  {name:'書き換え',text:'今夜いちばん大きい負けを、勝ちだったことにする'},
  {name:'なかった夜',text:'今夜の負けを、全部勝ちに。オーナー相手なら、この一本を勝ちに'}]
};
const nightlyCheats=4,cheatRisk={peek:[0,.05,.15,.5],swap:[0,.05,.15,.5],force:[0,.15,.33,.5],ledger:[0,.15,.33,.5]};
/* オーナーには秘奥義まで全部見える。その上の「禁じ手」だけが、五分で通る */
const riskOf=(role,stage,key)=>quirks[role].allSeeing&&stage<3?1:Math.min(.9,cheatRisk[key][stage]+(quirks[role].watch||0));
/* 見破られたら、その局は賭けの2倍を取られて終わり */
const penalty=(role,doubled)=>-2*stakeOf(role,doubled,0);
const nightlyDoubles=3;
/* 今夜の空。夜ごとに1つ。オーナー戦と裏の夜には効かない */
const skies={
 moon:{name:'満月',text:'ブラックジャックは3倍'},
 rain:{name:'雨',text:'引き分けは、あなたの勝ち'},
 dark:{name:'停電',text:'相手の札が見えない。勝てば1.3倍'},
 fog: {name:'霧',text:'いかさまは見破られない。3回まで'}
};
const stakeOf=(role,doubled,fixed)=>(fixed||quirks[role].base||10)*(doubled?2:1);
/* outcome は 'win' 'push' 'lose'。引き分けを負けに読み替えるのは呼ぶ側 */
function payout({role,outcome,natural=false,doubled=false,tricked=false,padded=false,cover=false,fixed=0,sky=''}){
 const q=quirks[role],times=doubled?2:1,stake=stakeOf(role,doubled,fixed);
 if(outcome==='push')return 0;
 if(outcome==='lose')return cover?-2:q.onLoss?-q.onLoss*times:-stake;
 let gain=natural&&!q.flat?Math.round(stake*1.5):stake;
 if(q.plus)gain+=q.plus*times;
 if(q.cleanPlus&&!tricked)gain+=q.cleanPlus*times;
 if(sky==='moon'&&natural)gain=stake*3;
 if(sky==='dark')gain=Math.round(gain*1.3);
 if(padded)gain*=2;
 return gain;
}
const artOf=role=>role==='owner'?'trick-4':role;
if(typeof module!=='undefined')module.exports={skies,quirks,payout,stakeOf,nightlyDoubles,cheats,nightlyCheats,riskOf,penalty};
