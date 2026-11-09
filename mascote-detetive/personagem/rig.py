#!/usr/bin/env python3
"""
Rig do mascote detetive (pixel art).

Fonte única da verdade do personagem: tudo é desenhado aqui, em código.
Rode `python personagem/rig.py` para regenerar as sprites em assets/sprites/.
Nunca edite os PNGs à mão.

Coordenadas: grade de desenho 42x66 (x 0-41, y 0-65). A folha final tem
44x68 px porque o contorno automático ganha 1 px de margem (OX/OY = 1).

Camadas:
  corpo  -> uma folha por POSE, com N quadros lado a lado (sem traços do rosto)
  rosto  -> sobrancelhas / olhos / boca, cada uma uma folha de variantes
            recortadas na caixa do rosto, sobrepostas ao corpo
"""
import copy, json, os, sys
from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__))
SAIDA = os.path.join(AQUI, '..', 'assets', 'sprites')

W, H = 44, 68
OX, OY = 1, 1

# ---------------------------------------------------------------- paleta
def _hex(h): return tuple(int(h[i:i+2], 16) for i in (1, 3, 5))
def _to(c): return '#%02x%02x%02x' % c
def escurecer(h, k): return _to(tuple(max(0, min(255, round(v * k))) for v in _hex(h)))
def misturar(h, h2, t): return _to(tuple(round(a * (1 - t) + b * t) for a, b in zip(_hex(h), _hex(h2))))

COR_CASACO = '#2A2730'   # preto veludo
COR_CHAPEU = '#2C2932'
BRILHO_VELUDO = '#9A93B0'

PALETA = {
    'K': '#0D0B0E',  # contorno
    'F': '#EBC0A0', 'f': '#C99478', 'X': '#A87660',  # pele, sombra, sombra funda
    'N': '#2E211B', 'n': '#4A372C',                  # cabelo / sobrancelha
    'W': '#F4EEE6', 'E': '#0D0B0E',                  # olho branco / pupila
    'L': '#9A5A48', 'M': '#3A1A16',                  # lábio / interior da boca
    'S': '#9E2F2A', 's': '#6E1F1C',                  # gravata
    'Y': '#E9E4D8', 'y': '#BDB6A6',                  # camisa / dentes
    'G': '#D8B24A', 'g': '#9C7A2A',                  # metal dourado
    'D': '#8C6A4A', 'd': '#5E4630', 'e': '#A8855F',  # luvas
    'P': '#4A4750', 'p': '#35333B',                  # calça risca de giz
    'O': '#2A211C', 'o': '#140F0C', 'Q': '#5A463A',  # sapatos
    'V': '#8B5A2B', 'v': '#5C3A1C', 'u': '#B57E45',  # bengala de madeira
    'C': COR_CASACO, 'c': escurecer(COR_CASACO, 0.6), 'k': misturar(COR_CASACO, BRILHO_VELUDO, 0.28),
    'H': COR_CHAPEU, 'h': escurecer(COR_CHAPEU, 0.6), 'j': misturar(COR_CHAPEU, BRILHO_VELUDO, 0.3),
}

# ---------------------------------------------------------------- primitivas
def blank(): return [['.'] * W for _ in range(H)]
def P(g, x, y, c):
    x += OX; y += OY
    if 0 <= x < W and 0 <= y < H: g[y][x] = c
def R(g, x0, y0, x1, y1, c):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1): P(g, x, y, c)

def contorno(g):
    out = copy.deepcopy(g)
    for y in range(H):
        for x in range(W):
            if g[y][x] != '.': continue
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                xx, yy = x + dx, y + dy
                if 0 <= xx < W and 0 <= yy < H and g[yy][xx] != '.':
                    out[y][x] = 'K'; break
    return out

# ---------------------------------------------------------------- corpo (pose "parado")
def body(g):
    pernas(g); tronco(g); braco_esq_pendurado(g); braco_dir_bengala(g)

