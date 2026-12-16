// Estatísticas e pacotinhos. Usa uma chave própria porque a Pokédex fica no mesmo endereço do GitHub.
const STATS_KEY = 'cdz_games_stats';
const PACKS_KEY = 'cdz_pacotes';

const loadStats = () => Guardar.ler(STATS_KEY, { jogos: 0, pontos: 0, recordes: {} });
const lerPacotes = () => Guardar.ler(PACKS_KEY, 3); // começa com 3 pacotinhos
const salvarPacotes = n => Guardar.salvar(PACKS_KEY, n);

// Chamar uma vez ao terminar cada partida
function addGameScore(jogo, pontos) {
  const stats = loadStats();
  stats.jogos++;
  stats.pontos += pontos;
  stats.recordes[jogo] = Math.max(stats.recordes[jogo] || 0, pontos);
  Guardar.salvar(STATS_KEY, stats);
  salvarPacotes(lerPacotes() + 1);
}

document.addEventListener('DOMContentLoaded', () => {
  const alvo = document.getElementById('stats');
  if (!alvo) return;
  const s = loadStats();
  alvo.innerHTML = [['Partidas', s.jogos], ['Pontos', s.pontos], ['Pacotinhos', lerPacotes()]]
    .map(([nome, v]) => `<div class="stat"><b>${v}</b><span>${nome}</span></div>`).join('');
});
