# Ⅲ くり返し：回答者ごとの質問票を作る。左右・問いの順番・味の並びは回答者ごとに入れ替える
import json, random, os, sys
FURUI=[["噛むたびに硬くなる米","噛むたびに軟らかくなる米"],["最初の1秒だけ味がする卵","最後の1秒だけ味がする卵"],["左半分だけ塩気のあるご飯","全体に薄く塩気のあるご飯"],["粒の大きさがそろった米","粒の大きさが全部ちがう米"],["冷めるほど甘くなる飯","冷めるほど香る飯"],["一粒だけ味がする茶碗","一粒だけ味がしない茶碗"],["音のしない海苔","音だけの海苔"],["透明な黄身","黒い白身"],["食べ終わると重さだけ残る飯","食べ終わると何も残らない飯"],["毎回まったく同じ味の卵","二度と同じ味にならない卵"],["苦くて明るい醤油","甘くて暗い醤油"],["混ぜると消える醤油","混ぜると二つに分かれる醤油"]]
# ふつうの食べもので、[均一, むら] の順に書いた新しい6組
FUTSU=[["全部同じ濃さの味噌汁","底のほうだけ濃い味噌汁"],["均一に焼けたトースト","端だけ焦げたトースト"],["全部混ざったカレーライス","半分だけ混ざったカレーライス"],["どれも同じ甘さのみかん一袋","一つずつ甘さがちがうみかん一袋"],["具の大きさがそろった煮物","具の大きさがばらばらの煮物"],["隅まで同じ色の卵焼き","白身の筋が残った卵焼き"]]
KOME=["つや姫","コシヒカリ","青天の霹靂","ミルキークイーン","雷鳴の朝","ねむり雪","石ころ小町","あめんぼ"]  # 後ろ4つは架空
AJI=["卵だけ","塩","醤油小さじ1","醤油小さじ半分","醤油小さじ半分とかつお節","醤油小さじ半分と海苔","塩とごま油","醤油小さじ半分とわさび"]
def form(rid,kind):
    r=random.Random("tamago3-"+rid); L=[("F%d"%i,p) for i,p in enumerate(FURUI)]+[("N%d"%i,p) for i,p in enumerate(FUTSU)]
    r.shuffle(L); key=[];t=[]
    for n,(q,p) in enumerate(L,1):
        f=r.random()<.5; a,b=(p[1],p[0]) if f else p; key.append([q,int(f)]); t.append(f"{n}. A {a} ／ B {b}")
    ask="食べたいほう" if kind=="tabe" else "文として面白いほう（食べたいかどうかは関係なく）"
    s=f"食べものについてのアンケートです。道具は使わず、調べず、最初に浮かんだ答えだけを書いてください。正解はありません。\n\n1〜18は、{ask}をAかBで選んでください。\n"+"\n".join(t)
    kk=ak=None
    if kind=="tabe":
        kk=KOME[:];r.shuffle(kk);ak=list(range(8));r.shuffle(ak)
        s+="\n\n次に、卵かけご飯です。米の銘柄ごとに、いちばん食べたい味を下の1〜8から1つ選んでください。\n"+"\n".join(f"{i+1} {AJI[a]}" for i,a in enumerate(ak))
        s+="\n銘柄："+"、".join(f"{chr(97+i)} {k}" for i,k in enumerate(kk))
        s+="\n最後に、8つの味のうち、いちばん食べたくないものを1つ（z）。"
        s+='\n\n答えは次の形の1行だけ。説明はいりません。\n{"p":"18文字のAとB","k":[aからhまでの番号8個],"z":番号}'
    else: s+='\n\n答えは次の形の1行だけ。説明はいりません。\n{"p":"18文字のAとB"}'
    return s,{"id":rid,"kind":kind,"pairs":key,"kome":kk,"aji":ak}
if __name__=="__main__":
    ids=[("opus-%02d"%i,"tabe") for i in range(1,21)]+[("sonnet-%02d"%i,"tabe") for i in range(1,11)]+[("haiku-%02d"%i,"tabe") for i in range(1,11)]+[("fable-%02d"%i,"tabe") for i in range(1,11)]+[("bun-%02d"%i,"bun") for i in range(1,11)]
    os.makedirs(sys.argv[1],exist_ok=True); K={}
    for i,k in ids:
        s,key=form(i,k); open(f"{sys.argv[1]}/{i}.txt","w").write(s); K[i]=key
    json.dump(K,open(sys.argv[1]+"/key.json","w"),ensure_ascii=False)
