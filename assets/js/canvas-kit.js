// Base dos jogos 2D: tela, controles, laço de jogo e o boneco desenhado por código.
const HEROIS_2D = {
  seiya:  { nome: 'Seiya',  armadura: '#e8eefc', detalhe: '#e0455a', cabelo: '#6b3d24', cosmo: '#6fb7ff', golpe: 'Meteoro de Pégaso' },
  shiryu: { nome: 'Shiryu', armadura: '#3fae7c', detalhe: '#d9f5e6', cabelo: '#1d1d2e', cosmo: '#5dffa0', golpe: 'Cólera do Dragão' },
  hyoga:  { nome: 'Hyoga',  armadura: '#f5fbff', detalhe: '#58a6e8', cabelo: '#f0cf6a', cosmo: '#bff1ff', golpe: 'Pó de Diamante' },
  shun:   { nome: 'Shun',   armadura: '#f08cb4', detalhe: '#ffe1ec', cabelo: '#5da65a', cosmo: '#ff9fd0', golpe: 'Corrente de Andrômeda' },
  ikki:   { nome: 'Ikki',   armadura: '#e07a3c', detalhe: '#39407e', cabelo: '#33427a', cosmo: '#ff8a3c', golpe: 'Ave Fênix' }
};

function criarTela(raiz, largura, altura) {
  const canvas = document.createElement('canvas');
  const escala = Math.min(2, window.devicePixelRatio || 1);
  canvas.className = 'tela';
  canvas.width = largura * escala;
  canvas.height = altura * escala;
  canvas.style.aspectRatio = `${largura} / ${altura}`;
  raiz.append(canvas);
  const ctx = canvas.getContext('2d');
  ctx.scale(escala, escala);
  return ctx;
}

// Controles: "apertadas" = segurando; "novas" = apertou agora (consumida com pegar()).
const Controles = (() => {
  const apertadas = new Set(), novas = new Set();
  const TECLAS = {
    ArrowLeft: 'esq', KeyA: 'esq', ArrowRight: 'dir', KeyD: 'dir', ArrowUp: 'pular', KeyW: 'pular', Space: 'pular',
    ArrowDown: 'defender', KeyS: 'defender', KeyJ: 'soco', KeyK: 'chute', KeyL: 'cosmo', KeyX: 'soco', KeyZ: 'cosmo'
  };
  let ligado = false;
  const baixar = a => { if (!apertadas.has(a)) novas.add(a); apertadas.add(a); };
  const soltar = a => apertadas.delete(a);
  const limpar = () => { apertadas.clear(); novas.clear(); $$('.controles button').forEach(b => b.classList.remove('on')); };
  addEventListener('keydown', e => { const a = TECLAS[e.code]; if (ligado && a) { e.preventDefault(); if (!e.repeat || a === 'esq' || a === 'dir') baixar(a); } });
  addEventListener('keyup', e => { const a = TECLAS[e.code]; if (a) soltar(a); });
  addEventListener('blur', limpar);

  function botoes(raiz, esquerda, direita) {
    const div = document.createElement('div');
    div.className = 'controles';
    div.innerHTML = [esquerda, direita].map(l => `<div>${l.map(([a, r, nome]) => `<button data-a="${a}" aria-label="${nome}">${r}</button>`).join('')}</div>`).join('');
    raiz.append(div);
    $$('button', div).forEach(b => {
      b.onpointerdown = e => { e.preventDefault(); b.setPointerCapture(e.pointerId); b.classList.add('on'); baixar(b.dataset.a); };
      b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => { b.classList.remove('on'); soltar(b.dataset.a); };
      b.oncontextmenu = e => e.preventDefault();
    });
  }
  return {
    botoes, limpar,
    ligar: v => { ligado = v; limpar(); },
    segura: a => apertadas.has(a),
    pegar: a => novas.delete(a),
    fimDoQuadro: () => novas.clear()
  };
})();

// 60 atualizações por segundo, igual em qualquer aparelho. Devolve uma função que para o jogo.
function rodar(atualizar, desenhar) {
  let vivo = true, antes = performance.now(), sobra = 0;
  Controles.ligar(true);
  document.body.classList.add('jogando');
  requestAnimationFrame(function quadro(agora) {
    if (!vivo) return;
    sobra += Math.min(100, agora - antes);
    antes = agora;
    while (vivo && sobra >= 1000 / 60) { atualizar(); Controles.fimDoQuadro(); sobra -= 1000 / 60; }
    if (vivo) { desenhar(); requestAnimationFrame(quadro); }
  });
  return () => { vivo = false; Controles.ligar(false); document.body.classList.remove('jogando'); };
}

