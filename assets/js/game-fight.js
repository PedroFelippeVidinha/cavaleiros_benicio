const jogo = $('#jogo');
const LARG = 800, ALT = 430, CHAO = 370;
const NIVEIS = {
  facil:   { nome: 'Fácil',   pensa: 42, ataca: .35, defende: .10, dano: .6 },
  medio:   { nome: 'Médio',   pensa: 26, ataca: .55, defende: .30, dano: .85 },
  dificil: { nome: 'Difícil', pensa: 15, ataca: .72, defende: .50, dano: 1 }
};
const GOLPES = {
  soco:  { total: 18, ativo: [5, 10], alcance: 62, dano: 6, empurra: 5 },
  chute: { total: 28, ativo: [9, 16], alcance: 74, dano: 10, empurra: 9 },
  cosmo: { total: 40 }
};
let nivel = 'facil', parar;
const ESTRELAS = Array.from({ length: 70 }, () => [Math.random() * LARG, Math.random() * 230, Math.random() * 1.6 + .4]);

function menu() {
  jogo.innerHTML = `<div class="linha">${Object.entries(NIVEIS).map(([k, n]) => `<button class="btn" data-nivel="${k}" aria-pressed="${k === nivel}">${n.nome}</button>`).join('')}</div>
    <p class="pergunta">Escolha seu lutador</p>
    <div class="herois">${Object.entries(HEROIS_2D).map(([k, h]) => `<button data-h="${k}"><canvas width="140" height="150" style="width:100%"></canvas>${h.nome}</button>`).join('')}</div>
    <p class="dica">Teclado: setas andam e pulam, ↓ defende, J soco, K chute, L cosmo.</p>`;
  $$('[data-h]').forEach(b => {
    desenharBoneco($('canvas', b).getContext('2d'), HEROIS_2D[b.dataset.h], { x: 68, y: 142, escala: 1.2, brilho: .35 });
    b.onclick = () => lutar(b.dataset.h);
  });
  $$('[data-nivel]').forEach(b => b.onclick = () => { nivel = b.dataset.nivel; menu(); });
}

const lutador = (h, x, dir) => ({ h, x, y: CHAO, vx: 0, vy: 0, dir, vida: 100, cosmo: 0, golpe: null, quadro: 0, acertou: false, tonto: 0, defende: false, anda: 0 });

