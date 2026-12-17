// Busca as fotos na AniList (https://anilist.co). Só guardamos o endereço da foto, nunca a foto.
const AniListApi = (() => {
  const URL_API = 'https://graphql.anilist.co';
  const CHAVE = 'cdz_fotos_v2';
  const VALIDADE = 7 * 24 * 60 * 60 * 1000;
  const QUERY = 'query($ids:[Int],$p:Int){Page(page:$p,perPage:50){characters(id_in:$ids){id image{large}}}}';
  const SEM_FOTO = [67815]; // Mei: a "foto" na AniList é só um aviso "NO IMAGE"
  let fotos = {};

  function lerCache() {
    try { return JSON.parse(localStorage.getItem(CHAVE)) || null; } catch { return null; }
  }

  async function buscarLote(ids) {
    const controle = new AbortController();
    const limite = setTimeout(() => controle.abort(), 10000);
    try {
      const resposta = await fetch(URL_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ query: QUERY, variables: { ids, p: 1 } }),
        signal: controle.signal
      });
      if (!resposta.ok) throw new Error('AniList respondeu ' + resposta.status);
      return (await resposta.json()).data.Page.characters;
    } finally { clearTimeout(limite); }
  }

  async function carregar() {
    const cache = lerCache();
    if (cache) fotos = cache.fotos || {};
    const completo = SAINTS.every(s => s.id in fotos);
    if (cache && completo && Date.now() - cache.quando < VALIDADE) return fotos;

    const ids = SAINTS.map(s => s.id), lotes = [];
    for (let i = 0; i < ids.length; i += 50) lotes.push(ids.slice(i, i + 50));
    const resultados = await Promise.allSettled(lotes.map(buscarLote));
    let ok = true;
    resultados.forEach(r => {
      if (r.status === 'rejected') { ok = false; console.warn('Fotos indisponíveis:', r.reason); return; }
      // Sem foto de verdade: guardamos vazio e mostramos o emblema.
      r.value.forEach(c => { const u = c.image && c.image.large; fotos[c.id] = u && !SEM_FOTO.includes(c.id) && !u.includes('default.') ? u : ''; });
    });
    if (ok) try { localStorage.setItem(CHAVE, JSON.stringify({ quando: Date.now(), fotos })); } catch { /* sem espaço */ }
    return fotos;
  }

  // Emblema próprio, usado enquanto a foto não chega ou se a API estiver fora do ar.
  function emblema(s) {
    const cor = GRUPOS[s.grupo].cor;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 350"><defs><radialGradient id="g"><stop offset="0" stop-color="${cor}" stop-opacity=".75"/><stop offset="1" stop-color="#10143a"/></radialGradient></defs><rect width="230" height="350" fill="url(#g)"/><path d="M115 75l24 66 70 2-55 43 20 67-59-40-59 40 20-67-55-43 70-2z" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><text x="115" y="192" font-family="Georgia,serif" font-weight="bold" font-size="48" fill="#fff" text-anchor="middle">${s.nome[0]}</text></svg>`;
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }

  const temFoto = s => Boolean(fotos[s.id]);
  const src = s => fotos[s.id] || emblema(s);
  const img = (s, classe = '') =>
    `<img class="${classe}" data-saint="${s.id}" src="${src(s)}" alt="${s.nome}" loading="lazy" draggable="false">`;

  function atualizarPagina() {
    document.querySelectorAll('img[data-saint]').forEach(el => {
      const s = saintById(el.dataset.saint);
      if (s && temFoto(s)) el.src = fotos[s.id];
    });
  }

  // Foto quebrada vira emblema.
  document.addEventListener('error', e => {
    const el = e.target;
    if (el.tagName !== 'IMG' || !el.dataset.saint || el.src.startsWith('data:')) return;
    const s = saintById(el.dataset.saint);
    delete fotos[s.id];
    el.src = emblema(s);
  }, true);

  const pronto = carregar().catch(e => { console.warn(e); return fotos; }).then(atualizarPagina);
  return { pronto, img, temFoto };
})();
