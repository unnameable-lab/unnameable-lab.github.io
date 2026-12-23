# 大規模太陽光（dengen の plants.json）と、対照のランダムな陸上の点について、
# 地理院ベクトルタイル z13 の waterarea（面で描かれた水面）までの最短距離を出す
import json,math,os,random,subprocess,sys,concurrent.futures as cf
import mapbox_vector_tile
from shapely.geometry import shape,Point,Polygon,MultiPolygon
from shapely.ops import unary_union
Z=13;N=2**Z;R=1500.0
def xy(lat,lon): return ((lon+180)/360*N,(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*N)
def ll(x,y): return (math.degrees(math.atan(math.sinh(math.pi*(1-2*y/N)))),x/N*360-180)
def fetch(t):
    p=f'tiles/{t[0]}_{t[1]}.pbf'
    if not os.path.exists(p):
        subprocess.run(['curl','-s','-m','40','--retry','2','-o',p+'.tmp','-w','%{http_code}',f'https://cyberjapandata.gsi.go.jp/xyz/experimental_bvmap/{Z}/{t[0]}/{t[1]}.pbf'],capture_output=True)
        if not os.path.exists(p+'.tmp'): open(p+'.tmp','wb').close()
        os.replace(p+'.tmp',p)
    return p
def tiles_for(lat,lon):
    dlat=R/111320;dlon=R/(111320*math.cos(math.radians(lat)))
    x0,y0=xy(lat+dlat,lon-dlon);x1,y1=xy(lat-dlat,lon+dlon)
    return [(x,y) for x in range(int(x0),int(x1)+1) for y in range(int(y0),int(y1)+1)]
_c={}
def water(t):
    if t in _c: return _c[t]
    b=open(fetch(t),'rb').read();polys=[]
    if len(b)>50 and not b.startswith(b'<'):
        try: d=mapbox_vector_tile.decode(b)
        except Exception: d={}
        L=d.get('waterarea')
        if L:
            e=L['extent']
            for f in L['features']:
                g=f['geometry']
                if g['type'] not in('Polygon','MultiPolygon'):continue
                def tr(ring): return [ll(t[0]+px/e,t[1]+1-py/e)[::-1] for px,py in ring]
                ps=[g['coordinates']] if g['type']=='Polygon' else g['coordinates']
                for p in ps:
                    try:
                        pg=Polygon(tr(p[0]),[tr(h) for h in p[1:]]).buffer(0)
                        if not pg.is_empty: polys.append(pg)
                    except Exception: pass
    _c[t]=polys;return polys
def dist(lat,lon):
    k=math.cos(math.radians(lat));best=None
    P=Point(0,0)
    for t in tiles_for(lat,lon):
        for pg in water(t):
            from shapely.affinity import affine_transform
            m=affine_transform(pg,[111320*k,0,0,111320,-lon*111320*k,-lat*111320])
            d=m.distance(P)
            if best is None or d<best: best=d
    return None if best is None or best>R else round(best,1)
if __name__=='__main__':
    random.seed(20261224)
    plants=[r for r in json.load(open('/home/claude/dg/data/plants.json')) if r[0]=='太陽光']
    land=json.load(open('/home/claude/mz/assets/land.json'))
    def polys(o):
        out=[]
        def rec(a):
            if a and isinstance(a[0],(int,float)): return
            if a and isinstance(a[0],list) and a[0] and isinstance(a[0][0],(int,float)):
                if len(a)>=4: out.append(Polygon(a).buffer(0))
            else:
                for b in a: rec(b)
        rec(o);return out
    LAND=unary_union(polys(land))
    pts=[]
    for i,r in enumerate(plants):
        pts.append(('s',i,r[4],r[5]))
        n=0;tries=0
        while n<3 and tries<200:
            tries+=1;a=random.uniform(0,2*math.pi);d=random.uniform(5000,20000)
            la=r[4]+d*math.cos(a)/111320;lo=r[5]+d*math.sin(a)/(111320*math.cos(math.radians(r[4])))
            if LAND.contains(Point(lo,la)): pts.append(('c',i,la,lo));n+=1
    need=sorted({t for p in pts for t in tiles_for(p[2],p[3])})
    print(len(plants),len(pts),len(need),flush=True)
    with cf.ThreadPoolExecutor(12) as ex: list(ex.map(fetch,need))
    out=[[k,i,round(la,5),round(lo,5),dist(la,lo)] for k,i,la,lo in pts]
    json.dump(out,open('dist.json','w'))
    for k in 'sc':
        v=[o[4] for o in out if o[0]==k];n=len(v)
        print(k,n,{th:round(100*sum(1 for d in v if d is not None and d<=th)/n,1) for th in (0,100,300,500,1000,1500)})
