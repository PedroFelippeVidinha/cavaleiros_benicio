const jogo = $('#jogo');
const LARG = 800, ALT = 430, CHAO = 360;
// chao: trechos [início, fim]; plat: [x, y, largura]; inimigos: [x, distância que patrulha]; estrelas: [x, y]
const FASES = [
  { nome: 'Escadaria do Santuário', ceu: ['#274a9c', '#f2a25c'], fim: 2700,
    chao: [[0, 800], [900, 1500], [1610, 2850]],
    plat: [[420, 280, 130], [620, 220, 130], [1120, 275, 150], [1330, 215, 120], [1900, 280, 160], [2130, 220, 140]],
    inimigos: [[1050, 130], [1800, 150], [2300, 160]],
    estrelas: [[300, 320], [460, 240], [500, 240], [660, 180], [850, 240], [1170, 235], [1370, 175], [1555, 240], [1950, 240], [2180, 180], [2500, 320]] },
  { nome: 'Gelo de Asgard', ceu: ['#0f2a5c', '#9fe3ff'], fim: 3200, neve: true,
    chao: [[0, 600], [720, 1150], [1270, 1700], [1990, 2500], [2620, 3350]],
    plat: [[380, 280, 120], [900, 275, 130], [1070, 210, 120], [1450, 280, 120], [1760, 300, 170], [2150, 275, 150], [2330, 210, 120], [2800, 280, 140]],
    inimigos: [[480, 90], [850, 130], [1400, 170], [2100, 180], [2750, 170]],
    estrelas: [[250, 320], [420, 240], [660, 240], [940, 235], [1110, 170], [1210, 240], [1500, 240], [1810, 255], [1880, 255], [2200, 235], [2380, 170], [2560, 240], [2860, 240]] },
  { nome: 'Salão do Grande Mestre', ceu: ['#2a0f4a', '#b04a6e'], fim: 2900, chefe: true,
    chao: [[0, 500], [620, 1000], [1110, 1500], [1620, 3050]],
    plat: [[300, 280, 120], [720, 275, 120], [900, 210, 110], [1250, 280, 120], [1780, 280, 130], [2300, 270, 130], [2560, 270, 130]],
    inimigos: [[750, 110], [1250, 130], [1750, 160]],
    estrelas: [[340, 240], [560, 240], [760, 235], [940, 170], [1055, 240], [1300, 240], [1560, 240], [1830, 240], [2350, 230], [2610, 230]] }
];
let parar, heroi = 'seiya';

function menu() {
  jogo.innerHTML = `<p class="pergunta">Quem vai correr?</p>
    <div class="herois">${Object.entries(HEROIS_2D).map(([k, h]) => `<button data-h="${k}"><canvas width="140" height="150" style="width:100%"></canvas>${h.nome}</button>`).join('')}</div>
    <p class="dica">Teclado: setas andam, espaço pula, J solta o meteoro. Pule em cima dos soldados!</p>`;
  $$('[data-h]').forEach(b => {
    desenharBoneco($('canvas', b).getContext('2d'), HEROIS_2D[b.dataset.h], { x: 68, y: 142, escala: 1.2, brilho: .35 });
    b.onclick = () => { heroi = b.dataset.h; correr(0, 0); };
  });
}