// Boneco. x,y = posição dos pés. pose: parado, andar, pular, soco, chute, defender, cosmo, caido
function desenharBoneco(c, h, { x, y, dir = 1, pose = 'parado', t = 0, escala = 1, brilho = 0 }) {
  const passo = pose === 'andar' ? Math.sin(t * .28) : 0;
  const respira = pose === 'parado' ? Math.sin(t * .07) * 1.5 : 0;
  c.save();
  c.translate(x, y);
  c.scale(dir * escala, escala);
  if (pose === 'caido') { c.rotate(-Math.PI / 2); c.translate(10, 0); }
  if (brilho) {
    const g = c.createRadialGradient(0, -45, 8, 0, -45, 75);
    g.addColorStop(0, h.cosmo); g.addColorStop(1, 'transparent');
    c.globalAlpha = brilho; c.fillStyle = g; c.fillRect(-80, -125, 160, 150); c.globalAlpha = 1;
  }
  c.lineCap = c.lineJoin = 'round';
  const membro = (pontos, cor, esp) => { c.strokeStyle = cor; c.lineWidth = esp; c.beginPath(); pontos.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.stroke(); };
  const perna = (joelho, pe) => { membro([[0, -38], joelho, pe], '#2b3160', 11); membro([joelho, pe], h.armadura, 12); membro([pe, [pe[0] + 6, pe[1]]], h.detalhe, 8); };
  const braco = (cotovelo, mao) => { membro([[0, -66], cotovelo, mao], '#f0b48c', 8); membro([cotovelo, mao], h.armadura, 10); c.fillStyle = '#f0b48c'; c.beginPath(); c.arc(mao[0], mao[1], 5, 0, 7); c.fill(); };
  // trás
  if (pose === 'pular') perna([-10, -24], [-18, -14]); else perna([-7 - passo * 8, -20], [-11 - passo * 16, -4 - Math.max(0, passo) * 6]);
  if (pose === 'defender') braco([14, -60], [18, -84]); else if (pose === 'cosmo') braco([16, -66], [36, -62]); else braco([-13, -56 + respira], [-6 + passo * 8, -44]);
  // pernas e tronco
  if (pose === 'chute') perna([20, -46], [46, -50]); else if (pose === 'pular') perna([14, -32], [8, -16]); else perna([9 + passo * 8, -21], [9 + passo * 16, -4 - Math.max(0, -passo) * 6]);
  c.fillStyle = h.armadura;
  c.beginPath(); c.moveTo(-15, -72 + respira); c.lineTo(15, -72 + respira); c.lineTo(10, -38); c.lineTo(-10, -38); c.fill();
  c.fillStyle = h.detalhe;
  c.beginPath(); c.moveTo(-9, -69 + respira); c.lineTo(9, -69 + respira); c.lineTo(0, -54); c.fill();
  c.fillRect(-11, -42, 22, 5);
  c.fillStyle = h.armadura;
  for (const o of [-16, 16]) { c.beginPath(); c.ellipse(o, -70 + respira, 9, 7, 0, 0, 7); c.fill(); }
  // cabeça
  const cy = -88 + respira;
  c.fillStyle = h.cabelo;
  c.beginPath(); c.moveTo(8, cy - 15); c.lineTo(-8, cy - 19); c.lineTo(-22, cy - 10); c.lineTo(-17, cy - 3); c.lineTo(-24, cy + 6); c.lineTo(-13, cy + 14); c.lineTo(4, cy + 2); c.fill();
  c.fillStyle = '#f0b48c'; c.beginPath(); c.arc(2, cy, 12, 0, 7); c.fill();
  c.fillStyle = h.cabelo; c.beginPath(); c.moveTo(-11, cy + 1); c.lineTo(-9, cy - 14); c.lineTo(12, cy - 12); c.lineTo(13, cy - 4); c.lineTo(6, cy - 7); c.lineTo(2, cy - 2); c.lineTo(-4, cy - 6); c.fill();
  c.strokeStyle = h.armadura; c.lineWidth = 4; c.beginPath(); c.arc(2, cy, 13, -2.6, -.4); c.stroke();
  c.fillStyle = '#1d1d2e'; c.fillRect(6, cy - 1, 3, 5);
  // braço da frente
  if (pose === 'soco') braco([20, -66], [42, -66]); else if (pose === 'defender') braco([18, -56], [20, -78]); else if (pose === 'cosmo') braco([20, -62], [40, -58]); else if (pose === 'pular') braco([16, -70], [20, -86]); else braco([15, -54 + respira], [20 - passo * 8, -56]);
  c.restore();
}