def perna(g, lado, ergue=0):
    """Uma perna com sapato. lado 'esq' (x 14-18) ou 'dir' (x 21-25).
    ergue = px que o pé sobe (passo): a perna encurta por cima do sapato."""
    a, b, risca, sola = (14, 18, 15, 12) if lado == 'esq' else (21, 25, 24, 21)
    vinco = 18 if lado == 'esq' else 21
    R(g,a,53,b,60-ergue,'P'); R(g,vinco,53,vinco,60-ergue,'p')
    for y in range(54,61-ergue,2): P(g,risca,y,'p')
    y0 = 61 - ergue
    R(g,sola,y0,sola+6,y0+2,'O')
    Q0 = 13 if lado == 'esq' else 24
    R(g,Q0,y0,Q0+2,y0,'Q')
    R(g,sola,y0+2,sola+6,y0+2,'o')

def pernas(g, ergue_esq=0, ergue_dir=0):
    perna(g, 'esq', ergue_esq); perna(g, 'dir', ergue_dir)

def tronco(g):
    # coat body (velvet: smooth, sheen on left, shadow on right)
    for y in range(37,53):
        x0,x1=(12,27) if y<47 else (11,28)
        R(g,x0,y,x1,y,'C')
        P(g,x0+1,y,'k'); P(g,x1,y,'c'); P(g,x1-1,y,'c')
    R(g,19,37,20,52,'c'); R(g,18,37,18,52,'k'); R(g,11,52,28,52,'c')
    R(g,13,45,16,45,'c'); R(g,23,45,26,45,'c'); R(g,14,44,15,44,'k')
    for y in (39,43,48): P(g,17,y,'G'); P(g,22,y,'G'); P(g,17,y+1,'g'); P(g,22,y+1,'g')
    # neck, collar, scarf
    R(g,18,22,21,23,'F'); R(g,18,23,21,23,'X'); R(g,21,22,21,23,'f')
    R(g,15,24,24,25,'Y'); R(g,16,25,17,26,'Y'); R(g,22,25,23,26,'Y'); P(g,15,25,'y'); P(g,24,25,'y')
    R(g,17,23,17,23,'Y'); R(g,22,23,22,23,'y')
    R(g,18,25,21,27,'S'); R(g,18,26,21,26,'s')
    # cape
    rows={24:(13,14),25:(11,15),26:(10,16),27:(9,17),28:(9,17)}
    for y in range(24,37):
        a,b=rows.get(y,(8,17))
        R(g,a,y,b,y,'C'); R(g,39-b,y,39-a,y,'C')
    R(g,10,25,15,25,'k'); R(g,24,25,29,25,'k'); R(g,9,26,11,27,'k'); R(g,13,24,14,24,'k')
    for x in (12,16):
        for y in range(30,36): P(g,x,y,'c'); P(g,x-1,y,'k')
    for x in (25,29):
        for y in range(30,36): P(g,x,y,'c')
    R(g,30,27,31,35,'c'); R(g,8,36,17,36,'c'); R(g,22,36,31,36,'c')
    # coat front under cape
    for y in range(26,37): R(g,18,y,21,y,'C')
    R(g,19,33,20,36,'c'); P(g,17,34,'G'); P(g,22,34,'G')
    R(g,19,28,20,32,'S'); R(g,18,29,18,31,'s'); R(g,21,29,21,31,'s'); R(g,19,28,20,28,'s')
    R(g,17,26,17,36,'k'); R(g,22,26,22,36,'c')

def braco_esq_pendurado(g, dy=0):
    # left arm hanging (dy: balanço ao andar, a mão sobe/desce)
    R(g,9,37,11,44+dy,'C'); R(g,9,37,9,44+dy,'k'); R(g,11,37,11,44+dy,'c'); P(g,10,41,'c')
    R(g,9,45+dy,11,45+dy,'Y')
    R(g,9,46+dy,11,47+dy,'D'); P(g,12,46+dy,'D'); R(g,9,48+dy,11,48+dy,'d'); R(g,10,49+dy,11,49+dy,'d'); P(g,9,46+dy,'e')

