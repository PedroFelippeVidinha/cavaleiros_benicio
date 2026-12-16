const modal = $('#modal');
let atual = 0;

const barra = (nome, v) =>
  `<div class="barra"><span>${nome}</span><i><b style="width:${v * 10}%"></b></i><em>${v}</em></div>`;

function mostrar() {
  const s = visiveis[atual], g = GRUPOS[s.grupo];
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
        <dt>Saga</dt><dd>${SAGAS[s.saga].nome}</dd>
      </dl>
      ${s.golpes.length ? `<h3>Golpes</h3><ul class="golpes">${s.golpes.map(x => `<li>💥 ${x}</li>`).join('')}</ul>` : ''}
      <h3>Poderes nos jogos</h3>
      ${barra('Força', s.forca)}${barra('Defesa', s.defesa)}${barra('Cosmo', s.cosmo)}
    </div>`;
}
function abrirDetalhe(id) {
  atual = visiveis.findIndex(s => s.id === id);
  mostrar();
  modal.showModal();
}
function andar(passo) {
  atual = (atual + passo + visiveis.length) % visiveis.length;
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
