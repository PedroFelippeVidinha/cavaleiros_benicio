// Ficha dos personagens em português.
// "id" é o código do personagem na AniList (de onde vem a foto).
// forca/defesa/cosmo são valores inventados para os jogos, não são dados oficiais.
// Colunas: id, nome, grupo, saga, armadura, constelação/símbolo, golpes, frase, [força, defesa, cosmo]
const SAINTS = [
  // ---------- BRONZE ----------
  [2285, 'Seiya', 'bronze', 'santuario', 'Pégaso', 'Pégaso', ['Meteoro de Pégaso', 'Cometa de Pégaso'], 'Nunca desiste e sempre protege Atena.', [8, 7, 9]],
  [5922, 'Shiryu', 'bronze', 'santuario', 'Dragão', 'Dragão', ['Cólera do Dragão', 'Cólera dos Cem Dragões', 'Excalibur'], 'Calmo e leal, treinou na cachoeira de Rozan.', [8, 9, 8]],
  [5921, 'Hyoga', 'bronze', 'santuario', 'Cisne', 'Cisne', ['Pó de Diamante', 'Trovão Aurora', 'Execução Aurora'], 'O cavaleiro do gelo, que treinou na Sibéria.', [7, 7, 9]],
  [2440, 'Shun', 'bronze', 'santuario', 'Andrômeda', 'Andrômeda', ['Corrente de Andrômeda', 'Tempestade Nebulosa'], 'Gentil, só luta quando precisa proteger alguém.', [7, 9, 9]],
  [5923, 'Ikki', 'bronze', 'santuario', 'Fênix', 'Fênix', ['Ave Fênix', 'Golpe Fantasma de Fênix'], 'Irmão do Shun. Sempre renasce das cinzas!', [9, 8, 9]],
  [18729, 'Jabu', 'bronze', 'santuario', 'Unicórnio', 'Unicórnio', ['Galope do Unicórnio'], 'Muito fiel à Saori e rival do Seiya.', [6, 5, 5]],
  [18546, 'Geki', 'bronze', 'santuario', 'Urso', 'Ursa Maior', ['Abraço do Urso'], 'O grandão mais forte entre os de Bronze.', [8, 6, 4]],
  [18732, 'Nachi', 'bronze', 'santuario', 'Lobo', 'Lobo', ['Uivo Mortal'], 'Luta com a velocidade de um lobo.', [6, 5, 5]],
  [18731, 'Ichi', 'bronze', 'santuario', 'Hidra', 'Hidra', ['Veneno Suave'], 'Suas garras sempre crescem de novo.', [5, 5, 5]],
  [18730, 'Ban', 'bronze', 'santuario', 'Leão Menor', 'Leão Menor', ['Bombardeio do Leão Menor'], 'Pequeno leão, grande coragem.', [6, 5, 5]],
  [18728, 'June', 'bronze', 'santuario', 'Camaleão', 'Camaleão', [], 'Amiga do Shun, treinou com ele na ilha de Andrômeda.', [5, 6, 6]],
  // ---------- PRATA ----------
  [18200, 'Marin', 'prata', 'santuario', 'Águia', 'Águia', ['Lampejo da Águia'], 'Mestra do Seiya. Ensinou tudo a ele!', [7, 7, 7]],
  [18197, 'Shaina', 'prata', 'santuario', 'Ofiúco', 'Ofiúco', ['Garras de Trovão'], 'Rápida e elétrica, é mestra do Cassios.', [8, 6, 7]],
  [18726, 'Misty', 'prata', 'santuario', 'Lagarto', 'Lagarto', ['Furacão das Trevas'], 'Vaidoso, achava que ninguém podia acertá-lo.', [6, 8, 7]],
  [24598, 'Algol', 'prata', 'santuario', 'Perseu', 'Perseu', ['Escudo da Medusa'], 'Seu escudo transforma os rivais em pedra.', [7, 9, 7]],
  [46229, 'Jamian', 'prata', 'santuario', 'Corvo', 'Corvo', ['Asas Negras'], 'Comanda um bando de corvos.', [5, 5, 6]],
  [33982, 'Tramy', 'prata', 'santuario', 'Flecha', 'Flecha', ['Flechas Fantasmas'], 'Lança muitas flechas, mas só algumas são reais.', [6, 5, 7]],
  [18733, 'Daidalos', 'prata', 'santuario', 'Cefeu', 'Cefeu', [], 'Mestre do Shun na ilha de Andrômeda.', [7, 8, 8]],
  [56485, 'Shiva', 'prata', 'santuario', 'Pavão', 'Pavão', ['Golpe das Mil Mãos'], 'Discípulo do Shaka de Virgem.', [7, 6, 7]],
  [56487, 'Agora', 'prata', 'santuario', 'Lótus', '', ['Explosão de Lótus'], 'Também foi discípulo do Shaka de Virgem.', [7, 6, 7]],
  [18837, 'Orfeu', 'prata', 'hades', 'Lira', 'Lira', ['Acorde Noturno', 'Serenata'], 'Sua música é tão bonita que emocionou até o mundo de Hades.', [7, 7, 9]],
  // ---------- OURO ----------
  [8838, 'Mu', 'ouro', 'santuario', 'Áries', 'Áries', ['Revolução Estelar', 'Parede de Cristal', 'Extinção Estelar'], 'Conserta armaduras e usa telecinese.', [8, 10, 9]],
  [17971, 'Aldebaran', 'ouro', 'santuario', 'Touro', 'Touro', ['Grande Chifre'], 'O gigante gentil. E é brasileiro!', [10, 9, 8]],
  [5912, 'Saga', 'ouro', 'santuario', 'Gêmeos', 'Gêmeos', ['Explosão Galáctica', 'Outra Dimensão', 'Satã Imperial'], 'Tem um lado bom e um lado mau.', [10, 9, 10]],
  [9283, 'Máscara da Morte', 'ouro', 'santuario', 'Câncer', 'Câncer', ['Ondas do Inferno'], 'Guardião misterioso da casa de Câncer.', [8, 8, 8]],
  [9519, 'Aiolia', 'ouro', 'santuario', 'Leão', 'Leão', ['Relâmpago de Plasma', 'Cápsula do Poder'], 'Corajoso como um leão, é irmão do Aiolos.', [10, 8, 9]],
  [9240, 'Shaka', 'ouro', 'santuario', 'Virgem', 'Virgem', ['Tesouro do Céu', 'Rendição Divina', 'Ciclo das Seis Existências'], 'O homem mais próximo de Deus. Luta de olhos fechados.', [8, 10, 10]],
  [16734, 'Dohko', 'ouro', 'santuario', 'Libra', 'Libra', ['Cólera dos Cem Dragões', 'Cólera do Dragão'], 'O Mestre Ancião, que ensinou o Shiryu.', [9, 9, 10]],
  [8766, 'Milo', 'ouro', 'santuario', 'Escorpião', 'Escorpião', ['Agulha Escarlate', 'Antares'], 'Seu golpe tem 15 agulhadas.', [9, 8, 9]],
  [16738, 'Aiolos', 'ouro', 'santuario', 'Sagitário', 'Sagitário', ['Trovão Atômico', 'Flecha de Ouro'], 'O herói que salvou Atena quando ela era bebê.', [9, 9, 10]],
  [7370, 'Shura', 'ouro', 'santuario', 'Capricórnio', 'Capricórnio', ['Excalibur', 'Salto de Pedra'], 'Seu braço corta como uma espada.', [10, 8, 9]],
  [5730, 'Camus', 'ouro', 'santuario', 'Aquário', 'Aquário', ['Execução Aurora', 'Pó de Diamante', 'Esquife de Gelo'], 'O mago da água e do gelo.', [8, 9, 10]],
  [16744, 'Afrodite', 'ouro', 'santuario', 'Peixes', 'Peixes', ['Rosas Diabólicas Reais', 'Rosas Piranhas', 'Rosa Sangrenta'], 'Luta com lindas rosas.', [8, 8, 9]],
  [12555, 'Shion', 'ouro', 'hades', 'Áries', 'Áries', ['Revolução Estelar', 'Parede de Cristal', 'Extinção Estelar'], 'Mestre do Mu e antigo Grande Mestre.', [9, 10, 10]],
  // ---------- ASGARD ----------
  [17969, 'Siegfried', 'asgard', 'asgard', 'Dubhe Alfa', 'Dubhe', ['Espada de Odin', 'Nevasca do Dragão'], 'O mais forte dos Guerreiros Deuses.', [10, 10, 9]],
  [17966, 'Hagen', 'asgard', 'asgard', 'Merak Beta', 'Merak', ['Congelamento do Universo', 'Grande Pressão Ardente'], 'Domina o gelo e também o fogo.', [8, 8, 8]],
  [17963, 'Thor', 'asgard', 'asgard', 'Phecda Gama', 'Phecda', ['Hércules Titânico'], 'Um gigante de bom coração.', [10, 9, 6]],
  [17965, 'Alberich', 'asgard', 'asgard', 'Megrez Delta', 'Megrez', ['Couraça de Ametista', 'Unidade da Natureza'], 'O mais esperto de Asgard.', [7, 7, 9]],
  [17964, 'Fenrir', 'asgard', 'asgard', 'Alioth Épsilon', 'Alioth', ['Garra Cruel do Lobo', 'Alcateia do Norte'], 'Cresceu com os lobos, sua família.', [8, 6, 7]],
  [17967, 'Shido', 'asgard', 'asgard', 'Mizar Zeta', 'Mizar', ['Garra do Tigre Viking', 'Impulso Azul'], 'Irmão gêmeo do Bado.', [8, 8, 8]],
  [17968, 'Bado', 'asgard', 'asgard', 'Alcor Zeta', 'Alcor', ['Garra do Tigre das Sombras'], 'Luta nas sombras, ao lado do irmão Shido.', [9, 7, 8]],
  [2261, 'Mime', 'asgard', 'asgard', 'Benetnasch Eta', 'Benetnasch', ['Réquiem de Cordas', 'Ataque na Velocidade da Luz'], 'Toca harpa enquanto luta.', [7, 8, 10]],
  [17970, 'Hilda', 'asgard', 'asgard', '', 'Polaris', [], 'Princesa de Asgard, reza para proteger o gelo.', [6, 7, 10]],
  [17972, 'Freya', 'aliado', 'asgard', '', '', [], 'Irmã da Hilda. Ajudou os Cavaleiros de Bronze.', [3, 4, 6]],
  // ---------- MARINAS ----------
  [10784, 'Kanon', 'marina', 'poseidon', 'Dragão Marinho', 'Dragão Marinho', ['Triângulo de Ouro', 'Explosão Galáctica'], 'Irmão gêmeo do Saga. Depois virou herói!', [10, 9, 10]],
  [18570, 'Baian', 'marina', 'poseidon', 'Cavalo Marinho', 'Cavalo Marinho', ['Sopro Divino', 'Vagalhões'], 'Guarda o pilar do Pacífico Norte.', [7, 8, 7]],
  [18569, 'Io', 'marina', 'poseidon', 'Scylla', 'Scylla', ['Grande Tornado', 'Garra da Águia', 'Presa do Lobo'], 'Luta com a força de seis animais.', [8, 7, 8]],
  [18571, 'Krishna', 'marina', 'poseidon', 'Crisaor', 'Crisaor', ['Lança Relampejante', 'Maha Roshini'], 'Usa uma lança de ouro que fura tudo.', [9, 8, 9]],
  [18572, 'Kasa', 'marina', 'poseidon', 'Lymnades', 'Lymnades', [], 'Consegue imitar a aparência de outras pessoas.', [5, 6, 8]],
  [18185, 'Isaak', 'marina', 'poseidon', 'Kraken', 'Kraken', ['Aurora Boreal'], 'Treinou com o Hyoga na Sibéria.', [8, 8, 8]],
  [18573, 'Sorento', 'marina', 'poseidon', 'Sirene', 'Sirene', ['Sinfonia Mortal', 'Clímax Final'], 'O som da sua flauta é poderoso.', [7, 8, 10]],
  [18727, 'Tétis', 'marina', 'poseidon', 'Sereia', 'Sereia', ['Armadilha de Coral'], 'A sereia fiel a Poseidon.', [5, 6, 6]],
  [16746, 'Julian Solo', 'deus', 'poseidon', 'Poseidon', '', [], 'O jovem em quem vive Poseidon, deus dos mares.', [9, 10, 10]],
  // ---------- HADES ----------
  [18720, 'Hades', 'deus', 'hades', 'Hades', '', [], 'O deus do mundo dos mortos.', [10, 10, 10]],
  [18721, 'Hypnos', 'deus', 'hades', 'Hypnos', '', ['Sonolência Eterna'], 'O deus do sono.', [9, 10, 10]],
  [18722, 'Thanatos', 'deus', 'hades', 'Thanatos', '', ['Terrível Providência'], 'Irmão gêmeo de Hypnos.', [10, 9, 10]],
  [12739, 'Pandora', 'espectro', 'hades', '', '', [], 'Comanda os Espectros e toca harpa.', [5, 5, 9]],
  [18723, 'Radamanthys', 'espectro', 'hades', 'Wyvern', 'Wyvern', ['Destruição Máxima', 'Rugido do Wyvern'], 'Um dos três Juízes do mundo de Hades.', [10, 9, 9]],
  [7390, 'Minos', 'espectro', 'hades', 'Grifo', 'Grifo', ['Marionete Cósmica'], 'Juiz que controla os rivais como bonecos.', [9, 9, 10]],
  [7391, 'Aiacos', 'espectro', 'hades', 'Garuda', 'Garuda', ['Ilusão Galáctica', 'Voo de Garuda'], 'Juiz veloz como um pássaro gigante.', [9, 9, 9]],
  [29685, 'Myu', 'espectro', 'hades', 'Papillon', 'Borboleta', ['Fios de Seda', 'Enxame de Fadas'], 'Muda de forma como uma borboleta.', [6, 7, 9]],
  [24058, 'Faraó', 'espectro', 'hades', 'Esfinge', 'Esfinge', ['Balança da Maldição'], 'Toca harpa e guarda uma das prisões.', [7, 6, 8]],
  [30710, 'Lune', 'espectro', 'hades', 'Balrog', 'Balrog', [], 'Gosta de silêncio total.', [8, 7, 8]],
  [30837, 'Niobe', 'espectro', 'hades', 'Deep', 'Deep', ['Fragrância Profunda'], 'Seu golpe é um perfume perigoso.', [6, 6, 7]],
  [30838, 'Caronte', 'espectro', 'hades', 'Aqueronte', 'Aqueronte', ['Remo Giratório'], 'O barqueiro que cruza o rio.', [7, 7, 6]],
  [30910, 'Valentine', 'espectro', 'hades', 'Harpia', 'Harpia', ['Doce Chocolate'], 'Muito leal a Radamanthys.', [7, 7, 7]],
  [31079, 'Gigant', 'espectro', 'hades', 'Ciclope', 'Ciclope', ['Grande Punho', 'Abraço Gigante'], 'Forte como um ciclope.', [8, 7, 4]],
  [31080, 'Raimi', 'espectro', 'hades', 'Verme', 'Verme', ['Laço do Verme'], 'Ataca por baixo da terra.', [6, 6, 5]],
  [33983, 'Rock', 'espectro', 'hades', 'Golem', 'Golem', ['Bomba de Pedras'], 'Luta com pedras rolantes.', [8, 8, 4]],
  // ---------- ALIADOS E OUTROS ----------
  [5628, 'Saori (Atena)', 'deus', 'santuario', 'Atena', '', [], 'A deusa Atena, que protege a Terra.', [6, 10, 10]],
  [17962, 'Kiki', 'aliado', 'santuario', '', '', ['Telecinese'], 'Aprendiz do Mu, divertido e bagunceiro.', [3, 4, 7]],
  [7458, 'Shunrei', 'aliado', 'santuario', '', '', [], 'Mora em Rozan e torce muito pelo Shiryu.', [2, 3, 5]],
  [18724, 'Seika', 'aliado', 'santuario', '', '', [], 'A irmã que o Seiya tanto procura.', [2, 3, 4]],
  [18725, 'Miho', 'aliado', 'santuario', '', '', [], 'Amiga de infância do Seiya.', [2, 3, 3]],
  [18199, 'Tatsumi', 'aliado', 'santuario', '', '', [], 'O mordomo da Saori.', [4, 4, 1]],
  [10824, 'Mitsumasa Kido', 'aliado', 'santuario', '', '', [], 'Criou a Saori como sua neta.', [2, 2, 2]],
  [18198, 'Cassios', 'aliado', 'santuario', '', '', [], 'Gigante, aluno da Shaina.', [8, 7, 3]],
  [18574, 'Esmeralda', 'aliado', 'santuario', '', '', [], 'Amiga querida do Ikki.', [1, 2, 4]],
  [18545, 'Cavaleiro de Cristal', 'aliado', 'santuario', 'Cristal', '', ['Pó de Diamante'], 'Mestre do Hyoga no anime.', [7, 8, 8]],
  [46225, 'Shô', 'aliado', 'santuario', 'Aço', '', [], 'Cavaleiro de Aço: sua armadura é tecnológica.', [6, 6, 2]],
  [46221, 'Daichi', 'aliado', 'santuario', 'Aço', '', [], 'Cavaleiro de Aço que luta em terra.', [6, 6, 2]],
  [46223, 'Ushio', 'aliado', 'santuario', 'Aço', '', [], 'Cavaleiro de Aço que luta na água.', [6, 6, 2]],
  [45649, 'Guilty', 'aliado', 'santuario', '', '', [], 'O mestre mascarado do Ikki.', [8, 7, 7]],
  [45657, 'Geist', 'aliado', 'santuario', '', '', ['Garras de Trovão'], 'Líder dos Cavaleiros Fantasmas do Caribe.', [6, 5, 7]],
  [45651, 'Docrates', 'aliado', 'santuario', '', '', ['Punho de Hércules'], 'Gigante, irmão do Cassios.', [9, 7, 4]],
  [45653, 'Gigas', 'aliado', 'santuario', '', '', [], 'Conselheiro do Santuário.', [3, 3, 3]],
  [46609, 'Okko', 'aliado', 'santuario', '', '', ['Golpe do Tigre'], 'Treinou em Rozan junto com o Shiryu.', [7, 6, 6]]
].map(([id, nome, grupo, saga, armadura, constelacao, golpes, frase, [forca, defesa, cosmo]], i) =>
  ({ num: i + 1, id, nome, grupo, saga, armadura, constelacao, golpes, frase, forca, defesa, cosmo }));

const GRUPOS = {
  bronze:   { nome: 'Bronze',           cor: '#d58a4e', icone: '🥉' },
  prata:    { nome: 'Prata',            cor: '#b9c6d8', icone: '🥈' },
  ouro:     { nome: 'Ouro',             cor: '#ffc93c', icone: '🥇' },
  asgard:   { nome: 'Asgard',           cor: '#7fd6ff', icone: '❄️' },
  marina:   { nome: 'Marinas',          cor: '#2fb5a8', icone: '🌊' },
  espectro: { nome: 'Espectros',        cor: '#a56bff', icone: '🦇' },
  deus:     { nome: 'Deuses',           cor: '#ff7ab8', icone: '✨' },
  aliado:   { nome: 'Amigos e outros',  cor: '#8fcf72', icone: '🤝' }
};

const SAGAS = {
  todas:     { nome: 'Todas',     icone: '🌌' },
  santuario: { nome: 'Santuário', icone: '🏛️' },
  asgard:    { nome: 'Asgard',    icone: '❄️' },
  poseidon:  { nome: 'Poseidon',  icone: '🔱' },
  hades:     { nome: 'Hades',     icone: '🌑' }
};

const saintById = id => SAINTS.find(s => s.id === Number(id));