def braco_dir_bengala(g, ergue=0):
    """Braço direito na bengala. ergue = px que bengala e mão sobem (ao andar)."""
    # right arm resting on cane
    R(g,28,37,30,39,'C'); R(g,29,40,31,41,'C')
    for y in range(37,40): P(g,28,y,'c'); P(g,29,y,'k')
    P(g,29,40,'k'); P(g,31,40,'c'); P(g,31,41,'c'); P(g,30,39,'c')
    e = ergue
    if e: R(g,29,42-e,31,41,'C')  # punho sobe: manga cobre o espaço
    R(g,29,42-e,31,42-e,'Y'); P(g,31,42-e,'y')
    # cane crook + shaft
    for (x,y,c) in [(32,41,'V'),(32,42,'V'),(33,40,'u'),(34,40,'V'),(35,41,'V'),(35,42,'v')]: P(g,x,y-e,c)
    R(g,32,46-e,32,61-e,'V'); R(g,33,46-e,33,61-e,'v')
    for y in (49,55): P(g,32,y-e,'u')
    R(g,32,62-e,33,62-e,'G'); R(g,32,63-e,33,63-e,'g')
    # gloved hand gripping
    R(g,30,43-e,33,44-e,'D'); R(g,29,44-e,29,44-e,'D'); R(g,30,45-e,33,45-e,'d'); P(g,30,43-e,'e'); P(g,31,43-e,'e')
    P(g,32,44-e,'d')

def head(g):
    # low deerstalker
    R(g,18,6,21,6,'h'); P(g,19,6,'j')
    R(g,16,7,23,7,'H'); R(g,15,8,24,8,'H'); R(g,14,9,25,9,'H')
    R(g,16,7,18,7,'j'); R(g,15,8,17,8,'j'); R(g,19,7,19,9,'h'); R(g,23,8,25,9,'h'); R(g,22,7,23,7,'h')
    P(g,13,9,'H'); P(g,26,9,'h')
    R(g,12,10,27,10,'h'); R(g,13,11,26,11,'H'); R(g,14,11,19,11,'j')
    # face: previous proportion, slimmer jaw
    for y in range(12,23):
        a,b=14,25
        if y in (19,20): a,b=15,24
        if y==21: a,b=16,23
        if y==22: a,b=17,22
        R(g,a,y,b,y,'F')
    R(g,15,12,24,12,'f'); R(g,14,12,14,14,'N'); R(g,25,12,25,14,'N'); P(g,15,12,'n'); P(g,24,12,'n')
    R(g,24,15,25,18,'f'); R(g,23,19,24,20,'f'); R(g,22,21,23,21,'f'); R(g,17,22,22,22,'f')
    P(g,15,19,'f'); P(g,16,21,'f')
    R(g,13,14,13,16,'F'); P(g,13,15,'f'); R(g,26,14,26,16,'f'); P(g,26,15,'X')
    P(g,20,15,'f'); P(g,20,16,'f'); P(g,20,17,'f'); P(g,19,18,'X'); P(g,20,18,'X'); P(g,21,18,'f')
    P(g,16,17,'f'); P(g,23,17,'f')
    R(g,19,21,20,21,'f')

# ---------------------------------------------------------------- rosto
# Caixa do rosto em coordenadas de desenho: x 14-25, y 11-22 (12x12)
CAIXA = (14, 11, 12, 12)

def _pts(g, pts, c):
    for x, y in pts: P(g, x, y, c)

SOBRANCELHAS = {
    'neutra':    lambda g: _pts(g, [(16,13),(17,13),(18,13),(21,13),(22,13),(23,13)], 'N'),
    'pensativa': lambda g: _pts(g, [(16,12),(17,12),(18,13),(21,14),(22,13),(23,13)], 'N'),
    'cetica':    lambda g: _pts(g, [(16,13),(17,13),(18,14),(21,14),(22,13),(23,13)], 'N'),
    'alta':      lambda g: _pts(g, [(16,12),(17,12),(18,12),(21,12),(22,12),(23,12)], 'N'),
    'confiante': lambda g: _pts(g, [(16,13),(17,13),(18,13),(21,12),(22,12),(23,13)], 'N'),
    'brava':     lambda g: (_pts(g, [(16,12),(17,13),(18,14),(21,14),(22,13),(23,12)], 'N'),
                            _pts(g, [(19,13),(20,13)], 'f')),
}

def _olho(g, x0, s, y=15):
    for i, c in enumerate(s):
        if c != ' ': P(g, x0 + i, y, c)

