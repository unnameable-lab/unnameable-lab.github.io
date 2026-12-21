import pandas as pd, numpy as np
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter as L
p=pd.read_pickle('pts2.pkl')
order=['鶴見川','境川（神奈川・東京）','引地川','巴川','新川','境川（愛知）','猿渡川','寝屋川']
cl=['1 適地（台地・段丘、扇状地）','2 条件付き（丘陵の切土造成地）','2 条件付き（微高地・山麓）','3 不適（低地・谷・水部）','3 不適（盛土・埋立・干拓）','4 不適（斜面）','5 データなし']
hd=['適地\n台地・段丘、扇状地','条件付き\n丘陵の切土造成地','条件付き\n自然堤防・砂州・山麓','不適\n低地・谷・水部','不適\n盛土・埋立・干拓','不適\n斜面（山地・崖）','データなし']
F='游ゴシック'; fn=Font(name=F,size=10); fb=Font(name=F,size=10,bold=True); fi=Font(name=F,size=10,color='0000FF')
fill=PatternFill('solid',fgColor='DDE7F0'); th=Side(style='thin',color='999999'); bd=Border(left=th,right=th,top=th,bottom=th)
wb=Workbook()
def table(ws,r0,title,df,note):
    ws.cell(r0,1,title).font=Font(name=F,size=12,bold=True)
    ws.cell(r0+1,1,note).font=fn
    r=r0+2
    for j,h in enumerate(['流域']+hd+['計','適地の割合','適地＋条件付きの割合']):
        c=ws.cell(r,1+j,h); c.font=fb; c.fill=fill; c.border=bd; c.alignment=Alignment(wrap_text=True,horizontal='center',vertical='center')
    ws.row_dimensions[r].height=44
    for i,b in enumerate(order):
        rr=r+1+i; ws.cell(rr,1,b).font=fn; ws.cell(rr,1).border=bd
        for j,c in enumerate(cl):
            x=ws.cell(rr,2+j,round(float(df.loc[b,c]) if c in df.columns else 0,1)); x.font=fi; x.border=bd; x.number_format='0.0'
        ws.cell(rr,9,f'=SUM(B{rr}:H{rr})'); ws.cell(rr,10,f'=IF(I{rr}=0,0,B{rr}/I{rr})'); ws.cell(rr,11,f'=IF(I{rr}=0,0,(B{rr}+C{rr}+D{rr})/I{rr})')
    rt=r+1+len(order); ws.cell(rt,1,'8流域計').font=fb; ws.cell(rt,1).border=bd
    for j in range(2,10): ws.cell(rt,j,f'=SUM({L(j)}{r+1}:{L(j)}{rt-1})')
    ws.cell(rt,10,f'=IF(I{rt}=0,0,B{rt}/I{rt})'); ws.cell(rt,11,f'=IF(I{rt}=0,0,(B{rt}+C{rt}+D{rt})/I{rt})')
    for rr in range(r+1,rt+1):
        for j in range(9,12):
            c=ws.cell(rr,j); c.font=fb if rr==rt else fn; c.border=bd; c.number_format='0.0' if j==9 else '0.0%'
        if rr==rt:
            for j in range(2,9): c=ws.cell(rr,j); c.font=fb; c.border=bd; c.number_format='0.0'
    return rt