function correr(numero, pontosAntes) {
  const f = FASES[numero], h = HEROIS_2D[heroi];
  const SOLDADO = { armadura: '#7a5a48', detalhe: '#c9a06a', cabelo: '#3a2a20', cosmo: '#fff' };
  const CHEFE = { armadura: '#ffc93c', detalhe: '#7a3cc9', cabelo: '#4b6bd0', cosmo: '#d07aff' };
  const p = { x: 80, y: CHAO, vx: 0, vy: 0, dir: 1, chao: true, coyote: 0, vidas: 5, imune: 0, tiro: 0 };
  const inimigos = f.inimigos.map(([x, d]) => ({ x, x0: x, d, dir: 1, vivo: true }));
  const estrelas = f.estrelas.map(([x, y]) => ({ x, y, pega: false }));
  const chefe = f.chefe ? { x: 2700, y: CHAO, vy: 0, dir: -1, vida: 6, imune: 0, t: 0 } : null;
  const solidos = [...f.chao.map(([a, b]) => ({ x: a, y: CHAO, l: b - a, terra: true })), ...f.plat.map(([x, y, l]) => ({ x, y, l }))];
  let tiros = [], maus = [], faiscas = [], camera = 0, t = 0, pontos = 0, seguro = 80, inicio = 110, terminou = 0;

  jogo.innerHTML = '';
  const c = criarTela(jogo, LARG, ALT);
  Controles.botoes(jogo, [['esq', '◀', 'Esquerda'], ['dir', '▶', 'Direita']], [['soco', '☄️', 'Meteoro'], ['pular', '▲', 'Pular']]);

  const explodir = (x, y, cor) => { for (let i = 0; i < 12; i++) faiscas.push({ x, y, vx: (Math.random() - .5) * 8, vy: (Math.random() - .7) * 8, v: 24, cor }); };
  function machucar(queda) {
    if (p.imune && !queda) return;
    p.vidas--; p.imune = 90;
    explodir(p.x, p.y - 40, '#ff6a6a');
    if (p.vidas <= 0) { terminou = -60; return; }
    if (queda) Object.assign(p, { x: seguro, y: CHAO - 40, vx: 0, vy: 0 }); else { p.vy = -7; p.vx = -p.dir * 5; }
  }

  function atualizar() {
    t++;
    faiscas.forEach(z => { z.x += z.vx; z.y += z.vy; z.vy += .3; z.v--; });
    faiscas = faiscas.filter(z => z.v > 0);
    if (inicio) inicio--;
    if (terminou) {
      terminou += terminou > 0 ? -1 : 1;
      if (terminou === 0) return p.vidas > 0 ? proximaFase() : perdeu();
      return;
    }
    const anda = (Controles.segura('dir') ? 1 : 0) - (Controles.segura('esq') ? 1 : 0);
    p.vx += (anda * 4.8 - p.vx) * (p.chao ? .25 : .14);
    if (anda) p.dir = anda;
    p.coyote = p.chao ? 8 : Math.max(0, p.coyote - 1); // ainda pula um instante depois da beirada
    if (Controles.pegar('pular')) p.querPular = 8; else if (p.querPular) p.querPular--;
    if (p.querPular && p.coyote) { p.vy = -13.2; p.coyote = p.querPular = 0; p.chao = false; }
    if (p.vy < -5 && !Controles.segura('pular')) p.vy += .7; // toque curto, pulo curto
    if (p.tiro) p.tiro--;
    if (Controles.pegar('soco') && !p.tiro) { p.tiro = 24; tiros.push({ x: p.x + p.dir * 25, y: p.y - 48, dir: p.dir, v: 55 }); }

    const antesY = p.y;
    p.vy = Math.min(14, p.vy + .62);
    p.x = Math.max(20, Math.min(f.fim + 80, p.x + p.vx));
    p.y += p.vy;
    p.chao = false;
    if (p.vy >= 0) for (const s of solidos) {
      if (p.x > s.x - 10 && p.x < s.x + s.l + 10 && antesY <= s.y + 1 && p.y >= s.y) {
        p.y = s.y; p.vy = 0; p.chao = true;
        if (s.terra) seguro = Math.max(s.x + 50, Math.min(s.x + s.l - 60, p.x));
        break;
      }
    }
    if (p.y > ALT + 90) machucar(true);
    if (p.imune) p.imune--;

    estrelas.forEach(e => { if (!e.pega && Math.abs(e.x - p.x) < 30 && Math.abs(e.y - (p.y - 42)) < 52) { e.pega = true; pontos += 10; explodir(e.x, e.y, '#ffc93c'); } });
    tiros = tiros.filter(z => { z.x += z.dir * 10; return --z.v > 0; });
    inimigos.forEach(i => {
      if (!i.vivo) return;
      i.x += i.dir * 1.2;
      if (Math.abs(i.x - i.x0) > i.d / 2) i.dir = i.x > i.x0 ? -1 : 1;
      const z = tiros.find(z => Math.abs(z.x - i.x) < 26 && Math.abs(z.y - (CHAO - 35)) < 45);
      const perto = Math.abs(i.x - p.x) < 34;
      const pisou = perto && p.vy > 1 && p.y > CHAO - 80 && p.y < CHAO - 25;
      if (z || pisou) { i.vivo = false; pontos += 20; explodir(i.x, CHAO - 40, '#fff'); if (z) z.v = 0; if (pisou) p.vy = -9; }
      else if (perto && p.y > CHAO - 25 && p.y < ALT) machucar();
    });
    if (chefe && chefe.vida > 0 && p.x > 2150) {
      chefe.t++;
      if (chefe.imune) chefe.imune--;
      chefe.dir = p.x > chefe.x ? 1 : -1;
      if (chefe.t % 130 === 0) maus.push({ x: chefe.x, y: CHAO - 32, dir: chefe.dir, v: 170 });
      if (chefe.t % 210 === 0) chefe.vy = -11;
      chefe.vy += .6; chefe.y = Math.min(CHAO, chefe.y + chefe.vy); if (chefe.y === CHAO) chefe.vy = 0;
      chefe.x = Math.max(2250, Math.min(2820, chefe.x + chefe.dir * .8));
      const z = tiros.find(z => Math.abs(z.x - chefe.x) < 36 && Math.abs(z.y - (chefe.y - 55)) < 65);
      const perto = Math.abs(chefe.x - p.x) < 42;
      const pisou = perto && p.vy > 1 && p.y < chefe.y - 50 && p.y > chefe.y - 140;
      if ((z || pisou) && !chefe.imune) { chefe.vida--; chefe.imune = 25; explodir(chefe.x, chefe.y - 70, CHEFE.cosmo); if (!chefe.vida) { pontos += 100; maus = []; explodir(chefe.x, chefe.y - 40, '#ffc93c'); } }
      if (z) z.v = 0;
      if (pisou) p.vy = -11; else if (perto && chefe.vida > 0 && Math.abs(p.y - chefe.y) < 50) machucar();
    }
    maus = maus.filter(m => { m.x += m.dir * 3.6; if (Math.abs(m.x - p.x) < 24 && Math.abs(m.y - (p.y - 35)) < 42) { machucar(); return false; } return --m.v > 0; });
    if (p.x >= f.fim && p.chao && (!chefe || chefe.vida <= 0)) terminou = 70;
    camera = Math.max(0, Math.min(f.fim + 130 - LARG, camera + (p.x - 320 - camera) * .12));
  }
  function proximaFase() {
    parar();
    const total = pontosAntes + pontos + p.vidas * 10;
    if (numero + 1 < FASES.length) return correr(numero + 1, total);
    addGameScore('plataforma', total);
    telaFinal(jogo, { titulo: 'Você salvou Atena!', texto: `${h.nome} passou as 3 fases com ${total} pontos!`, aoClicar: menu });
  }
  function perdeu() {
    parar();
    jogo.innerHTML = `<div class="final"><div class="final-icone">💫</div><h2>Eleve seu cosmo!</h2><p>Um cavaleiro sempre se levanta.</p><button class="btn btn-ouro" id="seguir">Tentar a fase ${numero + 1} de novo</button></div>`;
    $('#seguir').onclick = () => correr(numero, pontosAntes);
  }

  function estrela(x, y, r) {
    c.beginPath();
    for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
    c.closePath(); c.fill();
  }
  function templo(x, cor, e) {
    c.fillStyle = cor; c.beginPath(); c.moveTo(x - 90 * e, CHAO - 130 * e); c.lineTo(x, CHAO - 185 * e); c.lineTo(x + 90 * e, CHAO - 130 * e); c.fill();
    c.fillRect(x - 84 * e, CHAO - 130 * e, 168 * e, 14 * e); for (let i = 0; i < 4; i++) c.fillRect(x + (-76 + i * 45) * e, CHAO - 116 * e, 16 * e, 116 * e);
  }
  function desenhar() {
    const g = c.createLinearGradient(0, 0, 0, ALT); g.addColorStop(0, f.ceu[0]); g.addColorStop(1, f.ceu[1]);
    c.fillStyle = g; c.fillRect(0, 0, LARG, ALT);
    // montanhas e templos ao longe
    c.save(); c.translate(-camera * .3, 0); c.fillStyle = '#0003';
    for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(i * 220 - 150, ALT); c.lineTo(i * 220 + 20, 170 + (i % 3) * 35); c.lineTo(i * 220 + 190, ALT); c.fill(); }
    for (let i = 0; i < 4; i++) templo(330 + i * 430, '#0000002e', .8);
    c.restore();
    c.save(); c.translate(-camera, 0);
    templo(f.fim + 20, chefe && chefe.vida > 0 ? '#7d6f92' : '#ffe08a', 1);
    solidos.forEach(s => {
      c.fillStyle = f.neve ? '#5b86b8' : '#8a7aa0'; c.fillRect(s.x, s.y, s.l, s.terra ? ALT - s.y : 18);
      c.fillStyle = f.neve ? '#f2fbff' : '#d8cbe6'; c.fillRect(s.x, s.y, s.l, 8);
      if (s.terra) { c.fillStyle = '#0002'; for (let x = s.x + 10; x < s.x + s.l - 30; x += 60) c.fillRect(x, s.y + 20, 34, 4); }
    });
    estrelas.forEach(e => { if (!e.pega) { c.fillStyle = '#ffd84d'; estrela(e.x, e.y + Math.sin(t * .07 + e.x) * 4, 14); } });
    inimigos.forEach(i => { if (i.vivo) desenharBoneco(c, SOLDADO, { x: i.x, y: CHAO, dir: i.dir, pose: 'andar', t, escala: .72 }); });
    if (chefe && chefe.vida > 0) {
      if (chefe.imune % 6 < 3) desenharBoneco(c, CHEFE, { x: chefe.x, y: chefe.y, dir: chefe.dir, pose: chefe.t % 130 > 105 ? 'cosmo' : 'parado', t, escala: 1.35, brilho: .6 });
      c.fillStyle = '#0b0e2b'; c.fillRect(chefe.x - 42, chefe.y - 152, 84, 10); c.fillStyle = '#ff5a5a'; c.fillRect(chefe.x - 40, chefe.y - 150, 80 * chefe.vida / 6, 6);
    }
    maus.forEach(m => { c.fillStyle = '#d07aff'; c.beginPath(); c.arc(m.x, m.y, 13, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(m.x, m.y, 6, 0, 7); c.fill(); });
    tiros.forEach(z => { c.fillStyle = h.cosmo; for (let i = 0; i < 4; i++) { c.globalAlpha = 1 - i * .23; c.beginPath(); c.arc(z.x - z.dir * i * 10, z.y, 9 - i * 2, 0, 7); c.fill(); } c.globalAlpha = 1; });
    if (p.imune % 8 < 5) desenharBoneco(c, h, { x: p.x, y: p.y, dir: p.dir, pose: !p.chao ? 'pular' : p.tiro > 12 ? 'soco' : Math.abs(p.vx) > .6 ? 'andar' : 'parado', t, escala: .8 });
    faiscas.forEach(z => { c.globalAlpha = z.v / 24; c.fillStyle = z.cor; c.fillRect(z.x, z.y, 5, 5); }); c.globalAlpha = 1;
    c.restore();
    if (f.neve) { c.fillStyle = '#fffc'; for (let i = 0; i < 45; i++) c.fillRect((i * 97 + t * .6 + Math.sin(t * .02 + i) * 20) % LARG, (i * 53 + t * 1.3) % ALT, 3, 3); }
    c.fillStyle = '#0b0e2baa'; c.fillRect(0, 0, LARG, 38);
    c.font = 'bold 19px system-ui'; c.textAlign = 'left'; c.fillStyle = '#ff6a7d'; c.fillText('♥'.repeat(Math.max(0, p.vidas)), 14, 26);
    c.textAlign = 'center'; c.fillStyle = '#fff'; c.fillText(`Fase ${numero + 1}: ${f.nome}`, 400, 26);
    c.textAlign = 'right'; c.fillStyle = '#ffd84d'; c.fillText(`★ ${pontosAntes + pontos}`, 786, 26);
    const texto = terminou > 0 ? 'Fase completa!' : inicio ? 'Vamos lá!' : chefe && chefe.vida > 0 && p.x > 2150 && chefe.t < 110 ? 'Derrote o Grande Mestre!' : '';
    if (texto) { c.textAlign = 'center'; c.font = 'bold 38px Cinzel, Georgia, serif'; c.lineWidth = 7; c.strokeStyle = '#10124a'; c.strokeText(texto, 400, 130); c.fillStyle = '#fff'; c.fillText(texto, 400, 130); }
  }
  parar = rodar(atualizar, desenhar);
  correr.estado = { p, f, inimigos, get chefe() { return chefe; }, numero }; // útil para testes
}
menu();
