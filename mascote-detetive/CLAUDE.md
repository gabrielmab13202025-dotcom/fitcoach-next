# Mascote detetive — regras do projeto

Projeto de vídeos curtos (Instagram Reels e TikTok) com um mascote detetive em pixel art.
O personagem é gerado por código e os vídeos são cenas HTML renderizadas com HyperFrames.

## Estrutura
- `personagem/rig.py` — fonte única do personagem: paleta, corpo, poses e peças do rosto.
- `assets/sprites/` — saída gerada pelo rig (PNGs + `rig.js`/`rig.json`). Nunca editar à mão.
- `assets/mascote.js` — liga o rig a uma timeline GSAP (`Mascote.montar` e `Mascote.animar`).
- `assets/falas/` — tempos de boca vindos do Rhubarb Lip Sync, convertidos em `.js`.
- `assets/audio/` — narrações e trilhas.
- `index.html` — a cena do vídeo atual (composição raiz do HyperFrames).

## Identidade visual (não mudar sem pedido explícito)
- Detetive adulto de proporção realista, não fofo: cerca de 3,5 cabeças de altura.
- Sobretudo com capa inverness e chapéu deerstalker baixo, ambos em preto veludo
  (reflexo levemente arroxeado nas dobras), gravata vermelha, gola branca, luvas caramelo,
  calça cinza risca de giz e bengala de madeira com cabo curvo e ponteira dourada. Sem lupa, sem cachimbo.
- Rosto de 12 px de largura, maxilar afinando até o queixo, olhos de 3 px.
- Contorno automático de 1 px na cor `#0D0B0E`. Luz vindo da esquerda.
- Use só as cores da `PALETA` em `rig.py`. Cor nova entra na paleta, nunca solta no desenho.

## Regras de pixel art
- Grade de 44x68 px. Toda ampliação é por número inteiro e sem suavização
  (`image-rendering: pixelated`; no Pillow, `Image.NEAREST`).
- Corpo anima a 12 fps (`fps_sprite`), rosto a 24 fps (leitura labial). Vídeo final a 30 fps.
- Nunca rotacionar ou escalar partes do personagem em ângulos ou tamanhos quebrados:
  movimento novo é quadro novo desenhado no rig.

## Como adicionar coisas
- **Pose nova**: em `rig.py`, escrever `pose_<nome>()` que devolve `quadros`,
  `deslocamento_rosto` (onde a caixa do rosto fica em cada quadro) e `ciclo`;
  registrar em `POSES`. Reaproveite `head()` e as partes de `body()`; refaça só braços,
  pernas ou bengala. O rosto continua vindo das camadas de rosto.
- **Expressão nova**: combine peças existentes em `EXPRESSOES`, ou desenhe uma variante
  nova em `SOBRANCELHAS`, `OLHOS` ou `BOCAS`, dentro da caixa do rosto (x 14-25, y 11-22).
- Depois de qualquer mudança: `python personagem/rig.py --previas 20` e confira as imagens
  em `assets/sprites/previas/` antes de usar numa cena.

## Cenas (HyperFrames)
- Formato vertical: `data-width="1080" data-height="1920"` na raiz.
- A raiz define `data-duration`; cada camada visível é um `.clip` com `data-start`,
  `data-duration` e `data-track-index` (mesma trilha não pode sobrepor).
- Uma única timeline GSAP pausada, registrada em `window.__timelines["main"]`.
- Sem `repeat: -1`, sem `setInterval`, sem `@keyframes` CSS para o personagem:
  o mascote é animado só via `Mascote.animar`, que gera `tl.set` determinísticos.
- Escala do mascote em cena: inteira (18 é o padrão; 18 x 68 = 1224 px de altura).
- Áudio sempre em elemento `<audio>` separado.
- Textos com a fonte Press Start 2P; contraste mínimo 4.5:1.

## Leitura labial
1. Áudio em `assets/audio/<nome>.wav`.
2. `rhubarb -f json -o assets/falas/<nome>.json assets/audio/<nome>.wav`
3. `python ferramentas/rhubarb_para_js.py assets/falas/<nome>.json`
4. Na cena: incluir `assets/falas/<nome>.js` e passar
   `falas: { inicio: <segundo em que o áudio começa>, cues: window.FALAS["<nome>"] }`.

## Fluxo de trabalho
- Roteiro primeiro: antes de escrever a cena, liste os momentos (tempo, expressão, fala, texto).
- `npx hyperframes preview` para conferir; `npx hyperframes render` para gerar o MP4.
- Cada vídeo novo pode começar copiando `index.html`; guarde vídeos prontos em `videos/<nome>/`.