OLHOS = {
    'aberto':     lambda g: (_olho(g, 16, 'WEW'), _olho(g, 21, 'WEW')),
    'lado':       lambda g: (_olho(g, 16, 'WWE'), _olho(g, 21, 'WWE')),
    'semicerrado':lambda g: (_olho(g, 16, 'NEN'), _olho(g, 21, 'NEN')),
    'arregalado': lambda g: (_olho(g, 16, 'WWW', 14), _olho(g, 21, 'WWW', 14), _olho(g, 16, 'WEW'), _olho(g, 21, 'WEW')),
    'fechado':    lambda g: (_olho(g, 16, 'NNN'), _olho(g, 21, 'NNN')),
}

def _boca(*ops):
    def f(g):
        for op in ops: op(g)
    return f

BOCAS = {
    # bocas de expressão
    'repouso':      _boca(lambda g: R(g,18,20,21,20,'L')),
    'sorriso_lado': _boca(lambda g: R(g,18,20,20,20,'L'), lambda g: P(g,21,19,'L'), lambda g: P(g,22,19,'f')),
    'pensativo':    _boca(lambda g: R(g,20,20,21,20,'L'), lambda g: P(g,19,20,'f'), lambda g: P(g,22,19,'f')),
    'cetica':       _boca(lambda g: R(g,18,20,20,20,'L'), lambda g: P(g,21,19,'L')),
    'franzida':     _boca(lambda g: R(g,19,20,20,20,'L'), lambda g: P(g,18,21,'L'), lambda g: P(g,21,21,'L')),
    # bocas de fala (leitura labial)
    'fechada':      _boca(lambda g: R(g,17,20,22,20,'L')),
    'leve':         _boca(lambda g: R(g,18,20,21,20,'L'), lambda g: R(g,19,20,20,20,'M')),
    'aberta':       _boca(lambda g: R(g,18,20,21,20,'L'), lambda g: R(g,19,20,20,20,'M'), lambda g: R(g,19,21,20,21,'L')),
    'larga':        _boca(lambda g: R(g,17,20,22,20,'L'), lambda g: R(g,18,20,21,20,'M'),
                          lambda g: R(g,18,21,21,21,'L'), lambda g: R(g,19,21,20,21,'M'), lambda g: R(g,19,22,20,22,'L')),
    'o':            _boca(lambda g: R(g,19,20,20,21,'M'), lambda g: _pts(g,[(18,20),(21,20),(18,21),(21,21)],'L')),
    'u':            _boca(lambda g: R(g,19,20,20,20,'M'), lambda g: _pts(g,[(18,20),(21,20)],'L')),
    'f':            _boca(lambda g: R(g,18,20,21,20,'L'), lambda g: R(g,19,20,20,20,'Y')),
}

EXPRESSOES = {
    'neutro':      {'sobrancelhas': 'neutra',    'olhos': 'aberto',      'boca': 'repouso'},
    'pensativo':   {'sobrancelhas': 'pensativa', 'olhos': 'lado',        'boca': 'pensativo'},
    'desconfiado': {'sobrancelhas': 'cetica',    'olhos': 'semicerrado', 'boca': 'cetica'},
    'surpreso':    {'sobrancelhas': 'alta',      'olhos': 'arregalado',  'boca': 'o'},
    'confiante':   {'sobrancelhas': 'confiante', 'olhos': 'aberto',      'boca': 'sorriso_lado'},
    'irritado':    {'sobrancelhas': 'brava',     'olhos': 'aberto',      'boca': 'franzida'},
}

# Formas do Rhubarb Lip Sync -> bocas do kit (X = repouso: usa a boca da expressão)
RHUBARB = {'A': 'fechada', 'B': 'leve', 'C': 'aberta', 'D': 'larga',
           'E': 'o', 'F': 'u', 'G': 'f', 'H': 'aberta', 'X': None}

# ---------------------------------------------------------------- poses
def pose_parado():
    """Apoiado na bengala. Quadro 0 = base, quadro 1 = respira (tronco desce 1 px)."""
    g = blank(); body(g); head(g)
    base = contorno(g)
    n = blank()
    for y in range(H):
        for x in range(W):
            # pernas e bengala ficam paradas; o resto desce 1 px
            n[y][x] = g[y][x] if (y >= 53 + OY or x >= 32 + OX) else (g[y - 1][x] if y >= 1 else '.')
    resp = contorno(n)
    return {
        'quadros': [base, resp],
        'deslocamento_rosto': [[0, 0], [0, 1]],
        # ciclo em passos de sprite (12 fps): ~1 s base, ~1 s respirando
        'ciclo': [0] * 12 + [1] * 12,
    }

