# 地方6地域の集計を、Excelのシートとページ用の表にする
import pandas as pd, numpy as np, sys
from openpyxl import load_workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter as L
xlsx, frag = sys.argv[1], sys.argv[2]
p=pd.read_pickle('chihou_pts.pkl')
cl=['1 適地','2a 条件付き（切土造成地）','2b 条件付き（微高地・山麓）','3a 不適（低地・谷・水部）','3b 不適（盛土・埋立・干拓）','4 不適（斜面）','5 データなし']
# 都市8流域の参考行は、このExcelの「集計」シート（表1・表2の「8流域計」）から読む
_v=load_workbook(xlsx,data_only=True)['集計']; _r=[r for r in _v.iter_rows(values_only=True) if r[0]=='8流域計']
URB=[round(float(x),1) for x in _r[0][1:8]]; URB_OPEN=round(float(_r[1][1]),1)
rows=[('六角川','佐賀','流域（2023年指定）'),('一宮川','千葉','流域（2023年指定）'),('吉田川','宮城','流域（2023年指定）'),('大和川（奈良県域）','','流域（2021年指定）'),
('熊本（熊本市・菊陽・大津・合志・益城・嘉島・西原）','','7市町村'),('山形盆地東縁（山形市・天童市・東根市）','','3市'),('参考：都市8流域','','8流域の計')]
short={'熊本（熊本市・菊陽・大津・合志・益城・嘉島・西原）':'熊本の7市町村','山形盆地東縁（山形市・天童市・東根市）':'山形盆地の東縁3市'}
a=p[['area','cls','w','open']]
T=a.pivot_table(index='area',columns='cls',values='w',aggfunc='sum',fill_value=0); O=a[a.open].pivot_table(index='area',columns='cls',values='w',aggfunc='sum',fill_value=0)
F='游ゴシック'; fn=Font(name=F,size=10); fb=Font(name=F,size=10,bold=True); fi=Font(name=F,size=10,color='0000FF')
fill=PatternFill('solid',fgColor='DDE7F0'); th=Side(style='thin',color='999999'); bd=Border(left=th,right=th,top=th,bottom=th)
wb=load_workbook(xlsx)
if '地方6地域' in wb.sheetnames: del wb['地方6地域']
ws=wb.create_sheet('地方6地域',2)
ws.cell(1,1,'地方ではどうか　治水で指定された4流域と、扇状地・台地の町2地域（km2）').font=Font(name=F,size=12,bold=True)
ws.cell(2,1,'青字＝GIS集計値（入力）、黒字＝数式。平地＝全体から斜面とデータなしを除いた面積。割合は平地に対するもの。').font=fn
hd=['地域','切り方','適地\n台地・段丘、扇状地','条件付き\n切土造成地','条件付き\n自然堤防・砂州・山麓','不適\n低地・谷・水部','不適\n盛土・埋立・干拓','不適\n斜面','データなし','計','平地','適地の割合\n（平地比）','条件付き込み\n（平地比）','適地のうち\n未開発','未開発の割合\n（適地比）','データなしの割合\n（全体比）']
for j,h in enumerate(hd):
    c=ws.cell(4,1+j,h); c.font=fb; c.fill=fill; c.border=bd; c.alignment=Alignment(wrap_text=True,horizontal='center',vertical='center')
ws.row_dimensions[4].height=48
out=[]
for i,(k,pref,cut) in enumerate(rows):
    r=5+i; ws.cell(r,1,k).font=fn; ws.cell(r,2,cut).font=fn
    if k=='参考：都市8流域': v,ov=URB,URB_OPEN
    else: v=[round(float(T.loc[k,c]),1) for c in cl]; ov=round(float(O.loc[k,cl[0]]),1)
    for j,x in enumerate(v): c=ws.cell(r,3+j,x); c.font=fi; c.number_format='0.0'
    ws.cell(r,10,f'=SUM(C{r}:I{r})'); ws.cell(r,11,f'=J{r}-H{r}-I{r}'); ws.cell(r,12,f'=IF(K{r}=0,0,C{r}/K{r})'); ws.cell(r,13,f'=IF(K{r}=0,0,(C{r}+D{r}+E{r})/K{r})')
    c=ws.cell(r,14,ov); c.font=fi; ws.cell(r,15,f'=IF(C{r}=0,0,N{r}/C{r})'); ws.cell(r,16,f'=IF(J{r}=0,0,I{r}/J{r})')
    for j in range(1,17):
        c=ws.cell(r,j); c.border=bd
        if j in(10,11,14): c.number_format='0.0'
        if j in(12,13,15,16): c.number_format='0.0%'
        if j in(10,11,12,13,15,16): c.font=fn
    tot=sum(v); flat=tot-v[5]-v[6]
    out.append((short.get(k,k),pref,cut,flat,v[0],v[0]/flat,(v[0]+v[1]+v[2])/flat,ov,ov/v[0],v[6]/tot))
notes=['【切り方】流域は国土数値情報 流域メッシュを水系名・河川名で抜き出した概略。大和川は奈良県の行政区域で切った。熊本と山形は国土数値情報 行政区域（2024年）の市町村で切った。流域と市町村では切り方が違う。',
'【データなし】地形分類のベクトルタイルが整備されていない範囲。ほぼ山地だが、平地が一部抜けている可能性がある。このため割合は平地に対して出している。',
'【吉田川】鳴瀬川水系のうち、吉田川・宮床川・西川・善川・滑川・竹林川・南川・味明川・小西川・明石川・荻ヶ倉川・身洗川・荒川ほかの河川名で抜き出した。',
'【熊本】熊本県地下水保全条例にもとづき、熊本地域で新たに地下水採取の許可を得るには、採取量に見合う量の涵養に取り組む計画が要る（熊本県「地下水使用合理化指針・地下水涵養指針について」）。']
for i,s in enumerate(notes): ws.cell(14+i,1,s).font=fn
ws.column_dimensions['A'].width=46; ws.column_dimensions['B'].width=18
for j in range(3,17): ws.column_dimensions[L(j)].width=14
wb.save(xlsx)
pc=lambda x:f'{x*100:.0f}%'
h='<thead><tr><th>地域</th><th>切り方</th><th>平地（km²）</th><th>適地（km²）</th><th>適地の割合</th><th>条件付き込み</th><th>適地のうち未開発（km²）</th><th>未開発の割合</th><th>データなしの割合</th></tr></thead><tbody>'
for n,(nm,pref,cut,flat,ok,s1,s2,ov,s3,nd) in enumerate(out):
    tr='<tr class="sum">' if n==len(out)-1 else '<tr>'
    h+=f'{tr}<td>{nm}{"（"+pref+"）" if pref else ""}</td><td>{cut}</td><td>{flat:.0f}</td><td>{ok:.1f}</td><td>{pc(s1)}</td><td>{pc(s2)}</td><td>{ov:.1f}</td><td>{pc(s3)}</td><td>{pc(nd)}</td></tr>'
open(frag,'w',encoding='utf-8').write(h+'</tbody>')
for o in out: print(o[0],round(o[3]),round(o[4],1),pc(o[5]),pc(o[6]),round(o[7],1),pc(o[8]),pc(o[9]))
