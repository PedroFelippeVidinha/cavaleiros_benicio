const jogo = $('#jogo');
const RODADAS = 8, BORROES = [22, 13, 6];
let ordem, rodada, pontos;

function pista(s) {
  if (s.armadura) return `Usa a armadura: ${s.armadura}`;
  if (s.golpes.length) return `Seu golpe: ${s.golpes[0]}`;
  return `Grupo: ${GRUPOS[s.grupo].nome}`;
}
async function iniciar() {
  await AniListApi.pronto;
  // Sem foto, o jogo continua só com personagens que têm armadura como pista.
  const comFoto = CLASSICOS.filter(AniListApi.temFoto);
  ordem = embaralhar(comFoto.length >= RODADAS ? comFoto : CLASSICOS.filter(s => s.armadura && s.golpes.length)).slice(0, RODADAS);
  rodada = pontos = 0;
  proxima();
}
function proxima() {
  if (rodada === RODADAS) {
    addGameScore('adivinhe', pontos * 10);
    return telaFinal(jogo, { titulo: 'Muito bem!', texto: `Você fez ${pontos * 10} de ${RODADAS * 30} pontos.`, aoClicar: iniciar });
  }
  const s = ordem[rodada], foto = AniListApi.temFoto(s);
  let passo = 0, acabou = false;
  const outros = embaralhar(CLASSICOS.filter(x => x !== s && pista(x) !== pista(s)));
  const opcoes = embaralhar([s, ...outros.slice(0, 3)]);
  jogo.innerHTML = `<div class="placar"><span>${rodada + 1} de ${RODADAS}</span><span>⭐ ${pontos * 10}</span></div>
    ${foto ? `<div class="misterio">${AniListApi.img(s).replace(/alt="[^"]*"/, 'alt="Foto embaçada"')}</div>` : ''}
    <p class="aviso" aria-live="polite">${foto ? 'Quem será?' : pista(s)}</p>
    <div class="opcoes">${opcoes.map(o => `<button class="btn" data-id="${o.id}">${o.nome}</button>`).join('')}</div>
    <div class="linha"><button class="btn" id="dica">💡 Dica</button><button class="btn btn-ouro" id="seguir" hidden>Próximo →</button></div>`;
  const aviso = $('.aviso');
  const borrar = px => { if (foto) $('.misterio img').style.filter = `blur(${px}px)`; };
  borrar(BORROES[0]);
  const clarear = () => { passo = Math.min(passo + 1, 2); borrar(BORROES[passo]); if (passo === 2) aviso.textContent = pista(s); };
  $('#dica').onclick = () => { clarear(); if (passo === 2) $('#dica').disabled = true; };
  $('.opcoes').onclick = e => {
    const b = e.target.closest('button');
    if (!b || acabou) return;
    if (Number(b.dataset.id) !== s.id) {
      b.classList.add('errada'); b.disabled = true;
      clarear();
      return;
    }
    acabou = true;
    pontos += 3 - passo;
    b.classList.add('certa');
    borrar(0);
    $$('.opcoes button').forEach(x => x.disabled = true);
    aviso.textContent = `Isso! É ${s.nome}!`;
    $('#dica').hidden = true;
    $('#seguir').hidden = false;
    $('#seguir').focus();
    $('#seguir').onclick = () => { rodada++; proxima(); };
  };
}
iniciar();