def _deslocar(g, dy):
    """Copia da grade deslocada dy px para baixo."""
    n = blank()
    for y in range(H):
        if 0 <= y - dy < H: n[y] = list(g[y - dy])
    return n

def _sobrepor(base, topo):
    for y in range(H):
        for x in range(W):
            if topo[y][x] != '.': base[y][x] = topo[y][x]
    return base

def pose_andando():
    """Caminhada de frente (entra na cena pelo lado), 4 quadros a 12 fps.
    0 e 2 = contato (tronco desce 1 px); 1 = pé esquerdo no ar e bengala erguida;
    3 = pé direito no ar. O braço solto balança 1 px."""
    passos = [  # (desce tronco, ergue pé esq, ergue pé dir, balanço braço, ergue bengala)
        (1, 0, 0, 0, 0),
        (0, 2, 0, -1, 2),
        (1, 0, 0, 0, 0),
        (0, 0, 2, 1, 0),
    ]
    quadros, rosto = [], []
    for desce, pe_e, pe_d, braco, bengala in passos:
        cima = blank(); tronco(cima); braco_esq_pendurado(cima, braco); braco_dir_bengala(cima, bengala); head(cima)
        g = blank(); pernas(g, pe_e, pe_d)
        _sobrepor(g, _deslocar(cima, desce))
        quadros.append(contorno(g)); rosto.append([0, desce])
    return {'quadros': quadros, 'deslocamento_rosto': rosto, 'ciclo': [0, 0, 1, 1, 2, 2, 3, 3]}

# Braço esquerdo (lado esquerdo da tela) gesticulando. O antebraço sai por baixo da capa.
def braco_apontando(g):
    """Braço estendido na horizontal, indicador apontando para a esquerda."""
    R(g,4,33,9,35,'C'); R(g,4,33,8,33,'k'); R(g,4,35,9,35,'c')
    R(g,3,33,3,35,'Y'); P(g,3,35,'y')
    R(g,1,34,2,35,'D'); P(g,0,34,'D'); P(g,2,33,'e'); R(g,1,35,2,35,'d')

def braco_erguido(g):
    """Braço erguido na diagonal, indicador para cima (mostrando o alto do quadro)."""
    for i in range(5):
        R(g,6-i,31-i,8-i,33-i,'C')
        P(g,6-i,31-i,'k'); P(g,8-i,33-i,'c')
    R(g,1,26,3,26,'Y'); P(g,3,26,'y')
    R(g,1,24,3,25,'D'); P(g,1,23,'D'); P(g,1,22,'D'); P(g,1,24,'e'); R(g,3,24,3,25,'d')

def braco_mao_aberta(g):
    """Antebraço para a frente, palma aberta para cima: gesto de explicar."""
    R(g,6,37,10,39,'C'); R(g,6,37,10,37,'k'); R(g,6,39,10,39,'c')
    R(g,5,37,5,39,'Y'); P(g,5,39,'y')
    R(g,2,38,4,39,'D'); P(g,1,37,'D'); P(g,2,37,'e'); P(g,4,37,'D'); R(g,2,39,4,39,'d')

def pose_explicando():
    """Apoiado na bengala, gesticulando com o braço livre.
    Quadros: 0 mão aberta, 1 apontando, 2 erguido; tronco parado."""
    quadros = []
    for braco in (braco_mao_aberta, braco_apontando, braco_erguido):
        g = blank(); pernas(g); tronco(g); braco_dir_bengala(g); braco(g); head(g)
        quadros.append(contorno(g))
    return {
        'quadros': quadros,
        'deslocamento_rosto': [[0, 0]] * 3,
        # ~3 s de gesto a 12 fps: abre a mão, aponta, ergue, aponta, abre
        'ciclo': [0] * 8 + [1] * 8 + [2] * 8 + [1] * 6 + [0] * 6,
    }

# Para criar uma pose nova: escreva pose_<nome>() devolvendo o mesmo formato
# e registre aqui. O rosto continua vindo das camadas de rosto.
POSES = {
    'parado': pose_parado,
    'andando': pose_andando,
    'explicando': pose_explicando,
}

