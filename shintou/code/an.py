import pandas as pd, numpy as np, geopandas as gpd, json, os, glob, mercantile
from shapely.geometry import shape
b=pd.read_pickle('basins.pkl')
# land use
lu=[]
for m in ['5339','5239','5238','5236','5237','5235','5135','5336','5337']:
    f=glob.glob(f'l03/{m}/**/*.dbf',recursive=True)[0]
    g=gpd.read_file(f.replace('.dbf','.shp'),ignore_geometry=True)
    lu.append(g.iloc[:,:2])
lu=pd.concat(lu); lu.columns=['W07_001','lu']; print(lu.lu.value_counts().head(14))
b=b.merge(lu.drop_duplicates('W07_001'),on='W07_001',how='left')
# 4 sample points per cell
dx,dy=0.0125/10,(1/120)/10
pts=[]
for ox in (-.25,.25):
    for oy in (-.25,.25):
        p=b.copy(); p['px']=p.cx+ox*dx; p['py']=p.cy+oy*dy; pts.append(p)
p=pd.concat(pts).reset_index(drop=True); p['w']=p.a/4
tt=[mercantile.tile(x,y,14) for x,y in zip(p.px,p.py)]
p['tk']=[f'{t.x}_{t.y}' for t in tt]
p['n']=-1; p['art']=-1
for tk,idx in p.groupby('tk').groups.items():
    sub=gpd.GeoDataFrame(p.loc[idx,['px','py']],geometry=gpd.points_from_xy(p.loc[idx,'px'],p.loc[idx,'py']))
    for lay,col in (('t1','n'),('t2','art')):
        f=f'{lay}/{tk}.geojson'
        try: d=json.load(open(f))
        except Exception: continue
        fe=[x for x in d.get('features',[]) if x['geometry'] and x['geometry']['type'] in('Polygon','MultiPolygon')]
        if not fe: continue
        gg=gpd.GeoDataFrame({'code':[int(x['properties']['code']) for x in fe]},geometry=[shape(x['geometry']).buffer(0) for x in fe])
        j=gpd.sjoin(sub,gg,predicate='within',how='left')
        j=j[~j.index.duplicated()]
        p.loc[j.index,col]=j['code'].fillna(-1).astype(int).values
p.to_pickle('pts.pkl')
print(p.n.value_counts().head(30)); print(p.art.value_counts())
