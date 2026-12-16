const jogo = $('#jogo');
const NIVEIS = { 6: 'Fácil', 8: 'Médio', 18: 'Difícil' };
let pares = 6, partida = 0, relogio;

async function iniciar() {
  clearInterval(relogio);
  const esta = ++partida;
  await AniListApi.pronto;
  if (esta !== partida) return;
  const comFoto = SAINTS.filter(AniListApi.temFoto);
  const escolhidos = embaralhar(comFoto.length >= pares ? comFoto : SAINTS).slice(0, pares);
  const cartas = embaralhar([...escolhidos, ...escolhidos]);
  let abertas = [], achados = 0, jogadas = 0, segundos = 0, travado = false;

  jogo.innerHTML = `<div class="linha">${Object.entries(NIVEIS).map(([n, nome]) =>
      `<button class="btn" data-n="${n}" aria-pressed="${Number(n) === pares}">${nome}</button>`).join('')}</div>
    <div class="placar"><span id="tempo">⏱️ 0:00</span><span id="jogadas">👆 0</span><span id="pares">🧩 0/${pares}</span></div>
    <div class="mem p${pares}">${cartas.map((s, i) => `<button data-i="${i}" aria-label="Carta ${i + 1}">
      <span class="face">⭐</span><span class="face frente">${AniListApi.img(s)}</span></button>`).join('')}</div>`;
  $$('[data-n]', jogo).forEach(b => b.onclick = () => { pares = Number(b.dataset.n); iniciar(); });
  relogio = setInterval(() => {
    segundos++;
    $('#tempo').textContent = `⏱️ ${Math.floor(segundos / 60)}:${String(segundos % 60).padStart(2, '0')}`;
  }, 1000);

  $('.mem').onclick = e => {
    const b = e.target.closest('button');
    if (!b || travado || b.classList.contains('virada')) return;
    b.classList.add('virada');
    b.setAttribute('aria-label', cartas[b.dataset.i].nome);
    abertas.push(b);
    if (abertas.length < 2) return;
    $('#jogadas').textContent = `👆 ${++jogadas}`;
    const [a, c] = abertas;
    abertas = [];
    if (cartas[a.dataset.i] === cartas[c.dataset.i]) {
      [a, c].forEach(x => x.classList.add('par'));
      $('#pares').textContent = `🧩 ${++achados}/${pares}`;
      if (achados === pares) {
        clearInterval(relogio);
        travado = true;
        setTimeout(() => {
          if (esta !== partida) return;
          const pontos = Math.max(pares * 5, pares * 20 - jogadas * 3);
          addGameScore('memoria', pontos);
          telaFinal(jogo, { titulo: 'Você achou todos!', texto: `${jogadas} jogadas e ${pontos} pontos.`, aoClicar: iniciar });
        }, 900);
      }
    } else {
      travado = true;
      setTimeout(() => {
        [a, c].forEach(x => { x.classList.remove('virada'); x.setAttribute('aria-label', 'Carta'); });
        travado = false;
      }, 1000);
    }
  };
}
iniciar();