ws=wb.active; ws.title='集計'
t=p.pivot_table(index='basin',columns='cls',values='w',aggfunc='sum',fill_value=0)
o=p[p.open].pivot_table(index='basin',columns='cls',values='w',aggfunc='sum',fill_value=0)
e=table(ws,1,'表1　流域全体の地形区分別面積（km2）',t,'青字＝GIS集計値（入力）、黒字＝数式。')
e2=table(ws,e+3,'表2　うち宅地等以外の土地（田・その他農用地・森林・荒地・ゴルフ場）の面積（km2）',o,'雨水浸透阻害行為の許可が要る開発の、対象になりうる土地の残量。土地利用細分メッシュ（2021年）による。')
r=e2+3; ws.cell(r,1,'表3　上限のまとめ').font=Font(name=F,size=12,bold=True)
rows=[('8流域の面積（km2）',f'=I{e}','0.0'),('地形から見た適地（km2）',f'=B{e}','0.0'),('　流域に占める割合',f'=J{e}','0.0%'),('条件付きまで含めた適地（km2）',f'=B{e}+C{e}+D{e}','0.0'),('　流域に占める割合',f'=K{e}','0.0%'),
('適地のうち、これから開発規制がかかりうる土地（km2）',f'=B{e2}','0.0'),('　流域に占める割合',f'=B{e2}/I{e}','0.0%'),('条件付きまで含めた同上（km2）',f'=B{e2}+C{e2}+D{e2}','0.0'),('　流域に占める割合',f'=(B{e2}+C{e2}+D{e2})/I{e}','0.0%'),
('適地のうち、すでに宅地・道路等になっている土地（km2）',f'=B{e}-B{e2}','0.0')]
for i,(a,f,nf) in enumerate(rows):
    ws.cell(r+1+i,1,a).font=fn; ws.cell(r+1+i,1).border=bd; c=ws.cell(r+1+i,2,f); c.font=fb; c.number_format=nf; c.border=bd
ws.column_dimensions['A'].width=50
for j in range(2,12): ws.column_dimensions[L(j)].width=15
# sheet2 natural landform
ws2=wb.create_sheet('地形分類別')
n=p.pivot_table(index='nat',columns='basin',values='w',aggfunc='sum',fill_value=0)[order]
n=n.loc[n.sum(axis=1).sort_values(ascending=False).index]
ws2.cell(1,1,'自然地形の分類別面積（km2）　※盛土・切土を重ねる前の、もとの地形').font=Font(name=F,size=12,bold=True)
for j,h in enumerate(['地形分類']+order+['計']):
    c=ws2.cell(3,1+j,h); c.font=fb; c.fill=fill; c.border=bd; c.alignment=Alignment(wrap_text=True,horizontal='center')
for i,(k,row) in enumerate(n.iterrows()):
    ws2.cell(4+i,1,k).font=fn; ws2.cell(4+i,1).border=bd
    for j,b in enumerate(order):
        c=ws2.cell(4+i,2+j,round(float(row[b]),1)); c.font=fi; c.border=bd; c.number_format='0.0'
    c=ws2.cell(4+i,10,f'=SUM(B{4+i}:I{4+i})'); c.font=fn; c.border=bd; c.number_format='0.0'
a=p.pivot_table(index='artn',columns='basin',values='w',aggfunc='sum',fill_value=0)[order].drop(index='',errors='ignore')
r0=4+len(n)+2; ws2.cell(r0,1,'人工地形の分類別面積（km2）').font=Font(name=F,size=12,bold=True)
for i,(k,row) in enumerate(a.iterrows()):
    ws2.cell(r0+1+i,1,k).font=fn; ws2.cell(r0+1+i,1).border=bd
    for j,b in enumerate(order):
        c=ws2.cell(r0+1+i,2+j,round(float(row[b]),1)); c.font=fi; c.border=bd; c.number_format='0.0'
    c=ws2.cell(r0+1+i,10,f'=SUM(B{r0+1+i}:I{r0+1+i})'); c.font=fn; c.border=bd; c.number_format='0.0'
