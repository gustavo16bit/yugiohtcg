import { Card } from '../models/card.model';

const img = (slug: string) => `assets/images/cards/${slug}.svg`;

export const CARDS: Card[] = [
  {
    id: 1, slug: 'blue-eyes-white-dragon', name: 'Blue-Eyes White Dragon',
    type: 'Normal Monster', attribute: 'LIGHT', level: 8, atk: 3000, def: 2500,
    description: 'Este dragão lendário é uma poderosa máquina de destruição. Praticamente invencível, poucos já o enfrentaram e sobreviveram para contar a história.',
    rarity: 'Ultra Rara', price: 89.90, image: img('blue-eyes-white-dragon')
  },
  {
    id: 2, slug: 'dark-magician', name: 'Dark Magician',
    type: 'Normal Monster', attribute: 'DARK', level: 7, atk: 2500, def: 2100,
    description: 'O mais clássico mago de todos. Mestre absoluto da magia das sombras.',
    rarity: 'Ultra Rara', price: 89.90, image: img('dark-magician')
  },
  {
    id: 3, slug: 'dark-magician-girl', name: 'Dark Magician Girl',
    type: 'Effect Monster', attribute: 'DARK', level: 6, atk: 2000, def: 1700,
    description: 'O ATK e DEF desta carta aumenta em 300 pontos para cada "Mago Negro" no cemitério.',
    rarity: 'Secret Rara', price: 119.90, image: img('dark-magician-girl')
  },
  {
    id: 4, slug: 'red-eyes-black-dragon', name: 'Red-Eyes Black Dragon',
    type: 'Normal Monster', attribute: 'DARK', level: 7, atk: 2400, def: 2000,
    description: 'Um dragão negro impiedoso com olhos vermelhos como brasas. Seu poder é igualado apenas por sua fúria.',
    rarity: 'Ultra Rara', price: 79.90, image: img('red-eyes-black-dragon')
  },
  {
    id: 5, slug: 'ten-thousand-dragon', name: 'Ten Thousand Dragon',
    type: 'Normal Monster', attribute: 'WIND', level: 10, atk: 10000, def: 10000,
    description: 'Um dragão lendário cujo poder ultrapassa todas as estatísticas conhecidas.',
    rarity: 'Secret Rara', price: 149.90, image: img('ten-thousand-dragon')
  },
  {
    id: 6, slug: 'cyber-dragon', name: 'Cyber Dragon',
    type: 'Effect Monster', attribute: 'LIGHT', level: 5, atk: 2100, def: 1600,
    description: 'Se o oponente controla um monstro e você não, esta carta pode ser Invocada por Invocação Especial.',
    rarity: 'Super Rara', price: 49.90, image: img('cyber-dragon')
  },
  {
    id: 7, slug: 'elemental-hero-neos', name: 'Elemental HERO Neos',
    type: 'Normal Monster', attribute: 'LIGHT', level: 7, atk: 2500, def: 2000,
    description: 'Um Herói Elemental que veio do Neo-Espaço. Quando se funde com um Aliado Neo-Espacial, um novo poder se desperta.',
    rarity: 'Ultra Rara', price: 69.90, image: img('elemental-hero-neos')
  },
  {
    id: 8, slug: 'exodia-the-forbidden-one', name: 'Exodia the Forbidden One',
    type: 'Effect Monster', attribute: 'DARK', level: 3, atk: 1000, def: 1000,
    description: 'Se você tem "Exodia" e suas 4 partes na mão, você vence o Duelo automaticamente.',
    rarity: 'Secret Rara', price: 199.90, image: img('exodia-the-forbidden-one')
  },
  {
    id: 9, slug: 'exodia-necross', name: 'Exodia Necross',
    type: 'Effect Monster', attribute: 'DARK', level: 8, atk: 1800, def: 0,
    description: 'Não pode ser destruído em batalha. Se as 5 peças do Forbidden One estiverem no Cemitério, ATK aumenta para 3000.',
    rarity: 'Ultra Rara', price: 89.90, image: img('exodia-necross')
  },
  {
    id: 10, slug: 'time-wizard', name: 'Time Wizard',
    type: 'Effect Monster', attribute: 'LIGHT', level: 2, atk: 500, def: 400,
    description: 'Uma vez por turno, jogue uma moeda. Se acertar, todos os monstros do oponente são destruídos.',
    rarity: 'Rara', price: 39.90, image: img('time-wizard')
  },
  {
    id: 11, slug: 'gaia-the-fierce-knight', name: 'Gaia The Fierce Knight',
    type: 'Normal Monster', attribute: 'EARTH', level: 7, atk: 2300, def: 2100,
    description: 'Um cavaleiro tão veloz quanto o vento, com a habilidade de seu poderoso cavalo negro.',
    rarity: 'Super Rara', price: 59.90, image: img('gaia-the-fierce-knight')
  },
  {
    id: 12, slug: 'flame-swordsman', name: 'Flame Swordsman',
    type: 'Fusion Monster', attribute: 'FIRE', level: 5, atk: 1800, def: 1600,
    description: '"Masaki the Legendary Swordsman" + "Firegrass". Espadachim de chamas, eficaz contra dragões e tipo planta.',
    rarity: 'Super Rara', price: 54.90, image: img('flame-swordsman')
  },
  {
    id: 13, slug: 'summoned-skull', name: 'Summoned Skull',
    type: 'Effect Monster', attribute: 'DARK', level: 6, atk: 2500, def: 1200,
    description: 'Um demônio de força demoníaca conhecido por suas feras combinações de Tribute Summon.',
    rarity: 'Ultra Rara', price: 64.90, image: img('summoned-skull')
  },
  {
    id: 14, slug: 'celtic-guardian', name: 'Celtic Guardian',
    type: 'Normal Monster', attribute: 'EARTH', level: 4, atk: 1400, def: 1200,
    description: 'Um elfo que aprendeu a manejar a espada. Veloz e ágil em combate.',
    rarity: 'Comum', price: 29.90, image: img('celtic-guardian')
  },
  {
    id: 15, slug: 'kuriboh', name: 'Kuriboh',
    type: 'Effect Monster', attribute: 'DARK', level: 1, atk: 300, def: 200,
    description: 'Descarte esta carta da sua mão para reduzir o dano de batalha de um ataque a 0.',
    rarity: 'Rara', price: 34.90, image: img('kuriboh')
  },
  {
    id: 16, slug: 'mystical-elf', name: 'Mystical Elf',
    type: 'Normal Monster', attribute: 'LIGHT', level: 4, atk: 800, def: 2000,
    description: 'Uma elfa que reza uma oração que aumenta a força dos seus monstros aliados.',
    rarity: 'Comum', price: 27.90, image: img('mystical-elf')
  },
  {
    id: 17, slug: 'curse-of-dragon', name: 'Curse of Dragon',
    type: 'Normal Monster', attribute: 'DARK', level: 5, atk: 2000, def: 1500,
    description: 'Um dragão amaldiçoado que ganha poder das almas das trevas.',
    rarity: 'Rara', price: 39.90, image: img('curse-of-dragon')
  },
  {
    id: 18, slug: 'pot-of-greed', name: 'Pot of Greed',
    type: 'Spell Card', attribute: '—', description: 'Compre 2 cartas. A magia mais polêmica e icônica de todos os tempos.',
    rarity: 'Ultra Rara', price: 44.90, image: img('pot-of-greed')
  },
  {
    id: 19, slug: 'mirror-force', name: 'Mirror Force',
    type: 'Trap Card', attribute: '—', description: 'Quando um monstro do oponente declarar um ataque: destrua todos os monstros em posição de ataque do oponente.',
    rarity: 'Ultra Rara', price: 49.90, image: img('mirror-force')
  },
  {
    id: 20, slug: 'monster-reborn', name: 'Monster Reborn',
    type: 'Spell Card', attribute: '—', description: 'Escolha 1 monstro em qualquer Cemitério; Invoque-o por Invocação-Especial no seu lado do campo.',
    rarity: 'Ultra Rara', price: 44.90, image: img('monster-reborn')
  },
  {
    id: 21, slug: 'raigeki', name: 'Raigeki',
    type: 'Spell Card', attribute: '—', description: 'Destrua todos os monstros que o oponente controla.',
    rarity: 'Super Rara', price: 39.90, image: img('raigeki')
  },
  {
    id: 22, slug: 'jinzo', name: 'Jinzo',
    type: 'Effect Monster', attribute: 'DARK', level: 6, atk: 2400, def: 1500,
    description: 'Cartas de Armadilha não podem ser ativadas. Os efeitos de todas as Armadilhas com efeito contínuo são negados.',
    rarity: 'Ultra Rara', price: 64.90, image: img('jinzo')
  },
  {
    id: 23, slug: 'relinquished', name: 'Relinquished',
    type: 'Ritual Monster', attribute: 'DARK', level: 1, atk: 0, def: 0,
    description: 'Selecione 1 monstro do oponente e equipe-o a esta carta. ATK/DEF desta carta tornam-se iguais aos do equipado.',
    rarity: 'Secret Rara', price: 109.90, image: img('relinquished')
  },
  {
    id: 24, slug: 'thousand-eyes-restrict', name: 'Thousand-Eyes Restrict',
    type: 'Fusion Monster', attribute: 'DARK', level: 1, atk: 0, def: 0,
    description: 'Monstros do oponente não podem mudar de posição de batalha ou atacar. Equipe um monstro do oponente.',
    rarity: 'Ultra Rara', price: 79.90, image: img('thousand-eyes-restrict')
  },
  {
    id: 25, slug: 'gate-guardian', name: 'Gate Guardian',
    type: 'Effect Monster', attribute: 'DARK', level: 11, atk: 3750, def: 3400,
    description: 'Esta carta só pode ser invocada por sacrifício de "Suijin", "Sanga of the Thunder" e "Kazejin".',
    rarity: 'Secret Rara', price: 159.90, image: img('gate-guardian')
  },
  {
    id: 26, slug: 'black-luster-soldier', name: 'Black Luster Soldier',
    type: 'Ritual Monster', attribute: 'EARTH', level: 8, atk: 3000, def: 2500,
    description: 'O guerreiro lendário do Caos. Invocado pelo Ritual "Black Luster Ritual".',
    rarity: 'Secret Rara', price: 129.90, image: img('black-luster-soldier')
  },
  {
    id: 27, slug: 'elemental-hero-flame-wingman', name: 'Elemental HERO Flame Wingman',
    type: 'Fusion Monster', attribute: 'FIRE', level: 6, atk: 2100, def: 1200,
    description: '"Elemental HERO Avian" + "Elemental HERO Burstinatrix". Quando destrói um monstro em batalha, causa dano igual ao ATK do destruído.',
    rarity: 'Ultra Rara', price: 84.90, image: img('elemental-hero-flame-wingman')
  },
  {
    id: 28, slug: 'elemental-hero-sparkman', name: 'Elemental HERO Sparkman',
    type: 'Normal Monster', attribute: 'LIGHT', level: 4, atk: 1600, def: 1400,
    description: 'Um herói elementar com domínio total sobre a eletricidade. Suas espadas brilham com poder elétrico.',
    rarity: 'Comum', price: 32.90, image: img('elemental-hero-sparkman')
  },
  {
    id: 29, slug: 'summoned-skull-2', name: 'Summoned Skull (Alt)',
    type: 'Effect Monster', attribute: 'DARK', level: 6, atk: 2500, def: 1200,
    description: 'Versão alternativa do icônico Summoned Skull, com nova arte premium.',
    rarity: 'Super Rara', price: 64.90, image: img('summoned-skull-2')
  },
  {
    id: 30, slug: 'exodia-necross-2', name: 'Exodia Necross (Alt)',
    type: 'Effect Monster', attribute: 'DARK', level: 8, atk: 1800, def: 0,
    description: 'Variante de arte alternativa de Exodia Necross.',
    rarity: 'Ultra Rara', price: 94.90, image: img('exodia-necross-2')
  }
];
