import pandas as pd, numpy as np, geopandas as gpd, json, mercantile
from shapely.geometry import shape
b=pd.read_pickle('chihou_areas.pkl'); dx,dy=1/800,1/1200
pts=[]
for ox in (-.25,.25):
    for oy in (-.25,.25):
        p=b.copy(); p['px']=p.cx+ox*dx; p['py']=p.cy+oy*dy; pts.append(p)
p=pd.concat(pts).reset_index(drop=True); p['w']=p.a/4
p['tk']=[f'{t.x}_{t.y}' for t in (mercantile.tile(x,y,14) for x,y in zip(p.px,p.py))]
p['n']=-1; p['art']=-1
for tk,idx in p.groupby('tk').groups.items():
    sub=gpd.GeoDataFrame(p.loc[idx,['px']],geometry=gpd.points_from_xy(p.loc[idx,'px'],p.loc[idx,'py']))
    for lay,col in (('t1','n'),('t2','art')):
        try: d=json.load(open(f'{lay}/{tk}.geojson'))
        except Exception: continue
        fe=[x for x in d.get('features',[]) if x['geometry'] and x['geometry']['type'] in('Polygon','MultiPolygon')]
        if not fe: continue
        gg=gpd.GeoDataFrame({'code':[int(x['properties']['code']) for x in fe]},geometry=[shape(x['geometry']).buffer(0) for x in fe])
        j=gpd.sjoin(sub,gg,predicate='within',how='left'); j=j[~j.index.duplicated()]
        p.loc[j.index,col]=j['code'].fillna(-1).astype(int).values
N={'山地斜面等':[10101,11201,11202,11203,11204,1010101],'崖・段丘崖':[10202,10204,2010201],'地すべり地形':[10205,10206],
'台地・段丘':[10301,10302,10303,10304,10305,10306,10307,10308,10310,10312,10314,10508,2010101],'山麓堆積地形':[10401,10402,10403,10404,10406,10407,3010101],
'扇状地':[10501,10502,3020101],'自然堤防':[10503,3040101],'天井川等':[10506,10507,10801],'砂州・砂丘':[10504,10505,10512,3050101],'凹地・浅い谷':[10601,2010301],
'氾濫平野・海岸平野':[10701,10702,10705,3030101],'後背低地・湿地':[10703,10804,3030201],'旧河道':[10704,3040201,3040202],'落堀':[3040301],
'河川敷・浜':[10802,10803,10807,10808],'水部':[10805,10806,10901,10903,5010201],'旧水部':[10904,5010301]}
A={'切土地':[11001,11003,11009,11011,4010301],'農耕平坦化地':[11002],'干拓地':[11008,4010101],'盛土地・埋立地':[11004,11005,11006,11007,11014,4010201],'改変工事中':[11010]}
m={c:k for k,v in N.items() for c in v}; ma={c:k for k,v in A.items() for c in v}
p['nat']=p.n.map(m).fillna('データなし'); p['artn']=p.art.map(ma).fillna('')
def cls(a,b):
    if b in('盛土地・埋立地','干拓地','改変工事中'): return '3b 不適（盛土・埋立・干拓）'
    if a in('台地・段丘','扇状地'): return '1 適地'
    if b=='切土地' and a in('山地斜面等','崖・段丘崖','山麓堆積地形'): return '2a 条件付き（切土造成地）'
    if a in('自然堤防','砂州・砂丘','山麓堆積地形','天井川等'): return '2b 条件付き（微高地・山麓）'
    if a in('山地斜面等','崖・段丘崖','地すべり地形'): return '4 不適（斜面）'
    if a=='データなし': return '5 データなし'
    return '3a 不適（低地・谷・水部）'
p['cls']=[cls(a,b) for a,b in zip(p.nat,p.artn)]
p['open']=p.lu.isin(['0100','0200','0500','0600','1600']); p['paddy']=p.lu=='0100'
p.to_pickle('chihou_pts.pkl')
pd.set_option('display.width',250)
t=p.pivot_table(index='area',columns='cls',values='w',aggfunc='sum',fill_value=0); print(t.round(1).to_string()); print((t.div(t.sum(axis=1),axis=0)*100).round(1).to_string())
n=p.pivot_table(index='nat',columns='area',values='w',aggfunc='sum',fill_value=0); print(n.round(1).to_string())
o=p[p.open].pivot_table(index='area',columns='cls',values='w',aggfunc='sum',fill_value=0); print(o.round(1).to_string())
print(p[p.cls=='1 適地'].pivot_table(index='area',columns='lu',values='w',aggfunc='sum',fill_value=0).round(1).to_string())
print(p[p.nat=='扇状地'].pivot_table(index='area',columns='lu',values='w',aggfunc='sum',fill_value=0).round(1).to_string())
print(p.pivot_table(index='area',columns='lu',values='w',aggfunc='sum',fill_value=0).round(0).to_string())