# ---------------------------------------------------------------- exportação
def para_imagem(grade, recorte=None):
    x0, y0, w, h = recorte if recorte else (0, 0, W, H)
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    px = im.load()
    for y in range(h):
        for x in range(w):
            c = grade[y0 + y][x0 + x]
            if c != '.': px[x, y] = _hex(PALETA[c]) + (255,)
    return im

def folha(imagens):
    w, h = imagens[0].size
    out = Image.new('RGBA', (w * len(imagens), h), (0, 0, 0, 0))
    for i, im in enumerate(imagens): out.paste(im, (i * w, 0))
    return out

def variantes(desenhos):
    cx, cy, cw, ch = CAIXA
    rec = (cx + OX, cy + OY, cw, ch)
    ims = []
    for nome, fn in desenhos.items():
        g = blank(); fn(g); ims.append(para_imagem(g, rec))
    return ims

def exportar(escala_previa=0):
    os.makedirs(SAIDA, exist_ok=True)
    rig = {
        'base': 'assets/sprites/',
        'grade': {'w': W, 'h': H},
        'poses': {},
        'rosto': {'caixa': {'x': CAIXA[0] + OX, 'y': CAIXA[1] + OY, 'w': CAIXA[2], 'h': CAIXA[3]}, 'partes': {}},
        'expressoes': EXPRESSOES,
        'rhubarb': RHUBARB,
        'fps_sprite': 12,
    }
    for nome, fn in POSES.items():
        p = fn()
        arq = f'corpo_{nome}.png'
        folha([para_imagem(q) for q in p['quadros']]).save(os.path.join(SAIDA, arq))
        rig['poses'][nome] = {'folha': arq, 'quadros': len(p['quadros']),
                              'deslocamento_rosto': p['deslocamento_rosto'], 'ciclo': p['ciclo']}
    for parte, desenhos in (('sobrancelhas', SOBRANCELHAS), ('olhos', OLHOS), ('boca', BOCAS)):
        arq = f'rosto_{parte}.png'
        folha(variantes(desenhos)).save(os.path.join(SAIDA, arq))
        rig['rosto']['partes'][parte] = {'folha': arq, 'variantes': list(desenhos.keys())}
    with open(os.path.join(SAIDA, 'rig.json'), 'w', encoding='utf-8') as f:
        json.dump(rig, f, ensure_ascii=False, indent=2)
    with open(os.path.join(SAIDA, 'rig.js'), 'w', encoding='utf-8') as f:
        f.write('window.MASCOTE_RIG = ' + json.dumps(rig, ensure_ascii=False) + ';\n')
    if escala_previa:
        exportar_previas(escala_previa)
    print('Sprites geradas em', os.path.normpath(SAIDA))

def compor(pose='parado', quadro=0, expressao='neutro', olhos=None, boca=None):
    """Imagem completa (corpo + rosto) em tamanho nativo, útil para prévias e CapCut."""
    p = POSES[pose]()
    im = para_imagem(p['quadros'][quadro])
    dx, dy = p['deslocamento_rosto'][quadro]
    e = dict(EXPRESSOES[expressao])
    if olhos: e['olhos'] = olhos
    if boca: e['boca'] = boca
    for parte, tabela in (('sobrancelhas', SOBRANCELHAS), ('olhos', OLHOS), ('boca', BOCAS)):
        g = blank(); tabela[e[parte]](g)
        cx, cy, cw, ch = CAIXA
        camada = para_imagem(g, (cx + OX, cy + OY, cw, ch))
        im.alpha_composite(camada, (cx + OX + dx, cy + OY + dy))
    return im

def exportar_previas(escala):
    pasta = os.path.join(SAIDA, 'previas')
    os.makedirs(pasta, exist_ok=True)
    for nome in EXPRESSOES:
        im = compor(expressao=nome)
        im.resize((W * escala, H * escala), Image.NEAREST).save(os.path.join(pasta, f'{nome}.png'))
    print('Prévias ampliadas em', os.path.normpath(pasta))

if __name__ == '__main__':
    escala = 0
    if '--previas' in sys.argv:
        i = sys.argv.index('--previas')
        escala = int(sys.argv[i + 1]) if i + 1 < len(sys.argv) else 20
    exportar(escala)
