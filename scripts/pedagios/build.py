"""
Gera pracas_pedagio.csv para a tabela public.pracas_pedagio (uma linha por cabine/pórtico).

Uso: python3 scripts/pedagios/build.py <pasta>   (padrão /tmp/ped), com estas entradas na pasta:
  osm.json          Overpass, área do Brasil: node[barrier=toll_booth]; node[highway=toll_gantry];
                    way[highway=toll_gantry]; `out center tags;`
  osm_ways.json     Overpass: way(bn.<esses nós>)[highway]; out body; >; out skel qt;  (rumo de cada pista)
  tera_pracas.json  https://www.teraserv.com.br/ferramentas/pedagios/pracas.json (cadastro e tabelas ANTT/ARTESP)
  uf.geojson        https://servicodados.ibge.gov.br/api/v3/malhas/paises/BR?intrarregiao=UF&formato=application/vnd.geo+json&qualidade=minima

Carga: apagar as linhas antigas (fonte OpenStreetMap/ANTT) e
  cat pracas_pedagio.csv | psql -c "COPY public.pracas_pedagio (<cabeçalho do csv>) FROM STDIN WITH
    (FORMAT csv, HEADER true, FORCE_NOT_NULL (concessionaria, rodovia, uf, municipio, fonte))"

Regras: tarifa e posição vêm do OpenStreetMap (charge = passeio / moto / caminhão por eixo); a tabela da
ANTT substitui a tarifa quando é mais nova que a conferência do OSM. O rumo cobrado sai do sentido da
pista (way oneway), não da tag `direction`. Raio: 35 m na pista principal, 8 m em alça de acesso.
Licenças: © OpenStreetMap contributors (ODbL); ANTT/ARTESP dados públicos.
"""
import collections, csv, json, math, re, sys, unicodedata

B = (sys.argv[1] if len(sys.argv) > 1 else '/tmp/ped').rstrip('/') + '/'


def hav(a, b, c, d):
    R = 6371000; p = math.pi / 180
    x = math.sin((c - a) * p / 2) ** 2 + math.cos(a * p) * math.cos(c * p) * math.sin((d - b) * p / 2) ** 2
    return 2 * R * math.asin(math.sqrt(x))


def bearing(a, b, c, d):
    p = math.pi / 180
    y = math.sin((d - b) * p) * math.cos(c * p)
    x = math.cos(a * p) * math.sin(c * p) - math.sin(a * p) * math.cos(c * p) * math.cos((d - b) * p)
    return (math.degrees(math.atan2(y, x)) + 360) % 360


def angdiff(a, b):
    return abs((a - b + 180) % 360 - 180)


# ---- UF por ponto-em-polígono (IBGE)
UFC = {'11': 'RO', '12': 'AC', '13': 'AM', '14': 'RR', '15': 'PA', '16': 'AP', '17': 'TO', '21': 'MA', '22': 'PI', '23': 'CE', '24': 'RN', '25': 'PB', '26': 'PE', '27': 'AL', '28': 'SE', '29': 'BA', '31': 'MG', '32': 'ES', '33': 'RJ', '35': 'SP', '41': 'PR', '42': 'SC', '43': 'RS', '50': 'MS', '51': 'MT', '52': 'GO', '53': 'DF'}
polys = []
for f in json.load(open(B + 'uf.geojson'))['features']:
    g = f['geometry']; cs = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    for poly in cs: polys.append((UFC[f['properties']['codarea']], poly[0]))


def pip(lat, lon, ring):
    ins = False; n = len(ring); j = n - 1
    for i in range(n):
        xi, yi = ring[i][0], ring[i][1]; xj, yj = ring[j][0], ring[j][1]
        if (yi > lat) != (yj > lat) and lon < (xj - xi) * (lat - yi) / (yj - yi) + xi: ins = not ins
        j = i
    return ins


