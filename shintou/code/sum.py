import pandas as pd, numpy as np
p=pd.read_pickle('pts.pkl')
N={'山地斜面等':[10101,11201,11202,11203,11204,1010101],'崖・段丘崖':[10202,10204,2010201],'地すべり地形':[10205,10206],
'台地・段丘':[10301,10302,10303,10304,10305,10306,10307,10308,10310,10312,10314,10508,2010101],'山麓堆積地形':[10401,10402,10403,10404,10406,10407,3010101],
'扇状地':[10501,10502,3020101],'自然堤防':[10503,3040101],'天井川等':[10506,10507,10801],'砂州・砂丘':[10504,10505,10512,3050101],'凹地・浅い谷':[10601,2010301],
'氾濫平野・海岸平野':[10701,10702,10705,3030101],'後背低地・湿地':[10703,10804,3030201],'旧河道':[10704,3040201,3040202],'落堀':[3040301],
'河川敷・浜':[10802,10803,10807,10808],'水部':[10805,10806,10901,10903,5010201],'旧水部':[10904,5010301]}
A={'切土地':[11001,11003,11009,11011,4010301],'農耕平坦化地':[11002],'干拓地':[11008,4010101],'盛土地・埋立地':[11004,11005,11006,11007,11014,4010201],'改変工事中':[11010]}
m={c:k for k,v in N.items() for c in v}; ma={c:k for k,v in A.items() for c in v}
p['nat']=p.n.map(m).fillna('データなし'); p['artn']=p.art.map(ma).fillna('')
def cls(r_nat,r_art):
    if r_art in('盛土地・埋立地','干拓地','改変工事中'): return '3 不適（盛土・埋立・干拓）'
    if r_nat in('台地・段丘','扇状地'): return '1 適地（台地・段丘、扇状地）'
    if r_art=='切土地' and r_nat in('山地斜面等','崖・段丘崖','山麓堆積地形'): return '2 条件付き（丘陵の切土造成地）'
    if r_nat in('自然堤防','砂州・砂丘','山麓堆積地形','天井川等'): return '2 条件付き（微高地・山麓）'
    if r_nat in('山地斜面等','崖・段丘崖','地すべり地形'): return '4 不適（斜面）'
    if r_nat=='データなし': return '5 データなし'
    return '3 不適（低地・谷・水部）'
p['cls']=[cls(a,b) for a,b in zip(p.nat,p.artn)]
p['open']=p.lu.isin(['0100','0200','0500','0600','1600'])
order=['鶴見川','境川（神奈川・東京）','引地川','巴川','新川','境川（愛知）','猿渡川','寝屋川']
t=p.pivot_table(index='basin',columns='cls',values='w',aggfunc='sum',fill_value=0).reindex(order)
t.loc['8流域計']=t.sum(); tot=t.sum(axis=1)
print(t.round(1).to_string()); print((t.div(tot,axis=0)*100).round(1).to_string())
n=p.pivot_table(index='basin',columns='nat',values='w',aggfunc='sum',fill_value=0).reindex(order); n.loc['8流域計']=n.sum()
print(n.round(1).T.to_string())
o=p[p.open].pivot_table(index='basin',columns='cls',values='w',aggfunc='sum',fill_value=0).reindex(order).fillna(0); o.loc['8流域計']=o.sum()
print('--- 宅地等以外（田・畑・森林・荒地・ゴルフ場）に限る'); print(o.round(1).to_string())
lu=p.pivot_table(index='basin',columns='lu',values='w',aggfunc='sum',fill_value=0).reindex(order); print(lu.round(0).to_string())
# open by landuse within class1
print(p[p.open&p.cls.str.startswith('1')].pivot_table(index='basin',columns='lu',values='w',aggfunc='sum',fill_value=0).reindex(order).round(1).to_string())
p.to_pickle('pts2.pkl'); t.to_pickle('t.pkl'); n.to_pickle('n.pkl'); o.to_pickle('o.pkl')