ws2.column_dimensions['A'].width=22
for j in range(2,11): ws2.column_dimensions[L(j)].width=14
ws3=wb.create_sheet('条件・出典')
txt=['【対象】平成26年までに指定された特定都市河川8流域（鶴見川、新川、寝屋川、巴川、境川（愛知）、猿渡川、境川（神奈川・東京）、引地川）。',
'　令和3年の法改正後に指定された流域（大和川、江の川、六角川ほか）は含めていない。全国の指定は44水系512河川（令和8年10月1日時点、国土交通省 特定都市河川ポータルサイト）。',
'【流域の範囲】国土数値情報 流域メッシュ（W07、平成21年、約100mメッシュ）を水系名・河川名で抽出。法定の特定都市河川流域の区域図そのものではない。',
'　新川は庄内川水系から新川・五条川・大山川・合瀬川・青木川・新地蔵川ほかの支川名で、寝屋川は淀川水系から寝屋川・第二寝屋川・恩智川・平野川・古川ほかの支川名で抜き出した概略。',
'　新川は、入鹿池とその上流（約34km2）を外した約249km2。愛知県の流域図に入っていないためで、県の公表値（約250km2）に合う。入れて数えると8流域の適地は25.2%。',
'【地形】国土地理院 ベクトルタイル「地形分類（自然地形）」「地形分類（人工地形）」（治水地形分類図（更新版）と土地条件図を統合したもの）。ズーム14。1メッシュあたり4点で判定。',
'【土地利用】国土数値情報 土地利用細分メッシュ（L03-b、2021年）。宅地等以外＝田・その他の農用地・森林・荒地・ゴルフ場。',
'【区分の考え方】',
'　適地：台地・段丘、扇状地（盛土地・埋立地・干拓地が重なる所は除く）。',
'　条件付き：丘陵（山地斜面等・崖・山麓堆積地形）を切土して平らにした造成地／自然堤防・砂州・砂丘・山麓堆積地形・天井川沿いの微高地。',
'　不適：氾濫平野・後背低地・旧河道・凹地・浅い谷・河川敷・水部・旧水部／盛土地・埋立地・干拓地／山地斜面等・崖・地すべり地形（切土されていないもの）。',
'【見ていないもの】地下水位、表層の土質と透水係数、斜面・擁壁からの離れ、急傾斜地崩壊危険区域などの設置禁止区域、市街化区域と市街化調整区域の別、自治体ごとの許可対象面積。',
'　これらを入れると面積はさらに小さくなる。この表は地形だけで見た上限である。',
'【作成】2026年12月21日　／　【訂正】同日。新川の流域の北側が抜けていたため、足して数え直した（新川 214→249km2、適地 24.8%→25.8%、うち宅地等以外 4.3%→4.6%）。']
for i,s in enumerate(txt): ws3.cell(1+i,1,s).font=fn
ws3.column_dimensions['A'].width=160
wb.save('浸透適地の上限_特定都市河川8流域.xlsx')
# map
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
from matplotlib import font_manager as fm
import glob
ff=[f for f in fm.findSystemFonts() if 'CJK' in f or 'ipa' in f.lower()]
if ff: fm.fontManager.addfont(ff[0]); plt.rcParams['font.family']=fm.FontProperties(fname=ff[0]).get_name()
col={'1':'#2e7d32','2':'#c0ca33','3':'#90caf9','4':'#bdbdbd','5':'#ffffff'}
fig,ax=plt.subplots(2,4,figsize=(20,10.5),dpi=110)
tt=t.reindex(order)
for a_,b in zip(ax.ravel(),order):
    q=p[p.basin==b]; c=q.cls.str[0].map(col); c[q.cls=='3 不適（盛土・埋立・干拓）']='#ef9a9a'
    a_.scatter(q.px,q.py,c=c,s=(4 if b in('巴川','猿渡川') else 1.2),marker='s',linewidths=0); a_.set_aspect(1/np.cos(np.radians(q.py.mean()))); a_.set_xticks([]); a_.set_yticks([])
    s=tt.loc[b]; a_.set_title(f'{b}　適地 {s[cl[0]]/s.sum()*100:.0f}%（条件付き込み {(s[cl[0]]+s[cl[1]]+s[cl[2]])/s.sum()*100:.0f}%）',fontsize=13)
from matplotlib.patches import Patch
fig.legend(handles=[Patch(color='#2e7d32',label='適地（台地・段丘、扇状地）'),Patch(color='#c0ca33',label='条件付き（切土造成地、自然堤防・砂州・山麓）'),Patch(color='#90caf9',label='不適（低地・谷・水部）'),Patch(color='#ef9a9a',label='不適（盛土・埋立・干拓）'),Patch(color='#bdbdbd',label='不適（斜面）')],loc='lower center',ncol=5,fontsize=12,frameon=False)
fig.suptitle('浸透型の雨水施設を置ける地形はどれだけあるか　特定都市河川8流域（国土地理院 地形分類・国土数値情報 流域メッシュより作成）',fontsize=15)
fig.tight_layout(rect=(0,0.04,1,0.96)); fig.savefig('shinto_tekichi_8ryuiki.png')