def uf_of(lat, lon):
    for u, r in polys:
        if pip(lat, lon, r): return u
    best = None; bd = 1e18
    for u, r in polys:
        for x, y in r[::5]:
            d = (x - lon) ** 2 + (y - lat) ** 2
            if d < bd: bd = d; best = u
    return best


# ---- OpenStreetMap
tolls = json.load(open(B + 'osm.json'))['elements']
W = json.load(open(B + 'osm_ways.json'))['elements']
ncoord = {e['id']: (e['lat'], e['lon']) for e in W if e['type'] == 'node'}
node_ways = collections.defaultdict(list)
for w in W:
    if w['type'] == 'way':
        for i, n in enumerate(w['nodes']): node_ways[n].append((w, i))
RANK = {'motorway': 0, 'trunk': 1, 'primary': 2, 'secondary': 3, 'tertiary': 4, 'motorway_link': 5, 'trunk_link': 5, 'primary_link': 5, 'secondary_link': 5}


def num(s):
    try: return float(s.replace(',', '.'))
    except ValueError: return None


def parse_charge(c):
    r = {}
    for part in c.split(';'):
        m = re.match(r'^(?:(Mo-Fr|Sa-Su)\s+)?([\d.,]+)\s*BRL/(.+)$', part.strip())
        if not m: continue
        day, v, kind = m.group(1), num(m.group(2)), m.group(3).strip().replace('hgva', 'hgv')
        key = {'motorcar': 'passeio', 'motorcycle': 'moto', 'hgv/axle': 'eixo', 'hgv': 'fixo'}.get(kind)
        if v is None or not key: continue
        r[key + ('_fds' if day == 'Sa-Su' else '')] = v
    return r


pts = []
for e in tolls:
    t = e['tags']; head = None; wt = {}
    if e['type'] == 'way':
        lat, lon = e['center']['lat'], e['center']['lon']
    else:
        lat, lon = e['lat'], e['lon']
        cand = sorted(node_ways.get(e['id'], []), key=lambda x: RANK.get(x[0]['tags'].get('highway'), 9))
        if cand:
            w, i = cand[0]; wt = w['tags']; ns = w['nodes']; ow = wt.get('oneway')
            if ow in ('yes', '-1', 'true', '1') or (wt.get('highway') == 'motorway' and ow != 'no'):
                a = ns[max(0, i - 1)]; b = ns[min(len(ns) - 1, i + 1)]
                if a != b and a in ncoord and b in ncoord:
                    head = bearing(*ncoord[a], *ncoord[b])
                    if ow == '-1': head = (head + 180) % 360
    ch = parse_charge(t.get('charge', ''))
    if not any(k in ch for k in ('passeio', 'eixo', 'fixo')): continue
    if t.get('access') in ('private', 'no'): continue
    pts.append(dict(id=e['id'], osmtype=e['type'], lat=lat, lon=lon, head=head, hw=wt.get('highway', ''), op=(t.get('operator') or '').strip(),
                    nome=(t.get('name') or t.get('note') or '').strip(), ref=(wt.get('ref') or '').split(';')[0].strip(),
                    gantry=t.get('highway') == 'toll_gantry', check=t.get('check_date') or '', ch=ch))

# ---- grupos: cabines da mesma praça, mesmo sentido e mesma tarifa = uma cobrança
par = list(range(len(pts)))


def find(i):
    while par[i] != i: par[i] = par[par[i]]; i = par[i]
    return i


idx = collections.defaultdict(list)
for i, p in enumerate(pts): idx[(round(p['lat'] * 100), round(p['lon'] * 100))].append(i)
for i, p in enumerate(pts):
    a, b = round(p['lat'] * 100), round(p['lon'] * 100)
    for da in (-1, 0, 1):
        for db in (-1, 0, 1):
            for j in idx.get((a + da, b + db), []):
                q = pts[j]
                if j <= i or p['op'] != q['op'] or hav(p['lat'], p['lon'], q['lat'], q['lon']) > 300: continue
                if (p['head'] is None) != (q['head'] is None): continue
                if p['head'] is not None and angdiff(p['head'], q['head']) > 50: continue
                if p['ch'].get('passeio') != q['ch'].get('passeio'): continue
                par[find(i)] = find(j)
