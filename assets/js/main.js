const filtro = { saga: 'todas', grupo: 'todos', texto: '' };
let visiveis = SAINTS;
const semAcento = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

$('#sagas').innerHTML = Object.entries(SAGAS).map(([k, s]) =>
  `<button class="chip" data-saga="${k}" aria-pressed="${k === 'todas'}">${s.icone} ${s.nome}</button>`).join('');
$('#grupos').innerHTML = `<button class="chip" data-grupo="todos" aria-pressed="true">Todos</button>` +
  Object.entries(GRUPOS).map(([k, g]) =>
    `<button class="chip" data-grupo="${k}" aria-pressed="false" style="--cor:${g.cor}">${g.icone} ${g.nome}</button>`).join('') +
  `<button class="chip" data-grupo="constelacoes" aria-pressed="false" style="--cor:#7fa8ff">🌠 Constelações</button>`;

function desenhar() {
  const t = semAcento(filtro.texto.trim());
  const ceu = filtro.grupo === 'constelacoes';
  $('#sagas').hidden = ceu;
  if (ceu) return desenharCeu(t);
  visiveis = SAINTS.filter(s =>
    (filtro.saga === 'todas' || s.sagas.includes(filtro.saga)) &&
    (filtro.grupo === 'todos' || s.grupo === filtro.grupo) &&
    (!t || semAcento([s.nome, s.armadura, s.constelacao, ...s.golpes].join(' ')).includes(t)));
  $('#total').textContent = visiveis.length === 1 ? '1 personagem' : `${visiveis.length} personagens`;
  $('#lista').innerHTML = visiveis.map(s => `
    <li><button class="carta" data-id="${s.id}" style="--cor:${GRUPOS[s.grupo].cor}">
      <span class="foto">${AniListApi.img(s)}</span>
      <span class="num">#${String(s.num).padStart(3, '0')}</span>
      <strong>${s.nome}</strong>
      <small>${s.armadura || GRUPOS[s.grupo].nome}</small>
    </button></li>`).join('') || '<li class="vazio">Nenhum cavaleiro encontrado. Tente outro nome!</li>';
}

function ligarFiltro(seletor, campo) {
  $(seletor).addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    filtro[campo] = b.dataset[campo];
    $$('button', $(seletor)).forEach(x => x.setAttribute('aria-pressed', x === b));
    desenhar();
  });
}
ligarFiltro('#sagas', 'saga');
ligarFiltro('#grupos', 'grupo');
$('#busca').addEventListener('input', e => { filtro.texto = e.target.value; desenhar(); });
$('#lista').addEventListener('click', e => {
  const b = e.target.closest('.carta');
  if (!b) return;
  if (b.dataset.ceu) abrirCeu(b.dataset.ceu);
  else abrirDetalhe(Number(b.dataset.id), visiveis);
});
document.addEventListener('DOMContentLoaded', desenhar);
