// Galeria "Constelações": fotos reais do céu
const modalCeu = $('#modalCeu');
const fotoCeu = (c, tipo = '') => `assets/img/constelacoes/${c.arquivo}${tipo}.jpg`;

function desenharCeu(busca) {
  const lista = CEU.filter(c => !busca || semAcento(c.nome).includes(busca));
  $('#total').textContent = lista.length === 1 ? '1 constelação' : `${lista.length} constelações`;
  $('#lista').innerHTML = lista.map(c => `
    <li><button class="carta" data-ceu="${c.arquivo}" style="--cor:#7fa8ff">
      <span class="foto quadrada"><img src="${fotoCeu(c, '-mini')}" alt="Constelação ${c.nome}" loading="lazy"></span>
      <strong>${c.nome}</strong></button></li>`).join('') || '<li class="vazio">Nenhuma constelação encontrada. Tente outro nome!</li>';
}

function abrirCeu(arquivo) {
  const c = CEU.find(x => x.arquivo === arquivo);
  const donos = SAINTS.filter(s => ceuDe(s) === c);
  let desenho = true;
  $('#fichaCeu').innerHTML = `
    <img id="fotoCeu" src="${fotoCeu(c, '-ann')}" alt="Foto real do céu com a constelação ${c.nome}">
    <div class="linha-ceu"><button class="btn btn-ouro" id="trocarCeu">✨ Esconder o desenho</button></div>
    <h2 id="nomeCeu">${c.nome}</h2>
    <p class="frase">${c.texto}</p>
    <h3>Quem luta com esta constelação</h3>
    <div class="donos">${donos.map(s => `<button data-id="${s.id}">${AniListApi.img(s)}<span>${s.nome}</span></button>`).join('')}</div>
    <p class="credito">Foto real do céu: E. Slawik/NOIRLab/NSF/AURA/M. Zamani (<a href="https://creativecommons.org/licenses/by/4.0/deed.pt-br" target="_blank" rel="noopener">CC BY 4.0</a>), reduzida e com destaque só nesta constelação.</p>`;
  $('#trocarCeu').onclick = () => {
    desenho = !desenho;
    $('#fotoCeu').src = fotoCeu(c, desenho ? '-ann' : '');
    $('#trocarCeu').textContent = desenho ? '✨ Esconder o desenho' : '✨ Mostrar o desenho';
  };
  $('.donos').onclick = e => {
    const b = e.target.closest('button');
    if (b) { modalCeu.close(); abrirDetalhe(Number(b.dataset.id), donos); }
  };
  if (!modalCeu.open) modalCeu.showModal();
  modalCeu.scrollTop = 0;
}
$('#fecharCeu').onclick = () => modalCeu.close();
modalCeu.addEventListener('click', e => { if (e.target === modalCeu) modalCeu.close(); });
