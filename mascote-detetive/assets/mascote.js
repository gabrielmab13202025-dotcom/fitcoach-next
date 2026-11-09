/*
 * mascote.js — liga o rig do mascote (assets/sprites/rig.js) a uma timeline GSAP.
 *
 * Tudo é decidido em passos fixos (corpo a 12 fps, rosto a 24 fps) e escrito com tl.set(),
 * então a animação é determinística e "buscável": o HyperFrames pode pular
 * para qualquer instante e o quadro sai sempre igual. Nada de setInterval,
 * CSS @keyframes ou repeat: -1.
 *
 * Marcação esperada (estática, no HTML da cena):
 *   <div id="mascote" class="clip" data-start="0" data-duration="8" data-track-index="1">
 *     <div class="m-corpo"></div>
 *     <div class="m-rosto">
 *       <div class="m-sobrancelhas"></div><div class="m-olhos"></div><div class="m-boca"></div>
 *     </div>
 *   </div>
 */
(function () {
  const PARTES = ['sobrancelhas', 'olhos', 'boca'];

  function rig() {
    if (!window.MASCOTE_RIG) throw new Error('rig.js não carregado: inclua assets/sprites/rig.js antes de mascote.js');
    return window.MASCOTE_RIG;
  }

  // Valor vigente numa lista de marcações [{t, nome}] ordenada por t.
  function vigente(lista, t, padrao) {
    let v = padrao;
    for (const m of lista || []) if (m.t <= t + 1e-6) v = m.nome;
    return v;
  }

  // Instante em que a marcação vigente começou (0 se nenhuma ainda).
  function inicioVigente(lista, t) {
    let ini = 0;
    for (const m of lista || []) if (m.t <= t + 1e-6) ini = m.t;
    return ini;
  }

  // Piscadas determinísticas: lista explícita ou automáticas a cada ~3,4 s.
  function piscando(t, o, dur) {
    if (o.piscar === false) return false;
    const vezes = o.piscadas || (function () {
      const out = []; for (let s = 1.2; s < dur; s += 3.4) out.push(s); return out;
    })();
    return vezes.some((s) => t >= s && t < s + 0.13);
  }

  // Forma de boca falada no instante t (null = boca da expressão).
  function bocaFalada(t, o, R) {
    for (const f of [].concat(o.falas || [])) {
      const rel = t - (f.inicio || 0);
      for (const c of f.cues || []) {
        if (rel >= c.start && rel < c.end) return R.rhubarb[c.value] || null;
      }
    }
    return null;
  }

  function montar(el, escala) {
    const R = rig(), g = R.grade, b = R.rosto.caixa;
    el._escala = escala;
    Object.assign(el.style, { width: g.w * escala + 'px', height: g.h * escala + 'px' });
    if (!el.style.position) el.style.position = 'absolute';
    const corpo = el.querySelector('.m-corpo');
    Object.assign(corpo.style, {
      position: 'absolute', left: 0, top: 0, width: g.w * escala + 'px', height: g.h * escala + 'px',
      backgroundRepeat: 'no-repeat', imageRendering: 'pixelated',
    });
    const rosto = el.querySelector('.m-rosto');
    Object.assign(rosto.style, {
      position: 'absolute', left: b.x * escala + 'px', top: b.y * escala + 'px',
      width: b.w * escala + 'px', height: b.h * escala + 'px',
    });
    for (const p of PARTES) {
      const info = R.rosto.partes[p];
      Object.assign(rosto.querySelector('.m-' + p).style, {
        position: 'absolute', inset: 0,
        backgroundImage: 'url(' + R.base + info.folha + ')', backgroundRepeat: 'no-repeat',
        backgroundSize: info.variantes.length * b.w * escala + 'px ' + b.h * escala + 'px',
        imageRendering: 'pixelated',
      });
    }
    return el;
  }

  /*
   * animar(tl, el, opcoes)
   *   inicio      segundo da timeline em que o mascote começa (padrão 0)
   *   duracao     segundos (obrigatório)
   *   poses       [{t, nome}]  t relativo ao início; padrão parado
   *   expressoes  [{t, nome}]  nomes de rig.expressoes; padrão neutro
   *   olhos/boca/sobrancelhas  [{t, nome}] sobrescrevem a parte da expressão (opcional)
   *   falas       {inicio, cues} ou lista disso; cues no formato do Rhubarb
   *   piscadas    [segundos] ou false; padrão automático
   */
  function animar(tl, el, o) {
    const R = rig(), e = el._escala, b = R.rosto.caixa;
    // rosto (boca/olhos) amostrado a 24 fps para a leitura labial; corpo a 12 fps
    const fps = 24, fpsCorpo = R.fps_sprite;
    if (!e) throw new Error('chame Mascote.montar(el, escala) antes de animar');
    const inicio = o.inicio || 0, n = Math.round(o.duracao * fps);
    const corpo = el.querySelector('.m-corpo'), rosto = el.querySelector('.m-rosto');
    const camadas = Object.fromEntries(PARTES.map((p) => [p, rosto.querySelector('.m-' + p)]));
    const antes = {};

    for (let k = 0; k < n; k++) {
      const t = k / fps, T = inicio + t;
      const nomePose = vigente(o.poses, t, 'parado');
      const pose = R.poses[nomePose];
      if (!pose) throw new Error('pose inexistente: ' + nomePose);
      // o ciclo recomeça do quadro 0 sempre que a pose entra
      const tPose = t - inicioVigente(o.poses, t);
      const q = pose.ciclo[Math.floor(tPose * fpsCorpo + 1e-6) % pose.ciclo.length];
      const [dx, dy] = pose.deslocamento_rosto[q];

      const expr = R.expressoes[vigente(o.expressoes, t, 'neutro')];
      if (!expr) throw new Error('expressão inexistente: ' + vigente(o.expressoes, t, 'neutro'));
      const estado = {
        folha: nomePose,
        quadro: q,
        rosto: dx + ',' + dy,
        sobrancelhas: vigente(o.sobrancelhas, t, expr.sobrancelhas),
        olhos: piscando(t, o, o.duracao) ? 'fechado' : vigente(o.olhos, t, expr.olhos),
        boca: bocaFalada(t, o, R) || vigente(o.boca, t, expr.boca),
      };

      if (estado.folha !== antes.folha) {
        tl.set(corpo, {
          backgroundImage: 'url(' + R.base + pose.folha + ')',
          backgroundSize: pose.quadros * R.grade.w * e + 'px ' + R.grade.h * e + 'px',
        }, T);
      }
      if (estado.folha !== antes.folha || estado.quadro !== antes.quadro) {
        tl.set(corpo, { backgroundPosition: -q * R.grade.w * e + 'px 0px' }, T);
      }
      if (estado.rosto !== antes.rosto) tl.set(rosto, { x: dx * e, y: dy * e }, T);
      for (const p of PARTES) {
        if (estado[p] !== antes[p]) {
          const i = R.rosto.partes[p].variantes.indexOf(estado[p]);
          if (i < 0) throw new Error(p + ' inexistente: ' + estado[p]);
          tl.set(camadas[p], { backgroundPosition: -i * b.w * e + 'px 0px' }, T);
        }
      }
      Object.assign(antes, estado);
    }
    return tl;
  }

  window.Mascote = { montar, animar };
})();
