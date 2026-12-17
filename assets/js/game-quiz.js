const jogo = $('#jogo');
const TOTAL = 10;
let perguntas, n, acertos;

const nomesSem = (s, conflito) => embaralhar(CLASSICOS.filter(x => x !== s && !conflito(x))).slice(0, 3).map(x => x.nome);
const MODELOS = [
  () => {
    const s = sortear(CLASSICOS.filter(x => x.armadura && x.grupo !== 'aliado' && x.grupo !== 'deus'));
    return { s, texto: `Quem usa a armadura de ${s.armadura}?`, certa: s.nome, erradas: nomesSem(s, x => x.armadura === s.armadura) };
  },
  () => {
    const s = sortear(CLASSICOS.filter(x => x.golpes.length && ['bronze', 'prata', 'ouro'].includes(x.grupo)));
    const g = sortear(s.golpes);
    return { s, texto: `De quem é o golpe "${g}"?`, certa: s.nome, erradas: nomesSem(s, x => x.golpes.includes(g)) };
  },
  () => {
    const s = sortear(CLASSICOS.filter(x => x.constelacao && ['bronze', 'prata', 'ouro'].includes(x.grupo)));
    const outras = [...new Set(CLASSICOS.filter(x => ['bronze', 'prata', 'ouro'].includes(x.grupo) && x.constelacao).map(x => x.constelacao))];
    return { s, foto: true, texto: `Qual é a constelação de ${s.nome}?`, certa: s.constelacao, erradas: embaralhar(outras.filter(c => c !== s.constelacao)).slice(0, 3) };
  },
  () => {
    const s = sortear(CLASSICOS.filter(x => x.grupo !== 'aliado'));
    const outros = Object.keys(GRUPOS).filter(g => g !== s.grupo && g !== 'aliado').map(g => GRUPOS[g].nome);
    return { s, foto: true, texto: `De qual grupo é ${s.nome}?`, certa: GRUPOS[s.grupo].nome, erradas: embaralhar(outros).slice(0, 3) };
  }
];
async function iniciar() {
  await AniListApi.pronto;
  perguntas = [];
  const usadas = new Set();
  while (perguntas.length < TOTAL) {
    const p = MODELOS[perguntas.length % MODELOS.length]();
    if (usadas.has(p.s.id)) continue;
    usadas.add(p.s.id);
    perguntas.push(p);
  }
  perguntas = embaralhar(perguntas);
  n = acertos = 0;
  mostrar();
}
function mostrar() {
  if (n === TOTAL) {
    addGameScore('quiz', acertos * 10);
    return telaFinal(jogo, { icone: acertos >= 7 ? '🏆' : '⭐', titulo: `${acertos} de ${TOTAL}!`, texto: acertos >= 7 ? 'Cosmo de Ouro!' : 'Cada partida deixa seu cosmo mais forte.', aoClicar: iniciar });
  }
  const p = perguntas[n];
  jogo.innerHTML = `<div class="placar"><span>Pergunta ${n + 1} de ${TOTAL}</span><span>✅ ${acertos}</span></div>
    ${p.foto ? `<div class="misterio" style="width:150px">${AniListApi.img(p.s)}</div>` : ''}
    <p class="pergunta">${p.texto}</p>
    <div class="opcoes">${embaralhar([p.certa, ...p.erradas]).map(o => `<button class="btn">${o}</button>`).join('')}</div>
    <p class="aviso" aria-live="polite"></p><div class="linha"><button class="btn btn-ouro" id="seguir" hidden>Próxima →</button></div>`;
  $('.opcoes').onclick = e => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    const acertou = b.textContent === p.certa;
    if (acertou) acertos++; else b.classList.add('errada');
    $$('.opcoes button').forEach(x => { x.disabled = true; if (x.textContent === p.certa) x.classList.add('certa'); });
    $('.aviso').textContent = acertou ? 'Acertou!' : `Quase! A resposta é ${p.certa}.`;
    $('#seguir').hidden = false;
    $('#seguir').focus();
    $('#seguir').onclick = () => { n++; mostrar(); };
  };
}
iniciar();
