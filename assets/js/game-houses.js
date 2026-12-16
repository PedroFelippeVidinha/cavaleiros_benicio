const jogo = $('#jogo');
const SALVO = 'cdz_12casas';
const HEROIS = [2285, 5922, 5921, 2440, 5923].map(saintById);
const CASAS = [8838, 17971, 5912, 9283, 9519, 9240, 16734, 8766, 16738, 7370, 5730, 16744].map(saintById);
let heroi, casa, eu, rival, cosmo, curas, ocupado;

function inicio() {
  const salvo = Guardar.ler(SALVO, null);
  const podeContinuar = salvo && saintById(salvo.heroi) && salvo.casa > 0 && salvo.casa < 12;
  jogo.innerHTML = `${podeContinuar ? `<div class="linha"><button class="btn btn-ouro" id="continuar">Continuar com ${saintById(salvo.heroi).nome} na casa de ${CASAS[salvo.casa].armadura}</button></div>` : ''}
    <p class="pergunta">Escolha seu cavaleiro</p>
    <div class="herois">${HEROIS.map(h => `<button data-id="${h.id}">${AniListApi.img(h)}${h.nome}</button>`).join('')}</div>`;
  if (podeContinuar) $('#continuar').onclick = () => { heroi = saintById(salvo.heroi); entrar(salvo.casa); };
  $('.herois').onclick = e => {
    const b = e.target.closest('button');
    if (b) { heroi = saintById(b.dataset.id); entrar(0); }
  };
}
function entrar(n) {
  casa = n; curas = 3; cosmo = 0; ocupado = false;
  eu = { vida: 100, max: 100 };
  const max = 60 + n * 6;
  rival = { vida: max, max };
  Guardar.salvar(SALVO, { heroi: heroi.id, casa });
  const r = CASAS[n];
  jogo.innerHTML = `<div class="casas">${CASAS.map((c, i) => `<span class="${i < n ? 'ok' : i === n ? 'agora' : ''}">${i + 1}. ${c.armadura}</span>`).join('')}</div>
    <div class="arena">
      <div class="lutador" id="eu" style="--cor:#7fd6ff">${AniListApi.img(heroi)}<b>${heroi.nome}</b><div class="vida"><i></i></div><div class="vida cosmo"><i></i></div></div>
      <b>VS</b>
      <div class="lutador" id="rival" style="--cor:#ffc93c">${AniListApi.img(r)}<b>${r.nome}</b><div class="vida"><i></i></div></div>
    </div>
    <p class="aviso" aria-live="polite">Casa de ${r.armadura}. ${r.frase}</p>
    <div class="opcoes">
      <button class="btn" data-a="atacar">👊 Atacar</button><button class="btn" data-a="defender">🛡️ Defender</button>
      <button class="btn btn-ouro" data-a="especial">💥 ${heroi.golpes[0]}</button><button class="btn" data-a="curar">💚 Curar (3)</button>
    </div><p class="dica">Atacar e defender enchem a barra azul do cosmo. Com ela cheia, solte o golpe especial!</p>`;
  $('.opcoes').onclick = e => { const b = e.target.closest('button'); if (b && !b.disabled) agir(b.dataset.a); };
  atualizar();
}
function atualizar() {
  $('#eu .vida i').style.width = `${eu.vida / eu.max * 100}%`;
  $('#eu .cosmo i').style.width = `${cosmo}%`;
  $('#rival .vida i').style.width = `${rival.vida / rival.max * 100}%`;
  $$('.opcoes button').forEach(b => b.disabled = ocupado ||
    (b.dataset.a === 'especial' && cosmo < 100) || (b.dataset.a === 'curar' && (!curas || eu.vida === eu.max)));
  $('[data-a=curar]').textContent = `💚 Curar (${curas})`;
}
function ferir(alvo, id, dano) {
  alvo.vida = Math.max(0, alvo.vida - dano);
  const el = $(id);
  el.classList.remove('dano'); void el.offsetWidth; el.classList.add('dano');
}
function agir(acao) {
  ocupado = true;
  const r = CASAS[casa];
  let texto;
  if (acao === 'atacar') { const d = entre(12, 18); ferir(rival, '#rival', d); cosmo = Math.min(100, cosmo + 34); texto = `Você tirou ${d} de vida!`; }
  if (acao === 'especial') { const d = entre(28, 36); ferir(rival, '#rival', d); cosmo = 0; texto = `${heroi.golpes[0]}! ${d} de dano!`; }
  if (acao === 'defender') { cosmo = Math.min(100, cosmo + 50); texto = 'Você levantou a guarda e juntou cosmo.'; }
  if (acao === 'curar') { eu.vida = Math.min(eu.max, eu.vida + 35); curas--; texto = 'Você recuperou vida!'; }
  $('.aviso').textContent = texto;
  atualizar();
  setTimeout(() => {
    if (!rival.vida) return venceu();
    const especial = Math.random() < .25;
    let dano = entre(6, 12) + Math.floor(casa * .5) + (especial ? 5 : 0);
    if (acao === 'defender') dano = Math.ceil(dano * .25);
    ferir(eu, '#eu', dano);
    $('.aviso').textContent = `${r.nome} usou ${especial && r.golpes[0] ? r.golpes[0] : 'um golpe'}: ${dano} de dano.`;
    ocupado = false;
    atualizar();
    if (!eu.vida) { ocupado = true; atualizar(); setTimeout(perdeu, 900); }
  }, 1000);
}
function venceu() {
  if (casa === 11) {
    Guardar.salvar(SALVO, null);
    addGameScore('casas', 300);
    return telaFinal(jogo, { titulo: 'Atena está salva!', texto: `${heroi.nome} venceu as 12 Casas! 300 pontos!`, aoClicar: inicio });
  }
  Guardar.salvar(SALVO, { heroi: heroi.id, casa: casa + 1 });
  jogo.innerHTML = `<div class="final"><div class="final-icone">🏛️</div><h2>Casa de ${CASAS[casa].armadura} vencida!</h2><p>Próxima: casa de ${CASAS[casa + 1].armadura}.</p><button class="btn btn-ouro" id="seguir">Subir a escada →</button></div>`;
  $('#seguir').onclick = () => entrar(casa + 1);
}
function perdeu() {
  jogo.innerHTML = `<div class="final"><div class="final-icone">💫</div><h2>Levante-se, cavaleiro!</h2><p>Dica: defenda para encher o cosmo mais rápido.</p><button class="btn btn-ouro" id="seguir">Tentar esta casa de novo</button></div>`;
  $('#seguir').onclick = () => entrar(casa);
}
inicio();
