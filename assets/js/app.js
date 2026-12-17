// Funções usadas em todas as páginas
const $ = (seletor, raiz = document) => raiz.querySelector(seletor);
const $$ = (seletor, raiz = document) => [...raiz.querySelectorAll(seletor)];

function embaralhar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const sortear = lista => lista[Math.floor(Math.random() * lista.length)];
const entre = (min, max) => min + Math.floor(Math.random() * (max - min + 1));

const Guardar = {
  ler(chave, padrao) {
    try { const v = JSON.parse(localStorage.getItem(chave)); return v === null ? padrao : v; } catch { return padrao; }
  },
  salvar(chave, valor) {
    try { localStorage.setItem(chave, JSON.stringify(valor)); } catch { /* navegação privada */ }
  }
};

// Tela de fim de jogo, igual para todos
function telaFinal(raiz, { icone = '🏆', titulo, texto, botao = 'Jogar de novo', aoClicar }) {
  raiz.innerHTML = `<div class="final" role="status"><div class="final-icone">${icone}</div><h2>${titulo}</h2><p>${texto}</p>
    <p class="premio">🎁 Você ganhou um pacotinho de cards!</p>
    <button class="btn btn-ouro" id="denovo">${botao}</button>
    <a class="btn" href="game_cards.html">Abrir pacotinho</a></div>`;
  $('#denovo', raiz).onclick = aoClicar;
  raiz.scrollIntoView({ block: 'nearest' });
}

document.addEventListener('DOMContentLoaded', () => {
  const rodape = document.createElement('footer');
  rodape.className = 'rodape';
  rodape.innerHTML = `Site de fã, feito com carinho para o Benicio. Sem fins lucrativos e sem ligação com os donos da marca.<br>
    Saint Seiya / Os Cavaleiros do Zodíaco é obra de Masami Kurumada e pertence aos seus detentores.
    Retratos: <a href="https://anilist.co" target="_blank" rel="noopener">AniList</a>. Armaduras: <a href="https://saintseiya.fandom.com" target="_blank" rel="noopener">Saint Seiya Wiki</a>. Os créditos completos ficam na página de jogos.`;
  document.body.append(rodape);
});
