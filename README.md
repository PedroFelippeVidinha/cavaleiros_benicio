# Cavaleiros do Benicio

Depois da [Pokédex](https://github.com/PedroFelippeVidinha/pokedex), agora é a vez dos Cavaleiros do Zodíaco! Um site feito para o meu filho, com 228 personagens de todas as sagas, armaduras montadas, fotos reais de 52 constelações e uma área de jogos.

Página: https://pedrofelippevidinha.github.io/cavaleiros_benicio/

## Jogos
Corrida ao Santuário (plataforma), Torneio Galáctico (luta), As 12 Casas, Memória, Quem é esse Cavaleiro?, Álbum de Cards, Ligue as Estrelas e Quiz. No arcade livre: 2048 e Hextris.

## Como funciona
HTML, CSS e JavaScript puros, sem instalação. Para rodar no computador:

```
python3 -m http.server 8000
```

Depois abra http://localhost:8000

- `assets/js/data/saints.js`: fichas em português. Para incluir alguém, copie uma linha e troque o `id` pelo número do personagem na AniList.
- `assets/js/data/armaduras.js`: endereços das imagens das armaduras montadas, na [Saint Seiya Wiki](https://saintseiya.fandom.com).
- `assets/js/data/ceu.js`: constelações. Fotos do [NOIRLab](https://noirlab.edu/public/education/constellations/) em `assets/img/constelacoes` (CC BY 4.0), reduzidas e com destaque só na constelação escolhida.
- `assets/js/anilist-api.js`: busca as fotos na [API da AniList](https://docs.anilist.co) e guarda os endereços por 7 dias. Sem internet ou API, aparece um emblema.

## Direitos
Site de fã, sem fins lucrativos. Saint Seiya / Os Cavaleiros do Zodíaco foi criado por Masami Kurumada e pertence aos seus detentores. Os retratos e as armaduras não ficam neste repositório. As pastas em `arcade/` mantêm suas licenças: 2048 (MIT) e Hextris (GPL-3.0). Detalhes em [credits.html](credits.html).