function lutar(escolha) {
  const eu0 = HEROIS_2D[escolha], rival0 = HEROIS_2D[sortear(Object.keys(HEROIS_2D).filter(k => k !== escolha))];
  const ia = NIVEIS[nivel];
  let eu, rival, tiros, faiscas, t = 0, relogio, pausa, aviso, vitorias = [0, 0], round = 1, encerrando = false, plano = {}, pensar = 0;

  jogo.innerHTML = '';
  const c = criarTela(jogo, LARG, ALT);
  Controles.botoes(jogo, [['esq', '◀', 'Andar para a esquerda'], ['dir', '▶', 'Andar para a direita'], ['pular', '▲', 'Pular']],
    [['defender', '🛡️', 'Defender'], ['soco', '👊', 'Soco'], ['chute', '🦵', 'Chute'], ['cosmo', '✨', 'Golpe de cosmo']]);
  jogo.insertAdjacentHTML('beforeend', '<p class="dica">A barra azul enche quando você luta. Na metade, ✨ já solta o golpe especial!</p>');

  function novoRound() {
    eu = lutador(eu0, 220, 1); rival = lutador(rival0, 580, -1);
    tiros = []; faiscas = []; relogio = 60 * 60; pausa = 80; aviso = `Round ${round}`; encerrando = false; plano = {};
  }

  function comandar(f, cmd, outro) {
    if (f.tonto > 0) { f.tonto--; f.defende = false; return; }
    const noChao = f.y >= CHAO;
    if (f.golpe) return;
    f.dir = outro.x > f.x ? 1 : -1;
    f.defende = Boolean(cmd.defender) && noChao;
    f.anda = f.defende ? 0 : (cmd.dir ? 1 : 0) - (cmd.esq ? 1 : 0);
    if (noChao) f.vx = f.anda * 4; else f.vx = f.vx * .98 + f.anda * .12;
    if (f.defende) return;
    if (cmd.pular && noChao) f.vy = -13.5;
    const g = cmd.cosmo && f.cosmo >= 50 ? 'cosmo' : cmd.chute ? 'chute' : cmd.soco ? 'soco' : null;
    if (g) { f.golpe = g; f.quadro = 0; f.acertou = false; if (g === 'cosmo') f.cosmo -= 50; }
  }

  function ferir(alvo, quem, dano, empurra) {
    if (quem === rival) dano *= ia.dano;
    if (alvo.defende) { dano *= .2; empurra *= .5; } else { alvo.tonto = 14; alvo.golpe = null; }
    alvo.vida = Math.max(0, alvo.vida - dano);
    alvo.vx = quem.dir * empurra;
    quem.cosmo = Math.min(100, quem.cosmo + 12);
    alvo.cosmo = Math.min(100, alvo.cosmo + 7);
    for (let i = 0; i < 10; i++) faiscas.push({ x: alvo.x, y: alvo.y - 60, vx: (Math.random() - .5) * 9, vy: (Math.random() - .7) * 8, v: 22, cor: alvo.defende ? '#9fd0ff' : quem.h.cosmo });
  }

  function mover(f, outro) {
    if (f.golpe) {
      const g = GOLPES[f.golpe];
      f.quadro++;
      if (f.y >= CHAO) f.vx *= .8;
      if (f.golpe === 'cosmo' && f.quadro === 16) tiros.push({ x: f.x + f.dir * 45, y: f.y - 60, dir: f.dir, dono: f });
      if (g.ativo && !f.acertou && f.quadro >= g.ativo[0] && f.quadro <= g.ativo[1]) {
        const dist = (outro.x - f.x) * f.dir;
        if (dist > -10 && dist < g.alcance && Math.abs(outro.y - f.y) < 70) { f.acertou = true; ferir(outro, f, g.dano, g.empurra); }
      }
      if (f.quadro >= g.total) f.golpe = null;
    }
    if (f.tonto || f.defende) f.vx *= .85;
    f.vy += .65;
    f.x = Math.max(35, Math.min(LARG - 35, f.x + f.vx));
    f.y = Math.min(CHAO, f.y + f.vy);
    if (f.y >= CHAO) f.vy = 0;
  }

  function cerebro() {
    if (--pensar <= 0) {
      pensar = ia.pensa + entre(0, 14);
      const dist = Math.abs(eu.x - rival.x), frente = eu.x > rival.x ? 'dir' : 'esq', tras = frente === 'dir' ? 'esq' : 'dir';
      plano = {};
      const perigo = eu.golpe || tiros.some(z => z.dono === eu);
      if (perigo && Math.random() < ia.defende) plano.defender = true;
      else if (rival.cosmo >= 50 && dist > 130 && Math.random() < ia.ataca) plano.cosmo = true;
      else if (dist < 70 && Math.random() < ia.ataca) plano[Math.random() < .55 ? 'soco' : 'chute'] = true;
      else if (dist > 65) { plano[frente] = true; if (Math.random() < .12) plano.pular = true; }
      else if (Math.random() < .4) plano[tras] = true;
    }
    const agora = plano;
    plano = { esq: plano.esq, dir: plano.dir, defender: plano.defender }; // golpes valem por um quadro
    return agora;
  }

  function atualizar() {
    t++;
    faiscas.forEach(f => { f.x += f.vx; f.y += f.vy; f.vy += .3; f.v--; });
    faiscas = faiscas.filter(f => f.v > 0);
    if (pausa > 0) {
      pausa--;
      if (pausa === 0) { if (encerrando) return fimDoRound(); aviso = ''; }
      if (!encerrando) return;
      [eu, rival].forEach(f => { f.golpe = null; f.defende = false; f.anda = 0; f.vx *= .85; });
      mover(eu, rival); mover(rival, eu);
      return;
    }
    const s = a => Controles.segura(a), p = a => Controles.pegar(a);
    comandar(eu, { esq: s('esq'), dir: s('dir'), defender: s('defender'), pular: p('pular'), soco: p('soco'), chute: p('chute'), cosmo: p('cosmo') }, rival);
    comandar(rival, cerebro(), eu);
    mover(eu, rival); mover(rival, eu);
    // não atravessar o outro quando os dois estão no chão
    const d = rival.x - eu.x;
    if (Math.abs(d) < 42 && Math.abs(rival.y - eu.y) < 60) { const k = (42 - Math.abs(d)) / 2 * (d < 0 ? -1 : 1); eu.x = Math.max(35, Math.min(LARG - 35, eu.x - k)); rival.x = Math.max(35, Math.min(LARG - 35, rival.x + k)); }
    tiros = tiros.filter(z => {
      z.x += z.dir * 8.5;
      const alvo = z.dono === eu ? rival : eu;
      if (Math.abs(z.x - alvo.x) < 32 && Math.abs(z.y - (alvo.y - 55)) < 58) { ferir(alvo, z.dono, 20, 12); return false; }
      return z.x > -40 && z.x < LARG + 40;
    });
    relogio--;
    if (!eu.vida || !rival.vida || relogio <= 0) {
      encerrando = true; pausa = 110;
      const v = eu.vida === rival.vida ? -1 : eu.vida > rival.vida ? 0 : 1;
      if (v >= 0) vitorias[v]++;
      aviso = v === -1 ? 'Empate!' : v === 0 ? 'Você venceu o round!' : `${rival.h.nome} venceu o round`;
    }
  }
  function fimDoRound() {
    if (Math.max(...vitorias) < 2) { round++; novoRound(); return; }
    parar();
    const ganhou = vitorias[0] === 2;
    const pontos = ganhou ? { facil: 100, medio: 150, dificil: 200 }[nivel] : 30;
    addGameScore('luta', pontos);
    telaFinal(jogo, { icone: ganhou ? '🏆' : '💫', titulo: ganhou ? `${eu.h.nome} venceu!` : 'Foi uma grande luta!', texto: `${pontos} pontos.`, aoClicar: menu });
  }

  function pose(f) {
    if (encerrando && !f.vida) return 'caido';
    if (f.golpe) return f.golpe;
    if (f.y < CHAO) return 'pular';
    if (f.defende) return 'defender';
    return f.anda ? 'andar' : 'parado';
  }
  function barra(x, f, lado, venc) {
    c.fillStyle = '#0b0e2bcc'; c.fillRect(x, 18, 310, 22);
    const w = 306 * f.vida / 100;
    c.fillStyle = f.vida > 30 ? '#3ecf6e' : '#ff5a5a'; c.fillRect(lado ? x + 308 - w : x + 2, 20, w, 18);
    const k = 200 * f.cosmo / 100;
    c.fillStyle = '#0b0e2bcc'; c.fillRect(lado ? x + 110 : x, 44, 200, 9);
    c.fillStyle = f.cosmo >= 50 ? '#7fe0ff' : '#3a78c9'; c.fillRect(lado ? x + 310 - k : x, 44, k, 9);
    c.fillStyle = '#fff'; c.font = 'bold 16px system-ui'; c.textAlign = lado ? 'right' : 'left';
    c.fillText(f.h.nome + ' ' + '★'.repeat(venc), lado ? x + 310 : x, 71);
  }
  function desenhar() {
    const g = c.createLinearGradient(0, 0, 0, ALT);
    g.addColorStop(0, '#10124a'); g.addColorStop(.7, '#6b3a86'); g.addColorStop(1, '#d9825a');
    c.fillStyle = g; c.fillRect(0, 0, LARG, ALT);
    c.fillStyle = '#fff'; ESTRELAS.forEach(([x, y, r]) => { c.globalAlpha = .5 + Math.sin(t * .04 + x) * .4; c.fillRect(x, y, r, r); }); c.globalAlpha = 1;
    // templo ao fundo
    c.fillStyle = '#3a2a66'; c.beginPath(); c.moveTo(230, 180); c.lineTo(400, 115); c.lineTo(570, 180); c.fill();
    c.fillRect(240, 180, 320, 16); for (let i = 0; i < 6; i++) c.fillRect(255 + i * 55, 196, 20, 130);
    c.fillStyle = '#8c7aa8'; c.fillRect(0, 326, LARG, ALT); c.fillStyle = '#b3a2c9'; c.fillRect(0, 326, LARG, 7);
    c.strokeStyle = '#75648f'; c.lineWidth = 2; for (let i = -2; i < 12; i++) { c.beginPath(); c.moveTo(i * 90, ALT); c.lineTo(200 + i * 45, 333); c.stroke(); }
    [rival, eu].forEach(f => {
      c.fillStyle = '#0004'; c.beginPath(); c.ellipse(f.x, CHAO + 3, 28, 7, 0, 0, 7); c.fill();
      desenharBoneco(c, f.h, { x: f.x + (f.tonto ? Math.sin(t * 2) * 2 : 0), y: f.y, dir: f.dir, pose: pose(f), t, escala: 1.15, brilho: f.golpe === 'cosmo' ? .95 : f.cosmo >= 50 ? .35 : 0 });
    });
    tiros.forEach(z => {
      const r = c.createRadialGradient(z.x, z.y, 3, z.x, z.y, 32);
      r.addColorStop(0, '#fff'); r.addColorStop(.4, z.dono.h.cosmo); r.addColorStop(1, 'transparent');
      c.fillStyle = r; c.fillRect(z.x - 34, z.y - 34, 68, 68);
      c.fillStyle = z.dono.h.cosmo; for (let i = 1; i < 6; i++) { c.globalAlpha = 1 - i / 6; c.beginPath(); c.arc(z.x - z.dir * i * 15, z.y + Math.sin(t + i * 2) * 12, 6 - i * .7, 0, 7); c.fill(); } c.globalAlpha = 1;
    });
    faiscas.forEach(f => { c.globalAlpha = f.v / 22; c.fillStyle = f.cor; c.fillRect(f.x, f.y, 5, 5); }); c.globalAlpha = 1;
    barra(20, eu, false, vitorias[0]); barra(470, rival, true, vitorias[1]);
    c.textAlign = 'center'; c.fillStyle = '#ffc93c'; c.font = 'bold 26px system-ui'; c.fillText(Math.max(0, Math.ceil(relogio / 60)), 400, 39);
    const texto = aviso || (eu.golpe === 'cosmo' ? eu.h.golpe + '!' : rival.golpe === 'cosmo' ? rival.h.golpe + '!' : '');
    if (texto) { c.font = 'bold 36px Cinzel, Georgia, serif'; c.lineWidth = 7; c.strokeStyle = '#10124a'; c.strokeText(texto, 400, 150); c.fillStyle = '#fff'; c.fillText(texto, 400, 150); }
  }
  novoRound();
  parar = rodar(atualizar, desenhar);
}
menu();
