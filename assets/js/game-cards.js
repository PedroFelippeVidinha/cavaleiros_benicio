const jogo = $('#jogo');
const ALBUM_KEY = 'cdz_album';
const RARIDADE = {
  bronze: { nome: 'Bronze', cor: '#d58a4e', peso: 50 },
  prata:  { nome: 'Prata',  cor: '#b9c6d8', peso: 32 },
  ouro:   { nome: 'Ouro',   cor: '#ffc93c', peso: 13 },
  divina: { nome: 'Divina', cor: '#ff7ab8', peso: 5 }
};
const raridade = s => s.grupo === 'ouro' ? 'ouro' : s.grupo === 'deus' ? 'divina' : ['bronze', 'aliado'].includes(s.grupo) ? 'bronze' : 'prata';

function sortearCard() {
  let x = Math.random() * 100;
  const r = Object.keys(RARIDADE).find(k => (x -= RARIDADE[k].peso) < 0) || 'bronze';
  return sortear(SAINTS.filter(s => raridade(s) === r));
}
function card(s, extra = '') {
  const r = raridade(s);
  return `<div class="card r-${r}" style="--cor:${RARIDADE[r].cor}">${AniListApi.img(s)}${extra}<b>${s.nome}</b>
    <small>${RARIDADE[r].nome}</small><small>💪${s.forca} 🛡️${s.defesa} ✨${s.cosmo}</small></div>`;
}
function abrir() {
  const pacotes = lerPacotes();
  if (pacotes < 1) return;
  const album = Guardar.ler(ALBUM_KEY, {});
  const tirados = Array.from({ length: 5 }, sortearCard);
  // Sempre vem pelo menos um card novo enquanto o álbum não estiver completo.
  const faltam = SAINTS.filter(s => !album[s.id]);
  if (faltam.length && tirados.every(s => album[s.id])) tirados[4] = sortear(faltam);
  const novos = new Set(tirados.filter(s => !album[s.id]));
  tirados.forEach(s => album[s.id] = (album[s.id] || 0) + 1);
  Guardar.salvar(ALBUM_KEY, album);
  salvarPacotes(pacotes - 1);
  desenhar(tirados, novos);
}
function desenhar(tirados = [], novos = new Set()) {
  const album = Guardar.ler(ALBUM_KEY, {}), pacotes = lerPacotes();
  const tenho = SAINTS.filter(s => album[s.id]).length;
  jogo.innerHTML = `<div class="linha"><button class="btn btn-ouro" id="abrir" ${pacotes ? '' : 'disabled'}>🎁 Abrir pacotinho (${pacotes})</button>
      ${pacotes ? '' : '<a class="btn" href="index_games.html">Jogar para ganhar mais</a>'}</div>
    <div class="pacote" aria-live="polite">${tirados.map(s => card(s, novos.has(s) ? '<span class="vezes">NOVO!</span>' : '')).join('')}</div>
    <h2 class="centro">Álbum: ${tenho} de ${SAINTS.length}</h2>
    <div class="album">${SAINTS.map(s => album[s.id] ? card(s, album[s.id] > 1 ? `<span class="vezes">x${album[s.id]}</span>` : '') : `<div class="card falta">?<small>#${s.num}</small></div>`).join('')}</div>`;
  $$('.pacote .card').forEach((c, i) => c.style.animationDelay = `${i * .15}s`);
  $('#abrir').onclick = abrir;
}
desenhar();
