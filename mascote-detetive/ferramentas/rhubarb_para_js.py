#!/usr/bin/env python3
"""
Converte a saída JSON do Rhubarb Lip Sync em um arquivo JS que a cena carrega.

Uso:
  rhubarb -f json -o assets/falas/fala1.json assets/audio/fala1.wav
  python ferramentas/rhubarb_para_js.py assets/falas/fala1.json

Gera assets/falas/fala1.js com: window.FALAS["fala1"] = [{start, end, value}, ...]
"""
import json, os, sys

if len(sys.argv) < 2:
    sys.exit(__doc__)
origem = sys.argv[1]
nome = os.path.splitext(os.path.basename(origem))[0]
with open(origem, encoding='utf-8') as f:
    dados = json.load(f)
cues = [{'start': c['start'], 'end': c['end'], 'value': c['value']} for c in dados['mouthCues']]
destino = os.path.splitext(origem)[0] + '.js'
with open(destino, 'w', encoding='utf-8') as f:
    f.write('window.FALAS = window.FALAS || {};\n')
    f.write(f'window.FALAS[{json.dumps(nome)}] = {json.dumps(cues)};\n')
print(f'{len(cues)} formas de boca -> {destino}')
