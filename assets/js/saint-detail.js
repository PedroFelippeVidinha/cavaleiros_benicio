const modal = $('#modal');
let atual = 0, emTela = SAINTS;

const barra = (nome, v) =>
  `<div class="barra"><span>${nome}</span><i><b style="width:${v * 10}%"></b></i><em>${v}</em></div>`;

function mostrar() {
  const s = emTela[atual], g = GRUPOS[s.grupo], armadura = armaduraDe(s), ceu = ceuDe(s);
  modal.style.setProperty('--cor', g.cor);
  $('#ficha').innerHTML = `
    <div class="ficha-foto">${AniListApi.img(s)}</div>
    <div class="ficha-texto">
      <span class="selo">${g.icone} ${g.nome}</span>
      <h2 id="fichaNome">${s.nome}</h2>
      <p class="frase">${s.frase}</p>
      <dl>
        ${s.armadura ? `<dt>Armadura</dt><dd>${s.armadura}</dd>` : ''}
        ${s.constelacao ? `<dt>Símbolo</dt><dd>${s.constelacao}</dd>` : ''}
        <dt>${s.sagas.length > 1 ? 'Sagas' : 'Saga'}</dt><dd>${s.sagas.map(k => SAGAS[k].nome).join(', ')}</dd>
      </dl>
      ${ceu ? `<button class="btn ver-ceu" id="verCeu">🌠 Ver ${ceu.nome} no céu</button>` : ''}
      ${s.golpes.length ? `<h3>Golpes</h3><ul class="golpes">${s.golpes.map(x => `<li>💥 ${x}</li>`).join('')}</ul>` : ''}
      <h3>Poderes nos jogos</h3>
      ${barra('Força', s.forca)}${barra('Defesa', s.defesa)}${barra('Cosmo', s.cosmo)}
    </div>
    ${armadura ? `<figure class="armadura"><figcaption>Armadura montada: ${s.armadura}</figcaption>
      <img src="${armadura}" alt="Armadura de ${s.armadura} montada"></figure>` : ''}`;
  // Se a wiki estiver fora do ar, o quadro da armadura some.
  const foto = $('.armadura img');
  if (foto) foto.onerror = () => foto.parentElement.remove();
  if (ceu) $('#verCeu').onclick = () => { modal.close(); abrirCeu(ceu.arquivo); };
}
function abrirDetalhe(id, lista) {
  emTela = lista;
  atual = emTela.findIndex(s => s.id === id);
  mostrar();
  modal.showModal();
  modal.scrollTop = 0;
}
function andar(passo) {
  atual = (atual + passo + emTela.length) % emTela.length;
  mostrar();
}
$('#anterior').onclick = () => andar(-1);
$('#proximo').onclick = () => andar(1);
$('#fechar').onclick = () => modal.close();
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
modal.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') andar(-1);
  if (e.key === 'ArrowRight') andar(1);
});
