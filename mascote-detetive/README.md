# Kit do mascote detetive

Kit para criar vídeos animados do mascote com o Claude Code e o HyperFrames.

## Instalação (uma vez)
1. Node.js 22 ou superior, FFmpeg e Python 3 com Pillow (`pip install pillow`).
2. Abra esta pasta no Claude Code e instale as skills do HyperFrames:
   `npx skills add heygen-com/hyperframes`
3. Para leitura labial, instale o Rhubarb Lip Sync (github.com/DanielSWolf/rhubarb-lip-sync)
   e deixe o comando `rhubarb` no PATH.
4. Confira o ambiente: `npx hyperframes doctor`

## Testar a cena de exemplo
- `npx hyperframes preview` abre a prévia no navegador.
- `npx hyperframes render` gera o MP4.

A cena de exemplo tem 8 segundos: o mascote entra, pensa, "fala" com bocas de
demonstração (sem áudio), se surpreende e termina confiante.

## Pedindo vídeos ao Claude
Descreva o roteiro com tempos, expressões e falas. Exemplo:

> Crie um vídeo de 15 s: o detetive aparece desconfiado, diz a narração de
> assets/audio/caso1.wav a partir de 1 s, fica surpreso no 9 s e termina confiante
> com o texto "[SEU TEXTO]" no topo.

O arquivo CLAUDE.md já passa ao Claude as regras de estilo e de animação.

## Partes do rig
- Poses: `parado` (apoiado na bengala, com respiração), `andando` (caminhada de frente,
  4 quadros, para entrar na cena pelo lado) e `explicando` (gesticula com o braço livre:
  mão aberta, apontando, erguido). O ciclo de cada pose começa quando ela entra.

## Vídeos prontos
- `videos/quadro-verde/`: teste de 12,5 s, o detetive entra andando e explica um
  quadro verde. Renderizar: `npx hyperframes render -c videos/quadro-verde/index.html`.
- O GSAP fica em `assets/vendor/gsap.min.js` para renderizar sem depender de CDN.
- Expressões: neutro, pensativo, desconfiado, surpreso, confiante, irritado.
- Bocas de fala: fechada, leve, aberta, larga, o, u, f.
- Olhos: aberto, lado, semicerrado, arregalado, fechado (piscada automática).
