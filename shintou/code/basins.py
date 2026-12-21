import pandas as pd
d=pd.read_pickle('w07.pkl')
shin=['新川','五条川','大山川','合瀬川','青木川','新地蔵川','西行堂川','般若川','矢戸川','薬師川','中江川','巾下川','境川','池田川','名称不明']
neya=['平野川','恩智川','寝屋川','古川','第二寝屋川','平野川分水路','西三荘水路','長瀬川','城北川','讃良川','今川','鍋田川','駒川','楠根川','五箇中水路','戎川','権現川','音川','玉串川','長門川','清滝川','打上川','日下川','大川','箕後川','寝屋川導水路','幹線用水路']
box=(d.cx>135.50)&(d.cx<135.70)&(d.cy>34.57)&(d.cy<34.82)
sel={
 '鶴見川':d.W07_002=='830306',
 '境川（神奈川・東京）':d.W07_002=='140013',
 '引地川':d.W07_002=='140014',
 '巴川':d.W07_002=='220055',
 '新川':(d.W07_004=='庄内川')&d.W07_005.isin(shin),
 '境川（愛知）':d.W07_002=='230029',
 '猿渡川':d.W07_002=='230028',
 '寝屋川':(d.W07_004=='淀川')&d.W07_005.isin(neya)&box,
}
out=[]
for k,m in sel.items():
    x=d[m][['W07_001','cx','cy','a']].copy(); x['basin']=k; out.append(x); print(k,len(x),round(x.a.sum(),1))
b=pd.concat(out).reset_index(drop=True); b.to_pickle('basins.pkl')
import mercantile
ts=set((t.x,t.y) for t in (mercantile.tile(x,y,14) for x,y in zip(b.cx,b.cy)))
print(len(ts)); open('tiles.txt','w').write('\n'.join(f'{x} {y}' for x,y in sorted(ts)))
