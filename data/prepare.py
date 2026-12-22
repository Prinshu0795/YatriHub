"""Build portable search data from local public extracts. See data/README.md."""
import gzip
import json
import math
from pathlib import Path
import xml.etree.ElementTree as ET
import zipfile
from scipy.spatial import cKDTree

root = Path(".local/data")
def labels(filename):
    pairs = {}
    for line in (root / filename).read_text(encoding="utf8").splitlines():
        col = line.split("\t")
        if col[0].startswith("IN."):
            pairs[col[0][3:]] = col[2]
    return pairs

states, districts = labels("states.txt"), labels("districts.txt")
def archive(name, items):
    with gzip.GzipFile('data/'+name+'.jsonl.gz', mode='wb', mtime=0, compresslevel=7) as out:
        for item in items:
            out.write((json.dumps(item, ensure_ascii=False, separators=(',',':'))+'\n').encode())

# One point per settlement. Keep the admin code to disambiguate duplicate names.
geo_types = dict(FT='Fort', BCH='Beach', FLLS='Waterfall', TMPL='Temple', SHRN='Shrine',
    PAL='Palace', MNMT='Monument',CV='Cave',PRK='Park',NPRK='National park',MUS='Museum',
    MSTY='Monastery', BLDG='Landmark', RSTN='Rail station', AIRP='Airport', ZOO='Zoo',
    PPL='Town', PPLA='City',PPLA2='City',PPLC='City',PPLA3='Town',PPLX='Locality',PPLL='Locality',
    ADM1='State / UT', ISL='Island', PASS='Pass', LK='Lake', MT='Mountain')
profiles = {'1263967':99, '1271157':97, '1273294':105,'1269515':101,'1275339':105,'1255231':103,
    '1267345':98,'1258128':99,'1277333':103,'1273293':5,'1273292':5}
towns, nearby, ids, regions = [], [], [], {}
with zipfile.ZipFile(root/'IN.zip') as z:
    for line in z.open("IN.txt"):
        f=line.decode().split("\t")
        number, name, kind = f[0], f[2].strip(), geo_types.get(f[7])
        if not kind or not name or len(name)>110 or f[10] not in states: continue
        lat,lon=round(float(f[4]),5),round(float(f[5]),5)
        if not (6<=lat<=38 and 67<=lon<=98): continue
        area=f[10]+'.'+f[11]
        state=states[f[10]]
        if f[7]=='ADM1': area=f[10]+'.'
        regions[area]=[state,districts.get(area,'')]
        pop=int(f[14])
        score=profiles.get(number, 20+int(9*math.log10(pop)) if pop else (15 if f[6]=='P' else 9))
        if kind=='State / UT' and number not in profiles: score=35
        if pop>50000 and kind=='Town': kind='City'
        if f[7]=='BLDG' and number!='1255231': continue
        if f[6]=='P':
            nearby.append((lat,lon))
            ids.append(area)
        towns.append(['g'+number,name,lat,lon,area,score,kind])
archive('locations',towns)
print(len(towns),'GeoNames locations',len(set(r[0] for r in regions.values())),'states and territories')
tree=cKDTree(nearby)
def nearest(lat,lon):
    dist,i=tree.query([lat,lon])
    return dist,ids[i]

wd_types = dict(Q2977='Cathedral',Q16560='Palace',Q22698='Park',Q23413='Castle',Q33506='Museum',Q44539='Temple',
    Q46169='National park',Q570116='Attraction',Q839954='Archaeological site',Q1081138='Heritage site',Q4989906='Monument',
    Q9259='Heritage site',Q22746='Garden',Q23442='Island',Q32815='Mosque',Q34627='Synagogue',Q35509='Cave',
    Q43501='Zoo',Q44613='Monastery',Q108325='Chapel',Q131681='Lake',Q174782='Square',Q5003624='Memorial',
    Q3469910='Arts centre',Q37654='Market',Q2319498='Landmark')
landmarks={}
for path in ('wd.tsv','culture.xml'):
    for row in ET.parse(root/path).findall('.//{*}result'):
        v={item.get('name'):item[0].text for item in row}
        t=wd_types.get(v['type'].split('/')[-1])
        if not t: continue
        ident=v['place'].split('/')[-1].lower()
        lon,lat=map(float, v['coord'].removeprefix("Point(").rstrip(')').split())
        dist,area=nearest(lat,lon)
        if dist>0.6 or len(v['name'])>110: continue
        landmarks[ident]=[ident,v['name'],round(lat,5),round(lon,5),area,52,t]
archive('landmarks',landmarks.values())
print(len(landmarks),'Wikidata sites')
Path('data/areas.json').write_text(json.dumps(regions,ensure_ascii=False,sort_keys=True,indent=1)+'\n',encoding='utf8')