groups = collections.defaultdict(list)
for i in range(len(pts)): groups[find(i)].append(pts[i])


def clean_name(s):
    return re.sub(r'\s+', ' ', re.sub(r'\s*-\s*\d+\s*$', '', s)).strip()


rows = []
for g in groups.values():
    names = [clean_name(p['nome']) for p in g if p['nome']]
    refs = [p['ref'] for p in g if p['ref']]
    c = g[0]['ch']
    rows.append(dict(members=g, chave='osm:%d' % min(p['id'] for p in g), nome=collections.Counter(names).most_common(1)[0][0] if names else '',
                     concessionaria=g[0]['op'], rodovia=collections.Counter(refs).most_common(1)[0][0] if refs else '', uf='', municipio='', km=None,
                     tipo='free_flow' if any(p['gantry'] for p in g) else 'praca', lat=sum(p['lat'] for p in g) / len(g), lon=sum(p['lon'] for p in g) / len(g),
                     passeio=c.get('passeio'), moto=c.get('moto'), eixo=c.get('eixo'), fixo=c.get('fixo'), passeio_fds=c.get('passeio_fds'), moto_fds=c.get('moto_fds'),
                     eixo_fds=c.get('eixo_fds'), fixo_fds=c.get('fixo_fds'), data=max((p['check'] for p in g), default='') or None, regulador='', fonte='OpenStreetMap', fonte_url=''))

# ---- ANTT (via Teraserv): cadastro oficial e tarifa mais nova
T = json.load(open(B + 'tera_pracas.json'))['pracas']


def dec(x):
    s = repr(x); return len(s.split('.')[1]) if '.' in s else 0


st = collections.Counter()
osm_rows = list(rows)
for p in T:
    if p['latitude'] is None: st['sem_coord'] += 1; continue
    prec = min(dec(p['latitude']), dec(p['longitude'])); R = 1500 if prec >= 4 else 3500
    near = sorted(((hav(p['latitude'], p['longitude'], r['lat'], r['lon']), r) for r in osm_rows), key=lambda x: x[0])
    perto = [x for x in near if x[0] <= R]
    tar = {t['categoria']: t for t in (p.get('tarifas') or [])}
    pas = (tar.get('1') or {}).get('valor'); c2 = (tar.get('2') or {}).get('valor'); moto = (tar.get('11') or {}).get('valor')
    pas_f = (tar.get('1') or {}).get('valor_fds'); c2_f = (tar.get('2') or {}).get('valor_fds')
    if perto:
        op = perto[0][1]['concessionaria']
        for dist, r in perto:
            if r['concessionaria'] != op: continue
            st['match'] += 1
            r['uf'] = p['uf']; r['rodovia'] = p['rodovia'] or r['rodovia']; r['km'] = p['km']; r['municipio'] = p['municipio'] or ''; r['regulador'] = p['regulador']
            if not r['nome']: r['nome'] = p['praca']
            if p['free_flow']: r['tipo'] = 'free_flow'
            if pas and p['tarifa_data'] and (not r['data'] or p['tarifa_data'] > r['data']):
                st['tarifa_oficial'] += 1
                r.update(passeio=pas, eixo=round(c2 / 2, 2) if c2 else pas, fixo=None, moto=moto if moto is not None else 0, passeio_fds=pas_f,
                         eixo_fds=round(c2_f / 2, 2) if c2_f else None, moto_fds=None, fixo_fds=None, data=p['tarifa_data'], fonte='ANTT', fonte_url=p['fonte'])
    elif (pas and prec >= 4 and 'encerrado' not in p['concessao'] and 'caducidade' not in p['concessao']
          and not (near and near[0][0] < 8000)):
        # Sem ponto no OSM num raio de 8 km: entra só com a posição do cadastro (sem rumo, raio largo).
        st['novo_antt'] += 1
        slug = re.sub(r'[^a-z0-9]+', '-', unicodedata.normalize('NFKD', p['praca']).encode('ascii', 'ignore').decode().lower()).strip('-')
        rows.append(dict(members=None, chave='antt:%s:%s' % (p['uf'].lower(), slug), nome=p['praca'], concessionaria=p['concessao'], rodovia=p['rodovia'], uf=p['uf'],
                         municipio=p['municipio'] or '', km=p['km'], tipo='free_flow' if p['free_flow'] else 'praca', lat=p['latitude'], lon=p['longitude'], passeio=pas,
                         moto=moto if moto is not None else 0, eixo=round(c2 / 2, 2) if c2 else pas, fixo=None, passeio_fds=pas_f, moto_fds=None,
                         eixo_fds=round(c2_f / 2, 2) if c2_f else None, fixo_fds=None, data=p['tarifa_data'], regulador='ANTT', fonte='ANTT', fonte_url=p['fonte']))
    else:
        st['descartado'] += 1
