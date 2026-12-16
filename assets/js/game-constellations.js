const jogo = $('#jogo');
const L = 600, A = 460;
let fase = 0, erros = 0;

// Projeção estereográfica: passa o céu redondo para a tela plana.
function projetar(estrelas) {
  const rad = Math.PI / 180;
  const v = estrelas.map(([ar, dec]) => { const a = ar * 15 * rad, d = dec * rad; return [Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d)]; });
  const m = [0, 1, 2].map(i => v.reduce((t, p) => t + p[i], 0));
  const a0 = Math.atan2(m[1], m[0]), d0 = Math.atan2(m[2], Math.hypot(m[0], m[1]));
  const pts = estrelas.map(([ar, dec]) => {
    const a = ar * 15 * rad - a0, d = dec * rad;
    const k = 2 / (1 + Math.sin(d0) * Math.sin(d) + Math.cos(d0) * Math.cos(d) * Math.cos(a));
    return [-k * Math.cos(d) * Math.sin(a), -k * (Math.cos(d0) * Math.sin(d) - Math.sin(d0) * Math.cos(d) * Math.cos(a))];
  });
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const e = Math.min((L - 110) / (x1 - x0), (A - 110) / (y1 - y0));
  return pts.map(([x, y]) => [L / 2 + (x - (x0 + x1) / 2) * e, A / 2 + (y - (y0 + y1) / 2) * e]);
}
function iniciar() { fase = erros = 0; mostrar(); }
function mostrar() {
  const c = CONSTELACOES[fase], pts = projetar(c.estrelas);
  let proxima = 1;
  const fundo = Array.from({ length: 70 }, () => `<circle cx="${entre(0, L)}" cy="${entre(0, A)}" r="${Math.random() * 1.3 + .3}" fill="#8890c8"/>`).join('');
  jogo.innerHTML = `<div class="placar"><span>${fase + 1} de ${CONSTELACOES.length}</span><span id="nome">Que constelação será?</span></div>
    <svg id="ceu" viewBox="0 0 ${L} ${A}">${fundo}<g id="linhas"></g>${pts.map(([x, y], i) => `<g data-n="${i + 1}" role="button" tabindex="0" aria-label="Estrela ${i + 1}">
      <circle cx="${x}" cy="${y}" r="24" fill="transparent"/><circle class="astro" cx="${x}" cy="${y}" r="9" fill="#fff"/>
      <text x="${x + 13}" y="${y - 11}" fill="#ffc93c" font-size="20" font-weight="bold">${i + 1}</text></g>`).join('')}</svg>
    <p class="aviso" aria-live="polite">Toque na estrela 1</p><div class="linha"><button class="btn btn-ouro" id="seguir" hidden>Próxima →</button></div>`;
  const tocar = g => {
    const n = Number(g.dataset.n);
    if (n < proxima) return;
    if (n !== proxima) {
      erros++;
      g.classList.remove('errou'); void g.getBoundingClientRect(); g.classList.add('errou');
      $('.aviso').textContent = `Procure a estrela ${proxima}`;
      return;
    }
    $('.astro', g).setAttribute('fill', '#ffc93c');
    $('#linhas').innerHTML = c.linhas.filter(([a, b]) => Math.max(a, b) <= n).map(([a, b]) =>
      `<line x1="${pts[a - 1][0]}" y1="${pts[a - 1][1]}" x2="${pts[b - 1][0]}" y2="${pts[b - 1][1]}"/>`).join('');
    proxima++;
    if (proxima <= pts.length) { $('.aviso').textContent = `Agora a estrela ${proxima}`; return; }
    $('#nome').textContent = `✨ ${c.nome}`;
    $('.aviso').textContent = c.dono;
    $('#seguir').hidden = false;
    $('#seguir').focus();
    $('#seguir').onclick = () => {
      if (++fase < CONSTELACOES.length) return mostrar();
      const pontos = Math.max(100, 200 - erros * 5);
      addGameScore('constelacoes', pontos);
      telaFinal(jogo, { icone: '🌌', titulo: 'O céu está completo!', texto: `Você formou ${CONSTELACOES.length} constelações e fez ${pontos} pontos.`, aoClicar: iniciar });
    };
  };
  $('#ceu').onclick = e => { const g = e.target.closest('[data-n]'); if (g) tocar(g); };
  $('#ceu').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { const g = e.target.closest('[data-n]'); if (g) { e.preventDefault(); tocar(g); } } };
}
iniciar();
