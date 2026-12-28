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
 scout:  {text:'いかさまは2回ぶん減る。使わず勝てば ＋15',trickCost:2,cleanPlus:5},
 pilot:  {text:'5枚引いて21以内なら、着陸成功で勝ち',five:true},
 owner:  {text:'手札は二枚とも表。引き分けはオーナーの勝ち',open:true,tieLoses:true,flat:true}
};
const nightlyDoubles=3;
const stakeOf=(role,doubled,fixed)=>(fixed||quirks[role].base||10)*(doubled?2:1);
/* outcome は 'win' 'push' 'lose'。引き分けを負けに読み替えるのは呼ぶ側 */
function payout({role,outcome,natural=false,doubled=false,tricked=false,bonus=false,cover=false,fixed=0}){
 const q=quirks[role],times=doubled?2:1,stake=stakeOf(role,doubled,fixed);
 if(outcome==='push')return 0;
 if(outcome==='lose')return cover?-2:q.onLoss?-q.onLoss*times:-stake;
 let gain=natural&&!q.flat?Math.round(stake*1.5):stake;
 if(q.plus)gain+=q.plus*times;
 if(q.cleanPlus&&!tricked)gain+=q.cleanPlus*times;
 if(bonus)gain+=10;
 return gain;
}
const artOf=role=>role==='owner'?'trick-4':role;
if(typeof module!=='undefined')module.exports={quirks,payout,stakeOf,nightlyDoubles};