print(st)

for r in rows:
    if not r['uf']: r['uf'] = uf_of(r['lat'], r['lon']) or ''
    if not r['nome']: r['nome'] = r['municipio'] or r['rodovia'] or r['concessionaria'] or 'Pedágio'
    if not r['regulador']: r['regulador'] = 'ARTESP' if (r['uf'] == 'SP' and r['rodovia'].startswith('SP')) else ''
rows = [r for r in rows if (r['passeio'] or 0) > 0 or (r['eixo'] or 0) > 0 or (r['fixo'] or 0) > 0]

cols = ['chave', 'grupo', 'acesso', 'nome', 'concessionaria', 'rodovia', 'uf', 'municipio', 'km', 'tipo', 'latitude', 'longitude', 'direcao', 'raio_m', 'tarifa_passeio', 'tarifa_moto',
        'tarifa_eixo', 'tarifa_comercial_fixa', 'tarifa_passeio_fds', 'tarifa_moto_fds', 'tarifa_eixo_fds', 'tarifa_comercial_fixa_fds', 'tarifa_data', 'regulador', 'fonte', 'fonte_url']
linhas = 0
with open(B + 'pracas_pedagio.csv', 'w', newline='') as f:
    w = csv.writer(f); w.writerow(cols)
    for r in rows:
        for m in (r['members'] or [dict(id=None, osmtype='', lat=r['lat'], lon=r['lon'], head=None, hw='')]):
            acesso = m['hw'].endswith('_link') or m['hw'] == 'service'
            osm_url = 'https://www.openstreetmap.org/%s/%d' % (m['osmtype'], m['id']) if m['id'] else ''
            w.writerow([('osm:%s%d' % (m['osmtype'][0], m['id'])) if m['id'] else r['chave'], r['chave'], 't' if acesso else 'f', r['nome'][:120].upper(),
                        r['concessionaria'][:120].upper(), r['rodovia'][:30].upper(), r['uf'], r['municipio'].upper(), '' if r['km'] is None else r['km'], r['tipo'],
                        round(m['lat'], 6), round(m['lon'], 6), '' if m['head'] is None else round(m['head'], 1), 300 if not m['id'] else (8 if acesso else 35),
                        *['' if r[k] is None else r[k] for k in ['passeio', 'moto', 'eixo', 'fixo', 'passeio_fds', 'moto_fds', 'eixo_fds', 'fixo_fds']],
                        r['data'] or '', r['regulador'], r['fonte'], r['fonte_url'] or osm_url])
            linhas += 1
C = collections.Counter
print('linhas', linhas, 'cobranças', len(rows))
print('uf', sorted(C(r['uf'] for r in rows).items()))
print('tipo', C(r['tipo'] for r in rows), 'fonte', C(r['fonte'] for r in rows))
