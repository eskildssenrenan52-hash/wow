import type { Item, Monster, GameMap, Tile, TileType, MonsterType, CharacterClass, Player, CharacterStats, EliteTier } from './types'
import { buildAbilityStates } from './abilities'

// ─── Items Database ─────────────────────────────────────────────────────────

export const ITEMS: Record<string, Item> = {
  // Weapons
  wooden_sword: { id: 'wooden_sword', name: 'Espada de Madeira', type: 'weapon', rarity: 'common', icon: '🗡', description: 'Uma espada tosca de madeira.', stats: { attack: 3 }, value: 10 },
  iron_sword: { id: 'iron_sword', name: 'Espada de Ferro', type: 'weapon', rarity: 'common', icon: '⚔', description: 'Uma espada basica de ferro.', stats: { attack: 8 }, value: 80 },
  steel_sword: { id: 'steel_sword', name: 'Espada de Aco', type: 'weapon', rarity: 'uncommon', icon: '⚔', description: 'Forjada em aco resistente.', stats: { attack: 15, critChance: 5 }, value: 300 },
  knight_blade: { id: 'knight_blade', name: 'Lâmina do Cavaleiro', type: 'weapon', rarity: 'rare', icon: '⚔', description: 'A arma preferida dos cavaleiros da guarda.', stats: { attack: 28, defense: 4, critChance: 8 }, value: 1200 },
  titan_sword: { id: 'titan_sword', name: 'Espada do Titan', type: 'weapon', rarity: 'epic', icon: '⚔', description: 'Uma espada lendaria de poder titanico.', stats: { attack: 50, defense: 8, critChance: 12, critDamage: 20 }, value: 5000 },

  wooden_bow: { id: 'wooden_bow', name: 'Arco de Madeira', type: 'weapon', rarity: 'common', icon: '🏹', description: 'Um arco simples de madeira.', stats: { attack: 5, range: 3 }, value: 15 },
  iron_bow: { id: 'iron_bow', name: 'Arco de Ferro', type: 'weapon', rarity: 'common', icon: '🏹', description: 'Um arco reforçado com ferro.', stats: { attack: 12, range: 4 }, value: 100 },
  elven_bow: { id: 'elven_bow', name: 'Arco Élfico', type: 'weapon', rarity: 'rare', icon: '🏹', description: 'Fabricado por elfos mestres.', stats: { attack: 30, range: 5, critChance: 15 }, value: 1500 },
  titan_bow: { id: 'titan_bow', name: 'Arco do Titan', type: 'weapon', rarity: 'epic', icon: '🏹', description: 'Flechas que rasgam o ar como raios.', stats: { attack: 55, range: 6, critChance: 18, critDamage: 25 }, value: 5500 },

  bone_scythe: { id: 'bone_scythe', name: 'Foice de Osso', type: 'weapon', rarity: 'common', icon: '🦴', description: 'Foice rudimentar feita de ossos.', stats: { attack: 5, magicPower: 7, range: 4 }, value: 25 },
  cursed_staff: { id: 'cursed_staff', name: 'Cajado Amaldicoado', type: 'weapon', rarity: 'uncommon', icon: '☠', description: 'Pulsa com energia necrotica.', stats: { attack: 8, magicPower: 22, range: 5 }, value: 350 },
  soul_reaper: { id: 'soul_reaper', name: 'Ceifador de Almas', type: 'weapon', rarity: 'rare', icon: '☠', description: 'Colhe a vida dos vivos.', stats: { attack: 14, magicPower: 42, critChance: 10, range: 5 }, value: 1900 },
  lich_staff: { id: 'lich_staff', name: 'Cajado do Lich', type: 'weapon', rarity: 'epic', icon: '☠', description: 'O poder da morte em forma de cajado.', stats: { attack: 22, magicPower: 75, critChance: 16, critDamage: 30, range: 6 }, value: 6200 },

  wooden_staff: { id: 'wooden_staff', name: 'Cajado de Madeira', type: 'weapon', rarity: 'common', icon: '🪄', description: 'Um cajado basico para iniciantes.', stats: { attack: 4, magicPower: 8 }, value: 20 },
  iron_staff: { id: 'iron_staff', name: 'Cajado de Ferro', type: 'weapon', rarity: 'common', icon: '🪄', description: 'Um cajado reforçado com ferro.', stats: { attack: 6, magicPower: 18 }, value: 120 },
  arcane_staff: { id: 'arcane_staff', name: 'Cajado Arcano', type: 'weapon', rarity: 'rare', icon: '🪄', description: 'Carregado de energia magica.', stats: { attack: 10, magicPower: 40, critChance: 10 }, value: 1800 },
  titan_staff: { id: 'titan_staff', name: 'Cajado do Titan', type: 'weapon', rarity: 'epic', icon: '🪄', description: 'O poder arcano em estado puro.', stats: { attack: 18, magicPower: 70, critChance: 15, critDamage: 30 }, value: 6000 },

  // Paladino — maças sagradas
  holy_mace: { id: 'holy_mace', name: 'Maça Sagrada', type: 'weapon', rarity: 'common', icon: '🔨', description: 'Uma maça abençoada por luz divina.', stats: { attack: 9, defense: 3 }, value: 40 },
  blessed_hammer: { id: 'blessed_hammer', name: 'Martelo Abençoado', type: 'weapon', rarity: 'uncommon', icon: '🔨', description: 'Brilha com fervor sagrado.', stats: { attack: 17, defense: 6, maxHp: 30 }, value: 360 },
  divine_maul: { id: 'divine_maul', name: 'Malho Divino', type: 'weapon', rarity: 'rare', icon: '🔨', description: 'Esmaga o mal com poder celestial.', stats: { attack: 32, defense: 10, maxHp: 80, critChance: 8 }, value: 2000 },
  seraph_hammer: { id: 'seraph_hammer', name: 'Martelo do Serafim', type: 'weapon', rarity: 'epic', icon: '🔨', description: 'Forjado pela própria luz.', stats: { attack: 55, defense: 16, maxHp: 200, critChance: 12, critDamage: 25 }, value: 6500 },
  dawnbringer: { id: 'dawnbringer', name: 'Trazedor da Aurora', type: 'weapon', rarity: 'legendary', icon: '🔨', description: 'Banha os inimigos em luz purificadora.', stats: { attack: 110, defense: 30, maxHp: 400, critChance: 18, critDamage: 70 }, value: 27000 },

  // Assassino — adagas
  rusty_dagger: { id: 'rusty_dagger', name: 'Adaga Enferrujada', type: 'weapon', rarity: 'common', icon: '🔪', description: 'Pequena, rápida e mortal.', stats: { attack: 6, speed: 1, critChance: 10 }, value: 30 },
  twin_daggers: { id: 'twin_daggers', name: 'Adagas Gêmeas', type: 'weapon', rarity: 'uncommon', icon: '🔪', description: 'Um par de lâminas afiadas.', stats: { attack: 13, speed: 2, critChance: 18, range: 8 }, value: 320 },
  venom_fang: { id: 'venom_fang', name: 'Presa Venenosa', type: 'weapon', rarity: 'rare', icon: '🔪', description: 'Goteja toxina letal.', stats: { attack: 26, speed: 3, critChance: 24, critDamage: 30 }, value: 1900 },
  shadow_edge: { id: 'shadow_edge', name: 'Fio das Sombras', type: 'weapon', rarity: 'epic', icon: '🔪', description: 'Corta antes de ser visto.', stats: { attack: 46, speed: 4, critChance: 30, critDamage: 50 }, value: 6300 },
  nightreaver: { id: 'nightreaver', name: 'Devastador Noturno', type: 'weapon', rarity: 'legendary', icon: '🔪', description: 'A morte dança em suas mãos.', stats: { attack: 95, speed: 6, critChance: 40, critDamage: 110 }, value: 26500 },

  leather_armor: { id: 'leather_armor', name: 'Armadura de Couro', type: 'armor', rarity: 'common', icon: '🛡', description: 'Protecao basica de couro.', stats: { defense: 5, maxHp: 20 }, value: 60 },
  chainmail: { id: 'chainmail', name: 'Cota de Malha', type: 'armor', rarity: 'uncommon', icon: '🛡', description: 'Aneis metalicos entrelaçados.', stats: { defense: 12, maxHp: 40 }, value: 250 },
  plate_armor: { id: 'plate_armor', name: 'Armadura de Placas', type: 'armor', rarity: 'rare', icon: '🛡', description: 'Protecao maxima de metal.', stats: { defense: 25, maxHp: 80, speed: -1 }, value: 1000 },
  titan_armor: { id: 'titan_armor', name: 'Armadura do Titan', type: 'armor', rarity: 'epic', icon: '🛡', description: 'Forjada nos forges do abismo.', stats: { defense: 50, maxHp: 200, speed: -2 }, value: 5000 },

  leather_helmet: { id: 'leather_helmet', name: 'Capacete de Couro', type: 'helmet', rarity: 'common', icon: '⛑', description: 'Protecao basica para a cabeca.', stats: { defense: 3, maxHp: 10 }, value: 40 },
  iron_helmet: { id: 'iron_helmet', name: 'Capacete de Ferro', type: 'helmet', rarity: 'uncommon', icon: '⛑', description: 'Capacete de ferro solido.', stats: { defense: 8, maxHp: 25 }, value: 180 },
  titan_helmet: { id: 'titan_helmet', name: 'Elmo do Titan', type: 'helmet', rarity: 'epic', icon: '⛑', description: 'Protecao lendaria.', stats: { defense: 30, maxHp: 100 }, value: 4000 },

  leather_boots: { id: 'leather_boots', name: 'Botas de Couro', type: 'boots', rarity: 'common', icon: '👢', description: 'Botas confortaveis.', stats: { speed: 1, defense: 2 }, value: 40 },
  iron_boots: { id: 'iron_boots', name: 'Botas de Ferro', type: 'boots', rarity: 'uncommon', icon: '👢', description: 'Botas pesadas mas resistentes.', stats: { speed: -1, defense: 8 }, value: 150 },
  swift_boots: { id: 'swift_boots', name: 'Botas Velozes', type: 'boots', rarity: 'rare', icon: '👢', description: 'Encantadas para maior velocidade.', stats: { speed: 4, defense: 4 }, value: 800 },

  copper_ring: { id: 'copper_ring', name: 'Anel de Cobre', type: 'ring', rarity: 'common', icon: '💍', description: 'Um simples anel de cobre.', stats: { maxMp: 10 }, value: 50 },
  magic_ring: { id: 'magic_ring', name: 'Anel Magico', type: 'ring', rarity: 'uncommon', icon: '💍', description: 'Um anel com encantamento basico.', stats: { maxMp: 30, magicPower: 8 }, value: 300 },
  power_ring: { id: 'power_ring', name: 'Anel do Poder', type: 'ring', rarity: 'rare', icon: '💍', description: 'Amplifica o poder do portador.', stats: { maxHp: 50, maxMp: 50, attack: 10, critChance: 5 }, value: 1500 },

  small_potion: { id: 'small_potion', name: 'Pocao Pequena', type: 'consumable', rarity: 'common', icon: '🧪', description: 'Restaura 50 HP.', stats: { maxHp: 50 }, stackable: true, quantity: 1, value: 20 },
  potion: { id: 'potion', name: 'Pocao de Cura', type: 'consumable', rarity: 'common', icon: '🧪', description: 'Restaura 120 HP.', stats: { maxHp: 120 }, stackable: true, quantity: 1, value: 50 },
  great_potion: { id: 'great_potion', name: 'Pocao Grande', type: 'consumable', rarity: 'uncommon', icon: '🧪', description: 'Restaura 300 HP.', stats: { maxHp: 300 }, stackable: true, quantity: 1, value: 120 },
  mana_potion: { id: 'mana_potion', name: 'Elixir de Mana', type: 'consumable', rarity: 'common', icon: '🔮', description: 'Restaura 50 MP.', stats: { maxMp: 50 }, stackable: true, quantity: 1, value: 30 },

  // Legendary items
  void_blade: { id: 'void_blade', name: 'Lâmina do Vazio', type: 'weapon', rarity: 'legendary', icon: '🗡', description: 'Forjada nas profundezas do Abismo Eterno.', stats: { attack: 120, critChance: 20, critDamage: 80, speed: 1 }, value: 25000 },
  soul_staff: { id: 'soul_staff', name: 'Cajado das Almas', type: 'weapon', rarity: 'legendary', icon: '🪄', description: 'Alimentado pela essência das almas perdidas.', stats: { attack: 60, magicPower: 150, maxMp: 200, critChance: 15 }, value: 28000 },
  abyss_armor: { id: 'abyss_armor', name: 'Armadura do Abismo', type: 'armor', rarity: 'legendary', icon: '🛡', description: 'Tecida das trevas profundas.', stats: { defense: 90, maxHp: 500, speed: -1 }, value: 30000 },
  ancient_bow: { id: 'ancient_bow', name: 'Arco Ancião', type: 'weapon', rarity: 'legendary', icon: '🏹', description: 'Fabricado pela Floresta Antiga.', stats: { attack: 100, critChance: 25, critDamage: 100, range: 80 }, value: 26000 },
  treant_ring: { id: 'treant_ring', name: 'Anel do Treante', type: 'ring', rarity: 'epic', icon: '💍', description: 'A essência da floresta concentrada.', stats: { maxHp: 200, defense: 20, speed: 1 }, value: 8000 },
  vampire_cloak: { id: 'vampire_cloak', name: 'Manto Vampírico', type: 'armor', rarity: 'epic', icon: '🛡', description: 'Absorve a vitalidade dos inimigos.', stats: { defense: 40, maxHp: 300, critChance: 10 }, value: 12000 },
  crystal_helm: { id: 'crystal_helm', name: 'Elmo de Cristal', type: 'helmet', rarity: 'epic', icon: '⛑', description: 'Cristalizado nas energias do abismo.', stats: { defense: 40, maxMp: 150, magicPower: 40 }, value: 10000 },

  void_crystal: { id: 'void_crystal', name: 'Cristal do Vazio', type: 'material', rarity: 'rare', icon: '🔷', description: 'Fragmento do Abismo Eterno.', stats: {}, stackable: true, quantity: 1, value: 150 },
  ancient_bark_piece: { id: 'ancient_bark_piece', name: 'Casca Ancião', type: 'material', rarity: 'uncommon', icon: '🪵', description: 'Da Floresta Antiga.', stats: {}, stackable: true, quantity: 1, value: 60 },
  ghost_essence: { id: 'ghost_essence', name: 'Essência Fantasmal', type: 'material', rarity: 'rare', icon: '👻', description: 'Resíduo de um Fantasma.', stats: {}, stackable: true, quantity: 1, value: 200 },
  slime_gel: { id: 'slime_gel', name: 'Gel de Slime', type: 'material', rarity: 'common', icon: '💚', description: 'Material de crafting basico.', stats: {}, stackable: true, quantity: 1, value: 5 },
  bone_shard: { id: 'bone_shard', name: 'Fragmento de Osso', type: 'material', rarity: 'common', icon: '🦴', description: 'Um estilhaço de osso.', stats: {}, stackable: true, quantity: 1, value: 8 },
  wolf_pelt: { id: 'wolf_pelt', name: 'Pele de Lobo', type: 'material', rarity: 'common', icon: '🐺', description: 'Pele quente de lobo.', stats: {}, stackable: true, quantity: 1, value: 15 },
  demon_horn: { id: 'demon_horn', name: 'Chifre Demonico', type: 'material', rarity: 'rare', icon: '😈', description: 'Chifre de um demonio.', stats: {}, stackable: true, quantity: 1, value: 200 },
  dragon_scale: { id: 'dragon_scale', name: 'Escama de Dragao', type: 'material', rarity: 'epic', icon: '🐉', description: 'Escama quase indestrutivel.', stats: {}, stackable: true, quantity: 1, value: 1000 },
}

// ─── Monster Definitions ────────────────────────────────────────────────────

// Multiplicadores de poder por tier de elite
const ELITE_MULT: Record<EliteTier, { hp: number; atk: number; xp: number; gold: number }> = {
  normal:   { hp: 1,    atk: 1,    xp: 1,   gold: 1 },
  elite:    { hp: 2.2,  atk: 1.5,  xp: 2.5, gold: 2.5 },
  champion: { hp: 4,    atk: 2.1,  xp: 5,   gold: 5 },
  boss:     { hp: 9,    atk: 3.2,  xp: 12,  gold: 12 },
}

const ELITE_PREFIX: Record<EliteTier, string> = {
  normal: '', elite: 'Elite ', champion: 'Campeao ', boss: 'CHEFE ',
}

const RANGED_TYPES: MonsterType[] = ['archer_enemy', 'mage_enemy', 'witch', 'ghost']

// DIFICULDADE 5x - multiplicadores globais
const DIFF_HP = 5.0
const DIFF_ATK = 4.0
const DIFF_DEF = 2.5

export function createMonster(type: MonsterType, level: number, x: number, y: number, elite: EliteTier = 'normal'): Monster {
  const templates: Record<MonsterType, Omit<Monster, 'id' | 'position' | 'targetPosition' | 'animFrame' | 'animTimer' | 'isDead' | 'deathTimer' | 'isMoving' | 'isAttacking' | 'attackCooldown' | 'isAggrod' | 'direction' | 'attackRange' | 'isRanged' | 'elite'>> = {
    slime: { type: 'slime', name: 'Slime', level, hp: 20 * level, maxHp: 20 * level, attack: 3 * level, defense: 1, speed: 1.5, xpReward: 10 * level, goldReward: 2 * level, aggroRange: 120, drops: [{ item: { ...ITEMS.slime_gel, quantity: 1 }, chance: 0.7 }, { item: { ...ITEMS.small_potion, quantity: 1 }, chance: 0.15 }] },
    skeleton: { type: 'skeleton', name: 'Esqueleto', level, hp: 30 * level, maxHp: 30 * level, attack: 7 * level, defense: 3, speed: 2, xpReward: 18 * level, goldReward: 5 * level, aggroRange: 150, drops: [{ item: { ...ITEMS.bone_shard, quantity: 1 }, chance: 0.8 }, { item: { ...ITEMS.iron_sword, quantity: 1 }, chance: 0.05 }] },
    goblin: { type: 'goblin', name: 'Goblin', level, hp: 25 * level, maxHp: 25 * level, attack: 6 * level, defense: 2, speed: 2.5, xpReward: 15 * level, goldReward: 8 * level, aggroRange: 140, drops: [{ item: { ...ITEMS.small_potion, quantity: 1 }, chance: 0.3 }, { item: { ...ITEMS.leather_armor, quantity: 1 }, chance: 0.04 }] },
    orc: { type: 'orc', name: 'Orc', level, hp: 60 * level, maxHp: 60 * level, attack: 12 * level, defense: 6, speed: 1.8, xpReward: 30 * level, goldReward: 15 * level, aggroRange: 130, drops: [{ item: { ...ITEMS.chainmail, quantity: 1 }, chance: 0.08 }, { item: { ...ITEMS.potion, quantity: 1 }, chance: 0.25 }] },
    wolf: { type: 'wolf', name: 'Lobo', level, hp: 35 * level, maxHp: 35 * level, attack: 9 * level, defense: 2, speed: 3.5, xpReward: 20 * level, goldReward: 6 * level, aggroRange: 160, drops: [{ item: { ...ITEMS.wolf_pelt, quantity: 1 }, chance: 0.75 }, { item: { ...ITEMS.leather_boots, quantity: 1 }, chance: 0.06 }] },
    spider: { type: 'spider', name: 'Aranha Venenosa', level, hp: 28 * level, maxHp: 28 * level, attack: 8 * level, defense: 2, speed: 2.8, xpReward: 22 * level, goldReward: 7 * level, aggroRange: 110, drops: [{ item: { ...ITEMS.mana_potion, quantity: 1 }, chance: 0.2 }, { item: { ...ITEMS.copper_ring, quantity: 1 }, chance: 0.04 }] },
    zombie: { type: 'zombie', name: 'Zumbi', level, hp: 45 * level, maxHp: 45 * level, attack: 8 * level, defense: 4, speed: 1.2, xpReward: 25 * level, goldReward: 10 * level, aggroRange: 100, drops: [{ item: { ...ITEMS.bone_shard, quantity: 1 }, chance: 0.5 }, { item: { ...ITEMS.potion, quantity: 1 }, chance: 0.2 }] },
    demon: { type: 'demon', name: 'Demonio', level, hp: 80 * level, maxHp: 80 * level, attack: 18 * level, defense: 8, speed: 2.2, xpReward: 50 * level, goldReward: 30 * level, aggroRange: 170, drops: [{ item: { ...ITEMS.demon_horn, quantity: 1 }, chance: 0.5 }, { item: { ...ITEMS.great_potion, quantity: 1 }, chance: 0.3 }, { item: { ...ITEMS.titan_armor, quantity: 1 }, chance: 0.02 }] },
    dragon: { type: 'dragon', name: 'Dragao Antigo', level, hp: 200 * level, maxHp: 200 * level, attack: 35 * level, defense: 15, speed: 1.5, xpReward: 200 * level, goldReward: 200 * level, aggroRange: 200, drops: [{ item: { ...ITEMS.dragon_scale, quantity: 1 }, chance: 0.8 }, { item: { ...ITEMS.titan_sword, quantity: 1 }, chance: 0.05 }, { item: { ...ITEMS.titan_armor, quantity: 1 }, chance: 0.05 }] },
    troll: { type: 'troll', name: 'Troll da Floresta', level, hp: 120 * level, maxHp: 120 * level, attack: 22 * level, defense: 10, speed: 1.6, xpReward: 80 * level, goldReward: 50 * level, aggroRange: 140, drops: [{ item: { ...ITEMS.great_potion, quantity: 1 }, chance: 0.35 }, { item: { ...ITEMS.plate_armor, quantity: 1 }, chance: 0.04 }] },
    witch: { type: 'witch', name: 'Bruxa Sombria', level, hp: 55 * level, maxHp: 55 * level, attack: 15 * level, defense: 5, speed: 2.0, xpReward: 40 * level, goldReward: 25 * level, aggroRange: 180, drops: [{ item: { ...ITEMS.arcane_staff, quantity: 1 }, chance: 0.06 }, { item: { ...ITEMS.mana_potion, quantity: 1 }, chance: 0.4 }, { item: { ...ITEMS.magic_ring, quantity: 1 }, chance: 0.05 }] },
    knight_enemy: { type: 'knight_enemy', name: 'Cavaleiro das Trevas', level, hp: 70 * level, maxHp: 70 * level, attack: 16 * level, defense: 12, speed: 2.0, xpReward: 60 * level, goldReward: 40 * level, aggroRange: 150, drops: [{ item: { ...ITEMS.knight_blade, quantity: 1 }, chance: 0.05 }, { item: { ...ITEMS.plate_armor, quantity: 1 }, chance: 0.05 }, { item: { ...ITEMS.potion, quantity: 1 }, chance: 0.4 }] },
    archer_enemy: { type: 'archer_enemy', name: 'Arqueiro Sombrio', level, hp: 40 * level, maxHp: 40 * level, attack: 14 * level, defense: 6, speed: 3.0, xpReward: 45 * level, goldReward: 30 * level, aggroRange: 200, drops: [{ item: { ...ITEMS.elven_bow, quantity: 1 }, chance: 0.04 }, { item: { ...ITEMS.leather_armor, quantity: 1 }, chance: 0.1 }] },
    mage_enemy: { type: 'mage_enemy', name: 'Mago das Sombras', level, hp: 35 * level, maxHp: 35 * level, attack: 12 * level, defense: 4, speed: 2.5, xpReward: 55 * level, goldReward: 35 * level, aggroRange: 190, drops: [{ item: { ...ITEMS.arcane_staff, quantity: 1 }, chance: 0.05 }, { item: { ...ITEMS.mana_potion, quantity: 1 }, chance: 0.5 }, { item: { ...ITEMS.magic_ring, quantity: 1 }, chance: 0.04 }] },
      ghost: { type: 'ghost', name: 'Fantasma', level, hp: 30 * level, maxHp: 30 * level, attack: 18 * level, defense: 2, speed: 2.8, xpReward: 50 * level, goldReward: 28 * level, aggroRange: 170, drops: [{ item: { ...ITEMS.mana_potion, quantity: 1 }, chance: 0.5 }, { item: { ...ITEMS.soul_staff, quantity: 1 }, chance: 0.002 }, { item: { ...ITEMS.void_crystal, quantity: 1 }, chance: 0.25 }] },
    vampire: { type: 'vampire', name: 'Vampiro', level, hp: 60 * level, maxHp: 60 * level, attack: 20 * level, defense: 8, speed: 3.2, xpReward: 70 * level, goldReward: 50 * level, aggroRange: 160, drops: [{ item: { ...ITEMS.magic_ring, quantity: 1 }, chance: 0.08 }, { item: { ...ITEMS.potion, quantity: 1 }, chance: 0.4 }, { item: { ...ITEMS.vampire_cloak, quantity: 1 }, chance: 0.004 }] },
    treant: { type: 'treant', name: 'Treante', level, hp: 90 * level, maxHp: 90 * level, attack: 22 * level, defense: 15, speed: 1.4, xpReward: 80 * level, goldReward: 60 * level, aggroRange: 130, drops: [{ item: { ...ITEMS.iron_sword, quantity: 1 }, chance: 0.03 }, { item: { ...ITEMS.potion, quantity: 1 }, chance: 0.3 }, { item: { ...ITEMS.treant_ring, quantity: 1 }, chance: 0.006 }, { item: { ...ITEMS.ancient_bow, quantity: 1 }, chance: 0.001 }, { item: { ...ITEMS.ancient_bark_piece, quantity: 1 }, chance: 0.35 }] },
  }

  const template = templates[type]
  const mult = ELITE_MULT[elite]
  const isRanged = RANGED_TYPES.includes(type)

  const maxHp = Math.round(template.maxHp * DIFF_HP * mult.hp)
  const attack = Math.round(template.attack * DIFF_ATK * mult.atk)
  const defense = Math.round(template.defense * DIFF_DEF + level * 2)
  const eliteScale = elite === 'normal' ? 1 : elite === 'elite' ? 1.15 : elite === 'champion' ? 1.3 : 1.6

  return {
    ...template,
    name: `${ELITE_PREFIX[elite]}${template.name}`,
    maxHp,
    hp: maxHp,
    attack,
    defense,
    xpReward: Math.round(template.xpReward * mult.xp * 1.5),
    goldReward: Math.round(template.goldReward * mult.gold * 1.5),
    aggroRange: Math.round(template.aggroRange * (isRanged ? 1.3 : 1.1) * 1.3),
    speed: template.speed * (elite === 'boss' ? 0.9 : 1) * 1.4,
    attackRange: isRanged ? 220 : 42 + Math.round(eliteScale * 4),
    isRanged,
    elite,
    id: `${type}_${Date.now()}_${Math.random().toString(36).slice(2)}`,
    position: { x, y },
    targetPosition: { x, y },
    direction: 'down',
    isMoving: false,
    isAttacking: false,
    attackCooldown: 0,
    isAggrod: false,
    animFrame: Math.random() * 60,
    animTimer: 0,
    isDead: false,
    deathTimer: 0,
  }
}

export function rollEliteTier(bossChance = 0): EliteTier {
  const r = Math.random()
  if (bossChance > 0 && r < bossChance) return 'boss'
  if (r < 0.08) return 'champion'
  if (r < 0.28) return 'elite'
  return 'normal'
}

// ─── Map Generation ─────────────────────────────────────────────────────────

const NON_WALKABLE: TileType[] = [
  'water', 'deepwater', 'wall', 'dungeon_wall', 'dungeon_brick', 'lava', 'tree', 'rock',
  'house_wall', 'house_roof', 'fountain', 'lamp_post', 'market_stall', 'fence',
  'ice', 'frozen_tree', 'ice_rock', 'volcanic_rock', 'obsidian', 'volcanic_vent',
  'crystal_wall', 'ruin_wall', 'sky_void', 'cobweb',
  'abyss_wall', 'void',
  'palm_tree', 'fungal_wall', 'giant_mushroom', 'canyon_rock', 'mesa_stone',
]

function makeTile(type: TileType, walkableOverride?: boolean): Tile {
  const walkable = walkableOverride ?? !NON_WALKABLE.includes(type)
  return { type, walkable, transparent: true }
}

export function generateMap(id: string): GameMap {
  switch (id) {
    case 'city': return generateCityMap()
    case 'forest': return generateForestMap()
    case 'dungeon': return generateDungeonMap()
    case 'desert': return generateDesertMap()
    case 'swamp': return generateSwampMap()
    case 'tundra': return generateTundraMap()
    case 'volcano': return generateVolcanoMap()
    case 'abyss': return generateAbyssMap()
    case 'deepforest': return generateDeepForestMap()
    // Crystal Cave (3 floors)
    case 'crystal1': return generateCrystalCaveMap(1)
    case 'crystal2': return generateCrystalCaveMap(2)
    case 'crystal3': return generateCrystalCaveMap(3)
    // Haunted Ruins (3 floors)
    case 'haunted1': return generateHauntedRuinsMap(1)
    case 'haunted2': return generateHauntedRuinsMap(2)
    case 'haunted3': return generateHauntedRuinsMap(3)
    // Sky Realm (3 floors)
    case 'sky1': return generateSkyRealmMap(1)
    case 'sky2': return generateSkyRealmMap(2)
    case 'sky3': return generateSkyRealmMap(3)
    // Praia Dourada (4 floors)
    case 'beach1': return generateBeachMap(1)
    case 'beach2': return generateBeachMap(2)
    case 'beach3': return generateBeachMap(3)
    case 'beach4': return generateBeachMap(4)
    // Cavernas Fúngicas (4 floors)
    case 'fungal1': return generateFungalMap(1)
    case 'fungal2': return generateFungalMap(2)
    case 'fungal3': return generateFungalMap(3)
    case 'fungal4': return generateFungalMap(4)
    // Cânion Carmesim (4 floors)
    case 'canyon1': return generateCanyonMap(1)
    case 'canyon2': return generateCanyonMap(2)
    case 'canyon3': return generateCanyonMap(3)
    case 'canyon4': return generateCanyonMap(4)
    default: return generateCityMap()
  }
}

// ─── City Map ─────────────────────────────────────────────────────────────────

function generateCityMap(): GameMap {
  // City reduced ~6x in area (250x250 -> 100x100) for tighter, faster traversal.
  const W = 100, H = 100
  const tiles: Tile[][] = []

  for (let y = 0; y < H; y++) {
    tiles[y] = []
    for (let x = 0; x < W; x++) {
      const isGarden = (x + y) % 7 === 0 || (x * 2 + y) % 11 === 3
      tiles[y][x] = makeTile(isGarden ? 'garden' : 'grass')
    }
  }

  for (let x = 0; x < W; x++) {
    tiles[0][x] = makeTile('wall')
    tiles[H - 1][x] = makeTile('wall')
  }
  for (let y = 0; y < H; y++) {
    tiles[y][0] = makeTile('wall')
    tiles[y][W - 1] = makeTile('wall')
  }

  // Two cross roads
  const roadsY = [25, 50, 75]
  const roadsX = [25, 50, 75]
  for (let x = 1; x < W - 1; x++) {
    for (const ry of roadsY) {
      tiles[ry][x] = makeTile('cobblestone')
      tiles[ry + 1][x] = makeTile('cobblestone')
    }
  }
  for (let y = 1; y < H - 1; y++) {
    for (const rx of roadsX) {
      tiles[y][rx] = makeTile('cobblestone')
      tiles[y][rx + 1] = makeTile('cobblestone')
    }
  }

  // Central plaza with fountain
  const cx = 50, cy = 50
  for (let dy = -3; dy <= 3; dy++) {
    for (let dx = -3; dx <= 3; dx++) {
      tiles[cy + dy][cx + dx] = makeTile('cobblestone')
    }
  }
  tiles[cy][cx] = makeTile('fountain')
  tiles[cy - 4][cx - 4] = makeTile('lamp_post')
  tiles[cy - 4][cx + 4] = makeTile('lamp_post')
  tiles[cy + 4][cx - 4] = makeTile('lamp_post')
  tiles[cy + 4][cx + 4] = makeTile('lamp_post')

  const placeHouse = (hx: number, hy: number, w: number, h: number) => {
    for (let y = hy; y < hy + h; y++) {
      for (let x = hx; x < hx + w; x++) {
        if (x <= 0 || y <= 0 || x >= W - 1 || y >= H - 1) continue
        if (y === hy + h - 1) tiles[y][x] = makeTile('house_wall')
        else tiles[y][x] = makeTile('house_roof')
      }
    }
    const doorX = hx + Math.floor(w / 2)
    if (doorX > 0 && doorX < W - 1 && hy + h - 1 < H - 1) {
      tiles[hy + h - 1][doorX] = makeTile('house_door')
    }
  }

  // Compact house ring around the plaza, plus border houses.
  const houseSpots: [number, number, number, number][] = [
    // North row
    [4, 4, 5, 4], [12, 4, 4, 4], [19, 4, 5, 4], [30, 4, 4, 4],
    [38, 4, 5, 4], [56, 4, 5, 4], [64, 4, 4, 4], [72, 4, 5, 4],
    [80, 4, 4, 4], [87, 4, 5, 4],
    // South row
    [4, 92, 5, 4], [12, 92, 4, 4], [19, 92, 5, 4], [30, 92, 4, 4],
    [38, 92, 5, 4], [56, 92, 5, 4], [64, 92, 4, 4], [72, 92, 5, 4],
    [80, 92, 4, 4], [87, 92, 5, 4],
    // West column
    [4, 14, 5, 4], [4, 30, 5, 4], [4, 38, 5, 4],
    [4, 56, 5, 4], [4, 64, 5, 4], [4, 80, 5, 4],
    // East column
    [88, 14, 5, 4], [88, 30, 5, 4], [88, 38, 5, 4],
    [88, 56, 5, 4], [88, 64, 5, 4], [88, 80, 5, 4],
    // Inner blocks
    [33, 33, 5, 4], [60, 33, 5, 4], [33, 60, 5, 4], [60, 60, 5, 4],
    [16, 45, 4, 4], [80, 45, 4, 4], [45, 16, 4, 4], [45, 80, 4, 4],
  ]
  for (const [hx, hy, w, h] of houseSpots) {
    placeHouse(hx, hy, w, h)
  }

  // Market stalls around plaza
  tiles[cy - 2][cx - 2] = makeTile('market_stall')
  tiles[cy - 2][cx + 2] = makeTile('market_stall')
  tiles[cy + 2][cx - 2] = makeTile('market_stall')
  tiles[cy + 2][cx + 2] = makeTile('market_stall')

  for (const [lx, ly] of [[25, 6], [75, 6], [6, 50], [94, 50], [25, 94], [75, 94]] as const) {
    if (tiles[ly]?.[lx]?.walkable) tiles[ly][lx] = makeTile('lamp_post')
  }

  // Portal next to fountain — leads to forest/biome hub
  tiles[cy][cx + 6] = makeTile('portal')

  // Guarantee walkable spawn area
  for (let dy = -2; dy <= 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      tiles[cy + dy][cx + dx] = makeTile('cobblestone')
    }
  }
  tiles[cy][cx] = makeTile('fountain')

  // Light monsters in outskirts
  const monsters: Monster[] = []
  const outskirts: [number, number][] = [
    [8, 8], [92, 8], [8, 92], [92, 92],
    [50, 8], [50, 92], [8, 50], [92, 50],
    [20, 15], [80, 15], [20, 85], [80, 85],
  ]
  for (const [mx, my] of outskirts) {
    const type = ['slime', 'goblin', 'wolf'][Math.floor(Math.random() * 3)] as MonsterType
    const level = 1 + Math.floor(Math.random() * 3)
    monsters.push(createMonster(type, level, mx * 32, my * 32, 'normal'))
  }

  return {
    id: 'city', name: 'Cidade de Valor',
    width: W, height: H, tiles, monsters,
    spawnPoints: [{ x: (cx + 1) * 32, y: (cy + 1) * 32 }, { x: (cx - 1) * 32, y: (cy - 1) * 32 }],
    ambience: 'city', musicTheme: 'city',
    minLevel: 1,
  }
}

// ─── Forest Map 5x larger ───────────────────────────────────────────────────

function generateForestMap(): GameMap {
  const W = 320, H = 320
  const tiles: Tile[][] = []

  for (let y = 0; y < H; y++) {
    tiles[y] = []
    for (let x = 0; x < W; x++) {
      const v = (Math.sin(x * 0.1) + Math.cos(y * 0.1) + 2) / 4
      let type: TileType = 'grass'
      if (v < 0.2) type = 'water'
      else if (v < 0.3) type = 'sand'
      else if (v < 0.4) type = 'dirt'
      else if (v > 0.8) type = 'tree'
      else if (v > 0.7) {
        type = (x + y) % 3 === 0 ? 'rock' : ((x + y) % 5 === 0 ? 'tall_grass' : 'grass')
      } else if (v > 0.6) {
        type = (x * y) % 7 === 0 ? 'flower' : 'grass'
      } else {
        type = (x + y) % 10 === 0 ? 'tall_grass' : 'grass'
      }
      tiles[y][x] = makeTile(type)
    }
  }

  for (let x = 0; x < W; x++) {
    if (tiles[H/2][x].walkable) tiles[H/2][x] = makeTile('road')
    if (tiles[H/2+1][x].walkable) tiles[H/2+1][x] = makeTile('road')
  }
  for (let y = 0; y < H; y++) {
    if (tiles[y][W/2].walkable) tiles[y][W/2] = makeTile('road')
  }

  // Portal at city entrance
  tiles[60][60] = makeTile('portal')

  // Many monsters scattered across the massive forest
  const monsters: Monster[] = []
  const spawnGroups: { type: MonsterType; count: number; minLvl: number; maxLvl: number; zones: [number,number,number,number][] }[] = [
    { type: 'slime', count: 20, minLvl: 2, maxLvl: 5, zones: [[10,10,80,80],[220,10,310,80],[10,220,100,310],[220,220,310,310]] },
    { type: 'wolf', count: 18, minLvl: 3, maxLvl: 6, zones: [[30,30,120,120],[180,30,290,120],[30,180,130,290],[180,180,290,290]] },
    { type: 'goblin', count: 15, minLvl: 2, maxLvl: 5, zones: [[50,20,140,90],[200,20,300,100],[20,150,100,240],[220,150,300,240]] },
    { type: 'spider', count: 12, minLvl: 3, maxLvl: 6, zones: [[80,80,160,160],[160,80,240,160],[80,160,160,240],[160,160,240,240]] },
    { type: 'skeleton', count: 10, minLvl: 4, maxLvl: 7, zones: [[100,100,220,220]] },
    { type: 'troll', count: 8, minLvl: 5, maxLvl: 8, zones: [[120,120,200,200]] },
  ]

  for (const group of spawnGroups) {
    for (let i = 0; i < group.count; i++) {
      const zone = group.zones[Math.floor(Math.random() * group.zones.length)]
      const [x1, y1, x2, y2] = zone
      const px = x1 + Math.floor(Math.random() * (x2 - x1))
      const py = y1 + Math.floor(Math.random() * (y2 - y1))
      const lvl = group.minLvl + Math.floor(Math.random() * (group.maxLvl - group.minLvl + 1))
      const elite = rollEliteTier(0.005)
      monsters.push(createMonster(group.type, lvl, px * 32, py * 32, elite))
    }
  }

  // Boss at far corner
  monsters.push(createMonster('troll', 10, (W - 20) * 32, (H - 20) * 32, 'boss'))
  // Champions
  for (let i = 0; i < 4; i++) {
    const px = 80 + Math.floor(Math.random() * (W - 160))
    const py = 80 + Math.floor(Math.random() * (H - 160))
    const type = ['wolf', 'goblin', 'skeleton', 'spider', 'troll'][Math.floor(Math.random() * 5)] as MonsterType
    monsters.push(createMonster(type, 7, px * 32, py * 32, 'champion'))
  }

  return {
    id: 'forest', name: 'Floresta das Sombras',
    width: W, height: H, tiles, monsters,
    spawnPoints: [{ x: 32 * 5, y: 32 * 5 }, { x: 32 * 10, y: 32 * 10 }],
    ambience: 'forest', musicTheme: 'forest',
  }
}

// ─── Dungeon Map 5x larger ──────────────────────────────────────────────────

function generateDungeonMap(): GameMap {
  const W = 240, H = 240
  const tiles: Tile[][] = []

  for (let y = 0; y < H; y++) {
    tiles[y] = []
    for (let x = 0; x < W; x++) {
      tiles[y][x] = makeTile('dungeon_wall')
    }
  }

  const roomCount = 80
  const rooms: { x: number; y: number; w: number; h: number }[] = []
  const rng = (seed: number) => {
    let s = seed
    return () => { s = (s * 16807 + 0) % 2147483647; return (s - 1) / 2147483646 }
  }
  const rand = rng(42)

  for (let i = 0; i < roomCount; i++) {
    const w = 5 + Math.floor(rand() * 8)
    const h = 4 + Math.floor(rand() * 6)
    const x = 2 + Math.floor(rand() * (W - w - 4))
    const y = 2 + Math.floor(rand() * (H - h - 4))
    rooms.push({ x, y, w, h })
  }

  for (const room of rooms) {
    for (let y = room.y; y < room.y + room.h; y++) {
      for (let x = room.x; x < room.x + room.w; x++) {
        if (x >= 0 && x < W && y >= 0 && y < H) {
          tiles[y][x] = makeTile('dungeon_floor')
        }
      }
    }
  }

  for (let i = 1; i < rooms.length; i++) {
    const r1 = rooms[i - 1]
    const r2 = rooms[i]
    const x1 = Math.floor(r1.x + r1.w / 2)
    const y1 = Math.floor(r1.y + r1.h / 2)
    const x2 = Math.floor(r2.x + r2.w / 2)
    const y2 = Math.floor(r2.y + r2.h / 2)
    for (let x = Math.min(x1, x2); x <= Math.max(x1, x2); x++) {
      if (x >= 0 && x < W && y1 >= 0 && y1 < H) tiles[y1][x] = makeTile('dungeon_floor')
    }
    for (let y = Math.min(y1, y2); y <= Math.max(y1, y2); y++) {
      if (y >= 0 && y < H && x2 >= 0 && x2 < W) tiles[y][x2] = makeTile('dungeon_floor')
    }
  }

  const lastRoom = rooms[rooms.length - 1]
  tiles[Math.floor(lastRoom.y + lastRoom.h/2)][Math.floor(lastRoom.x + lastRoom.w/2)] = makeTile('portal')

  const monsters: Monster[] = []
  for (let i = 1; i < rooms.length; i++) {
    const room = rooms[i]
    const count = 1 + Math.floor(rand() * 2)
    for (let j = 0; j < count; j++) {
      const px = room.x + 1 + Math.floor(rand() * (room.w - 2))
      const py = room.y + 1 + Math.floor(rand() * (room.h - 2))
      const typePool = ['skeleton', 'zombie', 'orc', 'knight_enemy', 'mage_enemy', 'witch']
      const type = typePool[Math.floor(rand() * typePool.length)] as MonsterType
      const lvl = 5 + Math.floor(rand() * 8)
      const elite = rollEliteTier(0.01)
      monsters.push(createMonster(type, lvl, px * 32, py * 32, elite))
    }
  }

  monsters.push(createMonster('demon', 15, Math.floor(lastRoom.x + lastRoom.w / 2) * 32, Math.floor(lastRoom.y + lastRoom.h / 2) * 32, 'boss'))

  return {
    id: 'dungeon', name: 'Masmorra das Trevas',
    width: W, height: H, tiles, monsters,
    spawnPoints: [{ x: rooms[0].x * 32 + 32, y: rooms[0].y * 32 + 32 }],
    ambience: 'dungeon', musicTheme: 'dungeon',
    minLevel: 5,
  }
}

// ─── Desert Map 5x larger ───────────────────────────────────────────────────

function generateDesertMap(): GameMap {
  const W = 300, H = 300
  const tiles: Tile[][] = []

  for (let y = 0; y < H; y++) {
    tiles[y] = []
    for (let x = 0; x < W; x++) {
      const v = (Math.sin(x * 0.08) * Math.cos(y * 0.08) + 1) / 2
      let type: TileType = 'sand'
      if (v < 0.15) type = 'lava'
      else if (v < 0.2) type = 'stone'
      else if (v > 0.75) type = 'rock'
      tiles[y][x] = makeTile(type)
    }
  }

  const ox = Math.floor(W / 2), oy = Math.floor(H / 2)
  for (let dy = -5; dy <= 5; dy++) {
    for (let dx = -5; dx <= 5; dx++) {
      if (dx*dx+dy*dy <= 20) tiles[oy+dy][ox+dx] = makeTile('water')
      else if (dx*dx+dy*dy <= 30) tiles[oy+dy][ox+dx] = makeTile('grass')
    }
  }
  tiles[oy][ox + 6] = makeTile('portal')

  const monsters: Monster[] = []
  const spawnGroups: { type: MonsterType; count: number; minLvl: number; maxLvl: number }[] = [
    { type: 'goblin', count: 22, minLvl: 8, maxLvl: 12 },
    { type: 'orc', count: 20, minLvl: 9, maxLvl: 13 },
    { type: 'demon', count: 14, minLvl: 10, maxLvl: 14 },
    { type: 'troll', count: 10, minLvl: 11, maxLvl: 14 },
  ]

  for (const group of spawnGroups) {
    for (let i = 0; i < group.count; i++) {
      const px = 20 + Math.floor(Math.random() * (W - 40))
      const py = 20 + Math.floor(Math.random() * (H - 40))
      const lvl = group.minLvl + Math.floor(Math.random() * (group.maxLvl - group.minLvl + 1))
      const elite = rollEliteTier(0.02)
      monsters.push(createMonster(group.type, lvl, px * 32, py * 32, elite))
    }
  }

  for (let i = 0; i < 5; i++) {
    const px = 30 + Math.floor(Math.random() * (W - 60))
    const py = 30 + Math.floor(Math.random() * (H - 60))
    const type = ['orc', 'demon', 'troll'][Math.floor(Math.random() * 3)] as MonsterType
    monsters.push(createMonster(type, 14, px * 32, py * 32, 'champion'))
  }

  monsters.push(createMonster('demon', 20, (W - 15) * 32, (H - 15) * 32, 'boss'))

  return {
    id: 'desert', name: 'Deserto das Chamas',
    width: W, height: H, tiles, monsters,
    spawnPoints: [{ x: ox * 32, y: oy * 32 }],
    ambience: 'desert', musicTheme: 'desert',
    minLevel: 8,
  }
}

// ─── Swamp Map 5x larger ────────────────────────────────────────────────────

function generateSwampMap(): GameMap {
  const W = 280, H = 280
  const tiles: Tile[][] = []

  for (let y = 0; y < H; y++) {
    tiles[y] = []
    for (let x = 0; x < W; x++) {
      const v = (Math.sin(x * 0.1 + y * 0.05) * Math.cos(x * 0.05 + y * 0.1) + 1) / 2
      let type: TileType = 'grass'
      if (v < 0.35) type = 'water'
      else if (v < 0.42) type = 'dirt'
      else if (v > 0.7) type = 'tree'
      else if (v > 0.6) type = 'tall_grass'
      else if ((x + y) % 12 === 0) type = 'flower'
      tiles[y][x] = makeTile(type)
    }
  }

  tiles[40][40] = makeTile('portal')

  const monsters: Monster[] = []
  const spawnGroups: { type: MonsterType; count: number; minLvl: number; maxLvl: number }[] = [
    { type: 'zombie', count: 24, minLvl: 12, maxLvl: 17 },
    { type: 'spider', count: 18, minLvl: 13, maxLvl: 18 },
    { type: 'witch', count: 15, minLvl: 14, maxLvl: 19 },
    { type: 'demon', count: 12, minLvl: 15, maxLvl: 20 },
    { type: 'dragon', count: 8, minLvl: 16, maxLvl: 22 },
  ]

  for (const group of spawnGroups) {
    for (let i = 0; i < group.count; i++) {
      const px = 20 + Math.floor(Math.random() * (W - 40))
      const py = 20 + Math.floor(Math.random() * (H - 40))
      const lvl = group.minLvl + Math.floor(Math.random() * (group.maxLvl - group.minLvl + 1))
      const elite = rollEliteTier(0.02)
      monsters.push(createMonster(group.type, lvl, px * 32, py * 32, elite))
    }
  }

  for (let i = 0; i < 5; i++) {
    const px = 30 + Math.floor(Math.random() * (W - 60))
    const py = 30 + Math.floor(Math.random() * (H - 60))
    const type = ['witch', 'demon', 'dragon'][Math.floor(Math.random() * 3)] as MonsterType
    monsters.push(createMonster(type, 20, px * 32, py * 32, 'champion'))
  }

  monsters.push(createMonster('dragon', 30, (W / 2) * 32, (H / 2) * 32, 'boss'))

  return {
    id: 'swamp', name: 'Pantano Amaldicoado',
    width: W, height: H, tiles, monsters,
    spawnPoints: [{ x: 32 * 4, y: 32 * 4 }],
    ambience: 'swamp', musicTheme: 'swamp',
    minLevel: 15,
  }
}

// ─── Tundra Map 5x larger ───────────────────────────────────────────────────

function generateTundraMap(): GameMap {
  const W = 290, H = 290
  const tiles: Tile[][] = []

  for (let y = 0; y < H; y++) {
    tiles[y] = []
    for (let x = 0; x < W; x++) {
      const v = (Math.sin(x * 0.12) * Math.cos(y * 0.08) + 1) / 2
      let type: TileType = 'snow'
      if (v < 0.15) type = 'ice'
      else if (v < 0.22) type = 'snow'
      else if (v > 0.8) type = 'frozen_tree'
      else if (v > 0.72) type = 'ice_rock'
      else if (v > 0.65) type = 'snow_rock'
      tiles[y][x] = makeTile(type)
    }
  }

  const cx = Math.floor(W / 2), cy = Math.floor(H / 2)
  for (let dy = -3; dy <= 3; dy++) {
    for (let dx = -3; dx <= 3; dx++) {
      if (Math.abs(dx) === 3 || Math.abs(dy) === 3) {
        tiles[cy+dy][cx+dx] = makeTile('wall')
      } else {
        tiles[cy+dy][cx+dx] = makeTile('floor')
      }
    }
  }
  tiles[cy+3][cx] = makeTile('floor')
  tiles[cy][cx+4] = makeTile('portal')

  const monsters: Monster[] = []
  const spawnGroups: { type: MonsterType; count: number; minLvl: number; maxLvl: number }[] = [
    { type: 'wolf', count: 22, minLvl: 10, maxLvl: 15 },
    { type: 'skeleton', count: 18, minLvl: 11, maxLvl: 16 },
    { type: 'troll', count: 15, minLvl: 13, maxLvl: 18 },
    { type: 'demon', count: 12, minLvl: 14, maxLvl: 20 },
  ]

  for (const group of spawnGroups) {
    for (let i = 0; i < group.count; i++) {
      const px = 20 + Math.floor(Math.random() * (W - 40))
      const py = 20 + Math.floor(Math.random() * (H - 40))
      const lvl = group.minLvl + Math.floor(Math.random() * (group.maxLvl - group.minLvl + 1))
      const elite = rollEliteTier(0.02)
      monsters.push(createMonster(group.type, lvl, px * 32, py * 32, elite))
    }
  }

  for (let i = 0; i < 10; i++) {
    const px = 30 + Math.floor(Math.random() * (W - 60))
    const py = 30 + Math.floor(Math.random() * (H - 60))
    const type = ['troll', 'demon', 'skeleton'][Math.floor(Math.random() * 3)] as MonsterType
    monsters.push(createMonster(type, 18, px * 32, py * 32, 'champion'))
  }

  monsters.push(createMonster('troll', 25, cx * 32 + 96, cy * 32 + 64, 'boss'))

  return {
    id: 'tundra', name: 'Tundra Congelada',
    width: W, height: H, tiles, monsters,
    spawnPoints: [{ x: 32 * 5, y: 32 * 5 }],
    ambience: 'tundra', musicTheme: 'tundra',
    minLevel: 12,
  }
}

// ─── Volcano Map 5x larger ──────────────────────────────────────────────────

function generateVolcanoMap(): GameMap {
  const W = 310, H = 310
  const tiles: Tile[][] = []

  for (let y = 0; y < H; y++) {
    tiles[y] = []
    for (let x = 0; x < W; x++) {
      const v = (Math.sin(x * 0.15) * Math.cos(y * 0.09) + 1) / 2
      let type: TileType = 'ash'
      if (v < 0.18) type = 'lava'
      else if (v < 0.25) type = 'magma_crust'
      else if (v > 0.85) type = 'volcanic_rock'
      else if (v > 0.78) type = 'obsidian'
      else if (v > 0.7) type = 'volcanic_vent'
      tiles[y][x] = makeTile(type)
    }
  }

  const cx = Math.floor(W / 2), cy = Math.floor(H / 2)
  for (let dy = -4; dy <= 4; dy++) {
    for (let dx = -4; dx <= 4; dx++) {
      if (dx*dx+dy*dy <= 16) {
        tiles[cy+dy][cx+dx] = makeTile('volcanic_rock')
      }
    }
  }
  tiles[cy][cx] = makeTile('portal')

  const monsters: Monster[] = []
  const spawnGroups: { type: MonsterType; count: number; minLvl: number; maxLvl: number }[] = [
    { type: 'demon', count: 26, minLvl: 14, maxLvl: 22 },
    { type: 'dragon', count: 20, minLvl: 16, maxLvl: 25 },
    { type: 'troll', count: 15, minLvl: 15, maxLvl: 22 },
    { type: 'witch', count: 12, minLvl: 16, maxLvl: 24 },
  ]

  for (const group of spawnGroups) {
    for (let i = 0; i < group.count; i++) {
      const px = 20 + Math.floor(Math.random() * (W - 40))
      const py = 20 + Math.floor(Math.random() * (H - 40))
      const lvl = group.minLvl + Math.floor(Math.random() * (group.maxLvl - group.minLvl + 1))
      const elite = rollEliteTier(0.03)
      monsters.push(createMonster(group.type, lvl, px * 32, py * 32, elite))
    }
  }

  for (let i = 0; i < 6; i++) {
    const px = 30 + Math.floor(Math.random() * (W - 60))
    const py = 30 + Math.floor(Math.random() * (H - 60))
    const type = ['dragon', 'demon', 'witch'][Math.floor(Math.random() * 3)] as MonsterType
    monsters.push(createMonster(type, 25, px * 32, py * 32, 'champion'))
  }

  monsters.push(createMonster('dragon', 40, (cx - 6) * 32, (cy - 6) * 32, 'boss'))

  return {
    id: 'volcano', name: 'Vulcao Infernal',
    width: W, height: H, tiles, monsters,
    spawnPoints: [{ x: 32 * 4, y: 32 * 4 }],
    ambience: 'volcano', musicTheme: 'volcano',
    minLevel: 18,
  }
}

// ─── Abyss Map ──────────────────────────────────────────────────────────────

function generateAbyssMap(): GameMap {
  const W = 260, H = 260
  const tiles: Tile[][] = []

  for (let y = 0; y < H; y++) {
    tiles[y] = []
    for (let x = 0; x < W; x++) {
      const n = (Math.sin(x * 0.11 + y * 0.07) + Math.cos(x * 0.05 - y * 0.13)) / 2
      const v = (n + 1) / 2
      let type: TileType = 'abyss_floor'
      if (v < 0.1) type = 'void'
      else if (v < 0.22) type = 'dark_crystal'
      else if (v < 0.32) type = 'crystal'
      else if (v > 0.88) type = 'abyss_wall'
      else if (v > 0.78) type = 'soul_fire'
      tiles[y][x] = makeTile(type, !['abyss_wall', 'void', 'dark_crystal'].includes(type))
    }
  }

  const cx = Math.floor(W / 2), cy = Math.floor(H / 2)
  for (let dy = -5; dy <= 5; dy++) {
    for (let dx = -5; dx <= 5; dx++) {
      if (dx * dx + dy * dy <= 25) tiles[cy + dy][cx + dx] = makeTile('abyss_floor')
    }
  }
  tiles[cy][cx] = makeTile('portal')

  const monsters: Monster[] = []
  const abyssGroups: { type: MonsterType; count: number; minLvl: number; maxLvl: number }[] = [
    { type: 'demon', count: 22, minLvl: 20, maxLvl: 32 },
    { type: 'dragon', count: 16, minLvl: 22, maxLvl: 35 },
    { type: 'witch', count: 18, minLvl: 20, maxLvl: 30 },
    { type: 'ghost', count: 24, minLvl: 18, maxLvl: 28 },
    { type: 'vampire', count: 14, minLvl: 22, maxLvl: 32 },
  ]

  for (const g of abyssGroups) {
    for (let i = 0; i < g.count; i++) {
      const px = 15 + Math.floor(Math.random() * (W - 30))
      const py = 15 + Math.floor(Math.random() * (H - 30))
      const lvl = g.minLvl + Math.floor(Math.random() * (g.maxLvl - g.minLvl + 1))
      monsters.push(createMonster(g.type, lvl, px * 32, py * 32, rollEliteTier(0.04)))
    }
  }
  for (let i = 0; i < 5; i++) {
    const type: MonsterType = ['demon', 'dragon', 'vampire'][i % 3] as MonsterType
    const px = 20 + Math.floor(Math.random() * (W - 40))
    const py = 20 + Math.floor(Math.random() * (H - 40))
    monsters.push(createMonster(type, 35, px * 32, py * 32, 'champion'))
  }
  monsters.push(createMonster('demon', 50, cx * 32, (cy - 10) * 32, 'boss'))
  monsters.push(createMonster('dragon', 50, (cx + 10) * 32, cy * 32, 'boss'))

  return {
    id: 'abyss', name: 'Abismo Eterno',
    width: W, height: H, tiles, monsters,
    spawnPoints: [{ x: (cx + 1) * 32, y: (cy + 1) * 32 }],
    ambience: 'abyss', musicTheme: 'abyss',
    minLevel: 22,
  }
}

// ─── Deep Forest Map ────────────────────────────────────────────────────────

function generateDeepForestMap(): GameMap {
  const W = 280, H = 280
  const tiles: Tile[][] = []

  for (let y = 0; y < H; y++) {
    tiles[y] = []
    for (let x = 0; x < W; x++) {
      const n1 = Math.sin(x * 0.08) * Math.cos(y * 0.06)
      const n2 = Math.cos(x * 0.12 + y * 0.09)
      const v = (n1 + n2 + 2) / 4
      let type: TileType = 'grass'
      if (v < 0.12) type = 'dark_water'
      else if (v < 0.2) type = 'mossy_stone'
      else if (v < 0.3) type = 'root'
      else if (v > 0.82) type = 'ancient_bark'
      else if (v > 0.72) type = 'canopy'
      else if (v > 0.62) type = 'mushroom'
      tiles[y][x] = makeTile(type, !['ancient_bark', 'dark_water', 'canopy'].includes(type))
    }
  }

  const cx = Math.floor(W / 2), cy = Math.floor(H / 2)
  for (let dy = -4; dy <= 4; dy++) {
    for (let dx = -4; dx <= 4; dx++) {
      if (dx * dx + dy * dy <= 16) tiles[cy + dy][cx + dx] = makeTile('grass')
    }
  }
  tiles[cy][cx] = makeTile('portal')

  for (let c = 0; c < 20; c++) {
    const rx = 10 + Math.floor(Math.random() * (W - 20))
    const ry = 10 + Math.floor(Math.random() * (H - 20))
    for (let d = 0; d < 8; d++) {
      const a = (d / 8) * Math.PI * 2
      const mx2 = Math.floor(rx + Math.cos(a) * 4)
      const my2 = Math.floor(ry + Math.sin(a) * 4)
      if (my2 >= 0 && my2 < H && mx2 >= 0 && mx2 < W) tiles[my2][mx2] = makeTile('mushroom')
    }
  }

  const monsters: Monster[] = []
  const dfGroups: { type: MonsterType; count: number; minLvl: number; maxLvl: number }[] = [
    { type: 'wolf', count: 22, minLvl: 10, maxLvl: 18 },
    { type: 'spider', count: 26, minLvl: 8, maxLvl: 16 },
    { type: 'treant', count: 18, minLvl: 12, maxLvl: 20 },
    { type: 'witch', count: 14, minLvl: 14, maxLvl: 22 },
    { type: 'zombie', count: 20, minLvl: 10, maxLvl: 18 },
  ]

  for (const g of dfGroups) {
    for (let i = 0; i < g.count; i++) {
      const px = 15 + Math.floor(Math.random() * (W - 30))
      const py = 15 + Math.floor(Math.random() * (H - 30))
      const lvl = g.minLvl + Math.floor(Math.random() * (g.maxLvl - g.minLvl + 1))
      monsters.push(createMonster(g.type, lvl, px * 32, py * 32, rollEliteTier(0.025)))
    }
  }
  for (let i = 0; i < 10; i++) {
    const type: MonsterType = ['treant', 'witch', 'spider'][i % 3] as MonsterType
    const px = 20 + Math.floor(Math.random() * (W - 40))
    const py = 20 + Math.floor(Math.random() * (H - 40))
    monsters.push(createMonster(type, 22, px * 32, py * 32, 'champion'))
  }
  monsters.push(createMonster('treant', 35, (cx - 8) * 32, (cy - 8) * 32, 'boss'))

  return {
    id: 'deepforest', name: 'Floresta Antiga',
    width: W, height: H, tiles, monsters,
    spawnPoints: [{ x: (cx + 1) * 32, y: (cy + 1) * 32 }],
    ambience: 'deepforest', musicTheme: 'deepforest',
    minLevel: 10,
  }
}

// ─── Player Factory ─────────────────────────────────────────────────────────

export const BASE_STATS: Record<CharacterClass, CharacterStats> = {
  knight:      { maxHp: 130, maxMp: 50, attack: 13, defense: 11, speed: 4.6, critChance: 5, critDamage: 150, magicPower: 2, range: 48 },
  archer:      { maxHp: 85, maxMp: 70, attack: 11, defense: 5, speed: 5.8, critChance: 15, critDamage: 175, magicPower: 4, range: 224 },
  mage:        { maxHp: 65, maxMp: 130, attack: 6, defense: 3, speed: 4.8, critChance: 10, critDamage: 200, magicPower: 22, range: 256 },
  necromancer: { maxHp: 90, maxMp: 110, attack: 8, defense: 6, speed: 5.0, critChance: 8, critDamage: 180, magicPower: 18, range: 192 },
  paladin:     { maxHp: 150, maxMp: 80, attack: 12, defense: 13, speed: 4.4, critChance: 6, critDamage: 160, magicPower: 8, range: 52 },
  assassin:    { maxHp: 80, maxMp: 60, attack: 14, defense: 4, speed: 6.4, critChance: 25, critDamage: 210, magicPower: 2, range: 56 },
}

export const START_WEAPONS: Record<CharacterClass, string> = {
  knight: 'wooden_sword',
  archer: 'wooden_bow',
  mage: 'wooden_staff',
  necromancer: 'bone_scythe',
  paladin: 'holy_mace',
  assassin: 'rusty_dagger',
}

const PRIMARY_SKILL: Record<CharacterClass, { name: string; icon: string }> = {
  knight: { name: 'Melee', icon: 'M' },
  archer: { name: 'Distancia', icon: 'D' },
  mage: { name: 'Magia', icon: 'G' },
  necromancer: { name: 'Necromancia', icon: 'N' },
  paladin: { name: 'Fé', icon: 'F' },
  assassin: { name: 'Furtividade', icon: 'A' },
}

function makeClassProgress(cls: CharacterClass): import('./types').ClassProgress {
  return {
    level: 1,
    xp: 0,
    xpToNext: 100,
    skills: [
      { name: PRIMARY_SKILL[cls].name, level: 1, xp: 0, xpToNext: 50, icon: PRIMARY_SKILL[cls].icon },
      { name: 'Defesa', level: 1, xp: 0, xpToNext: 50, icon: 'S' },
      { name: 'Vitalidade', level: 1, xp: 0, xpToNext: 50, icon: 'V' },
    ],
    abilities: buildAbilityStates(cls),
    equipment: {
      weapon: { ...ITEMS[START_WEAPONS[cls]] },
      armor: null, helmet: null, boots: null, ring: null,
    },
  }
}

export function createPlayer(name: string, cls: CharacterClass): Player {
  const stats = { ...BASE_STATS[cls] }
  const inventory = Array(30).fill(null) as (Item | null)[]
  inventory[0] = { ...ITEMS.small_potion, quantity: 5 }
  inventory[1] = { ...ITEMS.mana_potion, quantity: 3 }
  inventory[2] = { ...ITEMS[START_WEAPONS[cls]] }

  const classProgress: Record<CharacterClass, import('./types').ClassProgress> = {
    knight: makeClassProgress('knight'),
    archer: makeClassProgress('archer'),
    mage: makeClassProgress('mage'),
    necromancer: makeClassProgress('necromancer'),
    paladin: makeClassProgress('paladin'),
    assassin: makeClassProgress('assassin'),
  }

  const clsProgress = classProgress[cls]

  return {
    name,
    class: cls,
    level: clsProgress.level,
    xp: clsProgress.xp,
    xpToNext: clsProgress.xpToNext,
    hp: stats.maxHp,
    mp: stats.maxMp,
    stats: { ...stats },
    baseStats: { ...stats },
    gold: 50,
    position: { x: 0, y: 0 },
    direction: 'down',
    isMoving: false,
    isAttacking: false,
    attackCooldown: 0,
    inventory,
    equipment: { ...clsProgress.equipment },
    skills: [...clsProgress.skills],
    abilities: [...clsProgress.abilities],
    classProgress,
    buffs: [],
  }
}

export function calculateXpToNext(level: number): number {
  return Math.floor(100 * Math.pow(1.4, level - 1))
}

export function recalcStats(player: Player): CharacterStats {
  const base = { ...player.baseStats }
  const eq = player.equipment

  const allEquipped = [eq.weapon, eq.armor, eq.helmet, eq.boots, eq.ring].filter(Boolean) as Item[]
  for (const item of allEquipped) {
    for (const [key, val] of Object.entries(item.stats)) {
      if (val !== undefined) {
        (base as Record<string, number>)[key] = ((base as Record<string, number>)[key] || 0) + (val as number)
      }
    }
  }

  const lvlBonus = (player.level - 1) * 0.12
  base.maxHp = Math.round(base.maxHp * (1 + lvlBonus))
  base.maxMp = Math.round(base.maxMp * (1 + lvlBonus))
  base.attack = Math.round(base.attack * (1 + lvlBonus))
  base.defense = Math.round(base.defense * (1 + lvlBonus))
  base.magicPower = Math.round(base.magicPower * (1 + lvlBonus))

  if (player.buffs && player.buffs.length > 0) {
    for (const buff of player.buffs) {
      (base as Record<string, number>)[buff.stat] = ((base as Record<string, number>)[buff.stat] || 0) + buff.amount
    }
  }

  return base
}

// ═══════════════════════════════════════════════════════════════════════════════
// BIOMA: CAVERNA DE CRISTAL (3 andares)
// ═══════════════════════════════════════════════════════════════════════════════
function generateCrystalCaveMap(floor: 1 | 2 | 3): GameMap {
  const W = 120, H = 120
  const tiles: Tile[][] = Array.from({ length: H }, () =>
    Array.from({ length: W }, () => makeTile('crystal_wall'))
  )

  // Noise-based cave carving
  const cave: boolean[][] = Array.from({ length: H }, () => new Array(W).fill(false))
  // Multiple passes of cellular automata
  const seed = (floor * 1337 + 42)
  let rng = seed
  const randN = () => { rng = (rng * 16807 + 0) % 2147483647; return rng / 2147483647 }

  // Initialize with random alive cells
  for (let y = 2; y < H-2; y++)
    for (let x = 2; x < W-2; x++)
      cave[y][x] = randN() < 0.45

  // 4 CA passes
  for (let pass = 0; pass < 4; pass++) {
    const next = cave.map(r => [...r])
    for (let y = 1; y < H-1; y++) {
      for (let x = 1; x < W-1; x++) {
        let walls = 0
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++)
            if (!cave[y+dy]?.[x+dx]) walls++
        next[y][x] = walls < 4
      }
    }
    for (let y = 0; y < H; y++) cave[y] = next[y]
  }

  // Apply to tiles
  const floorTile = floor === 3 ? 'dark_crystal' : 'crystal_floor' as TileType
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++)
      if (cave[y][x]) tiles[y][x] = makeTile(floorTile)

  // Gem nodes (decoration)
  for (let i = 0; i < 30; i++) {
    const gx = Math.floor(randN() * (W-4)) + 2
    const gy = Math.floor(randN() * (H-4)) + 2
    if (cave[gy][gx]) tiles[gy][gx] = makeTile('gem_node')
  }

  // Find spawn and portal
  let spawnX = 10, spawnY = 10
  for (let y = 5; y < H/2; y++) for (let x = 5; x < W/2; x++)
    if (cave[y][x]) { spawnX = x; spawnY = y; break }
  let portalX = W-15, portalY = H-15
  for (let y = H-5; y > H/2; y--) for (let x = W-5; x > W/2; x--)
    if (cave[y][x]) { portalX = x; portalY = y; break }
  tiles[portalY][portalX] = makeTile('crystal_portal')

  // Entrance to previous floor / city
  let entX = 10, entY = H-15
  for (let y = H-5; y > H/2; y--) for (let x = 5; x < W/2; x++)
    if (cave[y][x]) { entX = x; entY = y; break }
  if (floor > 1) tiles[entY][entX] = makeTile('portal')

  // Monsters
  const minLvl = [18, 24, 30][floor-1]
  const maxLvl = [23, 29, 38][floor-1]
  const monsterTypes = floor < 3
    ? ['ghost', 'skeleton', 'witch'] as MonsterType[]
    : ['demon', 'vampire', 'dragon'] as MonsterType[]
  const monsters: Monster[] = []

  for (let i = 0; i < [20, 24, 28][floor-1]; i++) {
    const mx = Math.floor(randN() * (W-20)) + 10
    const my = Math.floor(randN() * (H-20)) + 10
    if (!cave[my]?.[mx]) continue
    const type = monsterTypes[Math.floor(randN() * monsterTypes.length)]
    const lvl = minLvl + Math.floor(randN() * (maxLvl - minLvl))
    monsters.push(createMonster(type, lvl, mx*32, my*32, rollEliteTier(0.04)))
  }

  // Champions
  for (let i = 0; i < [3, 4, 5][floor-1]; i++) {
    const mx = Math.floor(randN() * (W-20)) + 10
    const my = Math.floor(randN() * (H-20)) + 10
    if (!cave[my]?.[mx]) continue
    monsters.push(createMonster('dragon', maxLvl-2, mx*32, my*32, 'champion'))
  }

  // Boss on floor 3
  if (floor === 3) {
    monsters.push(createMonster('dragon', 45, (W/2)*32, (H/2)*32, 'boss'))
  }

  return {
    id: `crystal${floor}`,
    name: floor === 1 ? '✦ Caverna de Cristal - Nível 1' : floor === 2 ? '✦ Caverna de Cristal - Nível 2' : '✦ Caverna de Cristal - Nível 3',
    width: W, height: H, tiles, monsters,
    spawnPoints: [{ x: spawnX*32, y: spawnY*32 }],
    ambience: 'dungeon', musicTheme: 'dungeon',
    minLevel: [18, 24, 30][floor-1],
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// BIOMA: RUÍNAS AMALDIÇOADAS (3 andares)
// ═══════════════════════════════════════════════════════════════════════════════
function generateHauntedRuinsMap(floor: 1 | 2 | 3): GameMap {
  const W = 140, H = 140
  const tiles: Tile[][] = Array.from({ length: H }, () =>
    Array.from({ length: W }, () => makeTile('ruin_wall'))
  )

  let rng = floor * 9999 + 7777
  const randN = () => { rng = (rng * 16807 + 0) % 2147483647; return rng / 2147483647 }

  // Room-based ruins layout
  type Room = { x: number; y: number; w: number; h: number }
  const rooms: Room[] = []
  for (let attempt = 0; attempt < 80; attempt++) {
    const rw = 6 + Math.floor(randN() * 10)
    const rh = 6 + Math.floor(randN() * 10)
    const rx = 2 + Math.floor(randN() * (W - rw - 4))
    const ry = 2 + Math.floor(randN() * (H - rh - 4))
    let ok = true
    for (const r of rooms)
      if (rx < r.x+r.w+2 && rx+rw > r.x-2 && ry < r.y+r.h+2 && ry+rh > r.y-2) { ok = false; break }
    if (!ok) continue
    rooms.push({ x: rx, y: ry, w: rw, h: rh })
    // Carve room
    for (let y = ry; y < ry+rh; y++)
      for (let x = rx; x < rx+rw; x++)
        tiles[y][x] = makeTile('ruin_floor')
    // Cobwebs in corners
    if (floor > 1) {
      tiles[ry][rx] = makeTile('cobweb')
      tiles[ry][rx+rw-1] = makeTile('cobweb')
    }
  }

  // Connect rooms with corridors
  for (let i = 1; i < rooms.length; i++) {
    const a = rooms[i-1], b = rooms[i]
    const ax = Math.floor(a.x + a.w/2), ay = Math.floor(a.y + a.h/2)
    const bx = Math.floor(b.x + b.w/2), by = Math.floor(b.y + b.h/2)
    for (let x = Math.min(ax,bx); x <= Math.max(ax,bx); x++) tiles[ay][x] = makeTile('ruin_floor')
    for (let y = Math.min(ay,by); y <= Math.max(ay,by); y++) tiles[y][bx] = makeTile('ruin_floor')
  }

  // Portal in last room
  const lastR = rooms[rooms.length-1]
  const portalX = Math.floor(lastR.x + lastR.w/2), portalY = Math.floor(lastR.y + lastR.h/2)
  tiles[portalY][portalX] = makeTile('haunted_portal')
  if (floor > 1 && rooms[0]) {
    const firstR = rooms[0]
    tiles[Math.floor(firstR.y + firstR.h/2)][Math.floor(firstR.x + firstR.w/2)] = makeTile('portal')
  }

  const minLvl = [20, 28, 35][floor-1]
  const maxLvl = [27, 35, 45][floor-1]
  const monsterTypes = (floor === 1
    ? ['ghost', 'zombie', 'skeleton', 'witch']
    : floor === 2
      ? ['vampire', 'ghost', 'demon', 'witch']
      : ['vampire', 'demon', 'dragon', 'witch']) as MonsterType[]

  const monsters: Monster[] = []
  for (let i = 1; i < rooms.length; i++) {
    const room = rooms[i]
    const count = floor + Math.floor(randN() * 2)
    for (let j = 0; j < count; j++) {
      const mx = room.x + 1 + Math.floor(randN() * (room.w-2))
      const my = room.y + 1 + Math.floor(randN() * (room.h-2))
      const type = monsterTypes[Math.floor(randN() * monsterTypes.length)]
      const lvl = minLvl + Math.floor(randN() * (maxLvl-minLvl))
      monsters.push(createMonster(type, lvl, mx*32, my*32, rollEliteTier(0.05)))
    }
  }

  // Boss on floor 3
  if (floor === 3) {
    monsters.push(createMonster('demon', 50, portalX*32, (portalY-4)*32, 'boss'))
  }
  // Champions
  for (let i = 0; i < [3, 4, 6][floor-1]; i++) {
    const room = rooms[Math.floor(randN() * rooms.length)]
    const type = monsterTypes[Math.floor(randN() * monsterTypes.length)]
    monsters.push(createMonster(type, maxLvl, Math.floor(room.x + room.w/2)*32, Math.floor(room.y + room.h/2)*32, 'champion'))
  }

  const spawnR = rooms[0]
  return {
    id: `haunted${floor}`,
    name: floor === 1 ? '☠ Ruínas Amaldiçoadas - Nível 1' : floor === 2 ? '☠ Ruínas Amaldiçoadas - Nível 2' : '☠ Ruínas Amaldiçoadas - Nível 3',
    width: W, height: H, tiles, monsters,
    spawnPoints: [{ x: Math.floor(spawnR.x + spawnR.w/2)*32, y: Math.floor(spawnR.y + spawnR.h/2)*32 }],
    ambience: 'dungeon', musicTheme: 'dungeon',
    minLevel: [20, 28, 35][floor-1],
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// BIOMA: REINO CELESTIAL (3 andares)
// ═══════════════════════════════════════════════════════════════════════════════
function generateSkyRealmMap(floor: 1 | 2 | 3): GameMap {
  const W = 130, H = 130
  const tiles: Tile[][] = Array.from({ length: H }, () =>
    Array.from({ length: W }, () => makeTile('sky_void'))
  )

  let rng = floor * 5555 + 3131
  const randN = () => { rng = (rng * 16807 + 0) % 2147483647; return rng / 2147483647 }

  // Sky platforms — floating islands of varying sizes
  type Platform = { cx: number; cy: number; r: number }
  const platforms: Platform[] = []
  const mainCX = Math.floor(W/2), mainCY = Math.floor(H/2)

  // Central hub platform
  const hubR = 8 + floor * 2
  platforms.push({ cx: mainCX, cy: mainCY, r: hubR })

  // Satellite platforms
  for (let i = 0; i < 8 + floor * 4; i++) {
    const angle = randN() * Math.PI * 2
    const dist  = 20 + Math.floor(randN() * 28)
    const cx    = Math.floor(mainCX + Math.cos(angle) * dist)
    const cy    = Math.floor(mainCY + Math.sin(angle) * dist)
    const r     = 3 + Math.floor(randN() * 5)
    if (cx - r < 2 || cx + r > W-2 || cy - r < 2 || cy + r > H-2) continue
    platforms.push({ cx, cy, r })
  }

  // Carve platforms as ellipses + sky_platform tile borders
  for (const plat of platforms) {
    for (let dy = -plat.r; dy <= plat.r; dy++) {
      for (let dx = -plat.r; dx <= plat.r; dx++) {
        const dist = Math.sqrt(dx*dx / (plat.r*plat.r) + dy*dy / ((plat.r*0.65)*(plat.r*0.65)))
        const px = plat.cx + dx, py = plat.cy + dy
        if (px < 0 || py < 0 || px >= W || py >= H) continue
        if (dist <= 1.0) tiles[py][px] = makeTile(dist > 0.78 ? 'sky_platform' : 'cloud_floor')
      }
    }
  }

  // Bridges between nearby platforms
  for (let i = 0; i < platforms.length; i++) {
    for (let j = i+1; j < platforms.length; j++) {
      const a = platforms[i], b = platforms[j]
      const ddx = b.cx - a.cx, ddy = b.cy - a.cy
      const d = Math.sqrt(ddx*ddx + ddy*ddy)
      if (d > 22) continue
      const steps = Math.ceil(d) + 1
      for (let s = 0; s <= steps; s++) {
        const bx = Math.round(a.cx + ddx * s / steps)
        const by = Math.round(a.cy + ddy * s / steps)
        if (bx < 0 || by < 0 || bx >= W || by >= H) continue
        if (tiles[by][bx].type === 'sky_void') tiles[by][bx] = makeTile('cloud_floor')
      }
    }
  }

  // Portal on last satellite
  const lastPlat = platforms[platforms.length-1]
  tiles[lastPlat.cy][lastPlat.cx] = makeTile('sky_portal')
  // Return portal  
  if (floor > 1) tiles[mainCY-2][mainCX] = makeTile('portal')

  // Monsters — flying/magic enemies
  const minLvl = [22, 30, 40][floor-1]
  const maxLvl = [29, 38, 50][floor-1]
  const monsterTypes = (floor === 1
    ? ['witch', 'mage_enemy', 'ghost']
    : floor === 2
      ? ['dragon', 'witch', 'demon', 'mage_enemy']
      : ['dragon', 'demon', 'vampire']) as MonsterType[]

  const monsters: Monster[] = []
  for (const plat of platforms.slice(1)) {
    const count = 1 + Math.floor(randN() * (floor + 1))
    for (let j = 0; j < count; j++) {
      const angle2 = randN() * Math.PI * 2
      const dr2    = Math.floor(randN() * (plat.r * 0.6))
      const mx     = plat.cx + Math.round(Math.cos(angle2) * dr2)
      const my     = plat.cy + Math.round(Math.sin(angle2) * dr2)
      if (mx < 0 || my < 0 || mx >= W || my >= H) continue
      if (tiles[my][mx].type === 'sky_void') continue
      const type = monsterTypes[Math.floor(randN() * monsterTypes.length)]
      const lvl  = minLvl + Math.floor(randN() * (maxLvl - minLvl))
      monsters.push(createMonster(type, lvl, mx*32, my*32, rollEliteTier(0.05)))
    }
  }

  // Champions + Boss
  for (let i = 0; i < [3, 4, 5][floor-1]; i++) {
    const plat = platforms[Math.floor(randN() * platforms.length)]
    monsters.push(createMonster('dragon', maxLvl, plat.cx*32, plat.cy*32, 'champion'))
  }
  if (floor === 3) {
    monsters.push(createMonster('dragon', 55, mainCX*32, (mainCY-2)*32, 'boss'))
  }

  return {
    id: `sky${floor}`,
    name: floor === 1 ? '⚡ Reino Celestial - Nível 1' : floor === 2 ? '⚡ Reino Celestial - Nível 2' : '⚡ Reino Celestial - Nível 3',
    width: W, height: H, tiles, monsters,
    spawnPoints: [{ x: mainCX*32, y: mainCY*32 }],
    ambience: 'forest', musicTheme: 'city',
    minLevel: [22, 30, 40][floor-1],
  }
}

// Helpers compartilhados pelos novos biomas de 4 andares
const ROMAN = ['I', 'II', 'III', 'IV']
function makeRng(seed: number) {
  let rng = seed >>> 0
  return () => { rng = (rng * 16807 + 12345) % 2147483647; return rng / 2147483647 }
}

// ═══════════════════════════════════════════════════════════════════════════════
// BIOMA: PRAIA DOURADA (4 andares) — litoral próximo à cidade
// ═══════════════════════════════════════════════════════════════════════════════
function generateBeachMap(floor: 1 | 2 | 3 | 4): GameMap {
  const W = 130 + floor * 6, H = 130 + floor * 6
  const rand = makeRng(floor * 2719 + 1009)
  const tiles: Tile[][] = Array.from({ length: H }, () =>
    Array.from({ length: W }, () => makeTile('sand'))
  )

  const setT = (x: number, y: number, t: TileType) => { if (x >= 0 && y >= 0 && x < W && y < H) tiles[y][x] = makeTile(t) }
  const isLand = (x: number, y: number) => x >= 0 && y >= 0 && x < W && y < H && tiles[y][x].walkable

  // Borda de pedra
  for (let x = 0; x < W; x++) { setT(x, 0, 'canyon_rock'); setT(x, H-1, 'canyon_rock') }
  for (let y = 0; y < H; y++) { setT(0, y, 'canyon_rock'); setT(W-1, y, 'canyon_rock') }

  if (floor === 1) {
    // Praia ensolarada: mar ao sul, faixa de areia molhada na orla
    const shore = Math.floor(H * 0.62)
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        if (y > shore + 6) setT(x, y, y > shore + 16 ? 'deepwater' : 'water')
        else if (y > shore) setT(x, y, 'wet_sand')
      }
    // Pequenas dunas com coqueiros
    for (let i = 0; i < 60; i++) { const x = 4 + Math.floor(rand() * (W-8)); const y = 4 + Math.floor(rand() * (shore-6)); if (tiles[y][x].type === 'sand') setT(x, y, 'palm_tree') }
    for (let i = 0; i < 40; i++) { const x = 4 + Math.floor(rand() * (W-8)); const y = shore-4 + Math.floor(rand() * 8); if (isLand(x,y)) setT(x, y, 'seashell') }
  } else if (floor === 2) {
    // Enseada rochosa: lagoa central cercada de pedras e poças
    const cx = Math.floor(W/2), cy = Math.floor(H/2), r = Math.floor(Math.min(W,H) * 0.3)
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const d = Math.hypot(x-cx, y-cy)
        if (d < r) setT(x, y, d < r * 0.6 ? 'deepwater' : 'water')
        else if (d < r + 2) setT(x, y, 'wet_sand')
      }
    // Pontes cruzando a lagoa
    for (let x = cx - r - 2; x <= cx + r + 2; x++) setT(x, cy, 'bridge')
    for (let y = cy - r - 2; y <= cy + r + 2; y++) setT(cx, y, 'bridge')
    setT(cx, cy, 'bridge')
    // Afloramentos rochosos e coqueiros
    for (let i = 0; i < 80; i++) { const x = 3 + Math.floor(rand()*(W-6)); const y = 3 + Math.floor(rand()*(H-6)); if (tiles[y][x].type === 'sand') setT(x, y, rand() < 0.5 ? 'rock' : 'palm_tree') }
  } else if (floor === 3) {
    // Recife / arquipélago: ilhas de areia separadas por água, ligadas por pontes
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) setT(x, y, 'deepwater')
    const islands: [number, number, number][] = []
    for (let i = 0; i < 14; i++) {
      const ix = 12 + Math.floor(rand() * (W-24))
      const iy = 12 + Math.floor(rand() * (H-24))
      const ir = 6 + Math.floor(rand() * 8)
      islands.push([ix, iy, ir])
      for (let y = iy-ir; y <= iy+ir; y++) for (let x = ix-ir; x <= ix+ir; x++) {
        const d = Math.hypot(x-ix, y-iy)
        if (d < ir) setT(x, y, 'sand')
        else if (d < ir + 1.5) setT(x, y, 'water')
      }
    }
    // Pontes ligando ilhas em sequência
    for (let i = 1; i < islands.length; i++) {
      const [ax, ay] = islands[i-1], [bx, by] = islands[i]
      for (let x = Math.min(ax,bx); x <= Math.max(ax,bx); x++) setT(x, ay, 'bridge')
      for (let y = Math.min(ay,by); y <= Math.max(ay,by); y++) setT(bx, y, 'bridge')
    }
    for (let i = 0; i < 30; i++) { const x = 3 + Math.floor(rand()*(W-6)); const y = 3 + Math.floor(rand()*(H-6)); if (tiles[y][x].type === 'sand') setT(x, y, 'palm_tree') }
  } else {
    // Ilha do Tesouro: grande ilha central com fortaleza de areia e chefe
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const cx = W/2, cy = H/2
      const d = Math.hypot(x-cx, y-cy)
      if (d > Math.min(W,H)*0.44) setT(x, y, d > Math.min(W,H)*0.48 ? 'deepwater' : 'water')
      else if (d > Math.min(W,H)*0.42) setT(x, y, 'wet_sand')
    }
    const cx = Math.floor(W/2), cy = Math.floor(H/2)
    // Anel de coqueiros + tesouro central
    for (let a = 0; a < 24; a++) { const x = cx + Math.round(Math.cos(a/24*Math.PI*2)*18); const y = cy + Math.round(Math.sin(a/24*Math.PI*2)*18); if (isLand(x,y)) setT(x, y, 'palm_tree') }
    setT(cx, cy, 'chest'); setT(cx+1, cy, 'chest')
    for (let i = 0; i < 40; i++) { const x = 5 + Math.floor(rand()*(W-10)); const y = 5 + Math.floor(rand()*(H-10)); if (tiles[y][x].type === 'sand') setT(x, y, rand() < 0.6 ? 'seashell' : 'rock') }
  }

  // Spawn caminhável
  let spawnX = 6, spawnY = 6
  outer: for (let y = 4; y < H-4; y++) for (let x = 4; x < W-4; x++) if (isLand(x,y)) { spawnX = x; spawnY = y; break outer }
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) setT(spawnX+dx, spawnY+dy, 'sand')

  // Portal de avanço (canto oposto) e portal de retorno
  let fx = W-6, fy = H-6
  outer2: for (let y = H-5; y > 4; y--) for (let x = W-5; x > 4; x--) if (isLand(x,y)) { fx = x; fy = y; break outer2 }
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) setT(fx+dx, fy+dy, 'sand')
  setT(fx, fy, 'beach_portal')
  setT(spawnX, spawnY - 0, 'sand')
  if (floor > 1) setT(spawnX+2, spawnY, 'portal')

  // Monstros
  const minLvl = [3, 6, 9, 12][floor-1]
  const maxLvl = [7, 11, 15, 20][floor-1]
  const types: MonsterType[] = floor < 3 ? ['slime', 'goblin', 'wolf', 'spider'] : ['goblin', 'orc', 'spider', 'wolf']
  const monsters: Monster[] = []
  const count = 26 + floor * 8
  for (let i = 0; i < count; i++) {
    const x = 4 + Math.floor(rand() * (W-8)), y = 4 + Math.floor(rand() * (H-8))
    if (!isLand(x,y)) continue
    const t = types[Math.floor(rand() * types.length)]
    monsters.push(createMonster(t, minLvl + Math.floor(rand()*(maxLvl-minLvl)), x*32, y*32, rollEliteTier(0.03)))
  }
  for (let i = 0; i < floor + 1; i++) {
    const x = 6 + Math.floor(rand()*(W-12)), y = 6 + Math.floor(rand()*(H-12))
    if (isLand(x,y)) monsters.push(createMonster('orc', maxLvl, x*32, y*32, 'champion'))
  }
  if (floor === 4) monsters.push(createMonster('troll', maxLvl + 4, Math.floor(W/2)*32, Math.floor(H/2 - 6)*32, 'boss'))

  return {
    id: `beach${floor}`,
    name: `🏖 Praia Dourada - Nível ${ROMAN[floor-1]}`,
    width: W, height: H, tiles, monsters,
    spawnPoints: [{ x: spawnX*32, y: spawnY*32 }],
    ambience: 'desert', musicTheme: 'forest',
    minLevel: minLvl,
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// BIOMA: CAVERNAS FÚNGICAS (4 andares) — grutas de cogumelos próximas à cidade
// ═══════════════════════════════════════════════════════════════════════════════
function generateFungalMap(floor: 1 | 2 | 3 | 4): GameMap {
  const W = 134 + floor * 6, H = 134 + floor * 6
  const rand = makeRng(floor * 4133 + 661)
  const tiles: Tile[][] = Array.from({ length: H }, () =>
    Array.from({ length: W }, () => makeTile('fungal_wall'))
  )
  const setT = (x: number, y: number, t: TileType) => { if (x >= 0 && y >= 0 && x < W && y < H) tiles[y][x] = makeTile(t) }
  const isFloor = (x: number, y: number) => x >= 0 && y >= 0 && x < W && y < H && tiles[y][x].walkable

  // Cavernas via autômato celular
  const cave: boolean[][] = Array.from({ length: H }, () => new Array(W).fill(false))
  const density = [0.46, 0.45, 0.44, 0.47][floor-1]
  for (let y = 2; y < H-2; y++) for (let x = 2; x < W-2; x++) cave[y][x] = rand() < density
  for (let pass = 0; pass < 4; pass++) {
    const next = cave.map(r => [...r])
    for (let y = 1; y < H-1; y++) for (let x = 1; x < W-1; x++) {
      let walls = 0
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (!cave[y+dy]?.[x+dx]) walls++
      next[y][x] = walls < 4
    }
    for (let y = 0; y < H; y++) cave[y] = next[y]
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (cave[y][x]) setT(x, y, 'fungal_floor')

  // Lagos de água escura (mais profundos nos andares finais)
  const lakes = 2 + floor
  for (let i = 0; i < lakes; i++) {
    const lx = 12 + Math.floor(rand()*(W-24)), ly = 12 + Math.floor(rand()*(H-24)), lr = 4 + Math.floor(rand()*6)
    for (let y = ly-lr; y <= ly+lr; y++) for (let x = lx-lr; x <= lx+lr; x++) if (isFloor(x,y) && Math.hypot(x-lx,y-ly) < lr) setT(x, y, 'dark_water')
  }
  // Decoração: cogumelos gigantes, cogumelos, pedras de musgo, raízes, fendas de esporo
  for (let i = 0; i < 50 + floor*12; i++) { const x = 3+Math.floor(rand()*(W-6)), y = 3+Math.floor(rand()*(H-6)); if (cave[y][x]) { const r = rand(); setT(x, y, r < 0.3 ? 'giant_mushroom' : r < 0.6 ? 'mushroom' : r < 0.8 ? 'mossy_stone' : 'root') } }
  for (let i = 0; i < 14 + floor*3; i++) { const x = 3+Math.floor(rand()*(W-6)), y = 3+Math.floor(rand()*(H-6)); if (cave[y][x]) setT(x, y, 'spore_vent') }

  // Spawn / portais
  let spawnX = 8, spawnY = 8
  outer: for (let y = 4; y < H/2; y++) for (let x = 4; x < W/2; x++) if (cave[y][x]) { spawnX = x; spawnY = y; break outer }
  let fx = W-8, fy = H-8
  outer2: for (let y = H-5; y > H/2; y--) for (let x = W-5; x > W/2; x--) if (cave[y][x]) { fx = x; fy = y; break outer2 }
  for (let dy=-1;dy<=1;dy++) for (let dx=-1;dx<=1;dx++) { setT(spawnX+dx,spawnY+dy,'fungal_floor'); setT(fx+dx,fy+dy,'fungal_floor') }
  setT(fx, fy, 'fungal_portal')
  if (floor > 1) setT(spawnX+2, spawnY, 'portal')

  const minLvl = [6, 9, 12, 15][floor-1]
  const maxLvl = [10, 14, 18, 24][floor-1]
  const types: MonsterType[] = floor < 3 ? ['spider', 'slime', 'zombie'] : ['spider', 'witch', 'treant', 'zombie']
  const monsters: Monster[] = []
  const count = 28 + floor * 9
  for (let i = 0; i < count; i++) {
    const x = 4+Math.floor(rand()*(W-8)), y = 4+Math.floor(rand()*(H-8))
    if (!cave[y]?.[x] || !isFloor(x,y)) continue
    const t = types[Math.floor(rand()*types.length)]
    monsters.push(createMonster(t, minLvl + Math.floor(rand()*(maxLvl-minLvl)), x*32, y*32, rollEliteTier(0.04)))
  }
  for (let i = 0; i < floor + 2; i++) {
    const x = 6+Math.floor(rand()*(W-12)), y = 6+Math.floor(rand()*(H-12))
    if (isFloor(x,y)) monsters.push(createMonster('treant', maxLvl, x*32, y*32, 'champion'))
  }
  if (floor === 4) monsters.push(createMonster('treant', maxLvl + 5, Math.floor(W/2)*32, Math.floor(H/2)*32, 'boss'))

  return {
    id: `fungal${floor}`,
    name: `🍄 Cavernas Fúngicas - Nível ${ROMAN[floor-1]}`,
    width: W, height: H, tiles, monsters,
    spawnPoints: [{ x: spawnX*32, y: spawnY*32 }],
    ambience: 'swamp', musicTheme: 'dungeon',
    minLevel: minLvl,
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// BIOMA: CÂNION CARMESIM (4 andares) — desfiladeiros áridos a leste da cidade
// ═══════════════════════════════════════════════════════════════════════════════
function generateCanyonMap(floor: 1 | 2 | 3 | 4): GameMap {
  const W = 140 + floor * 6, H = 140 + floor * 6
  const rand = makeRng(floor * 6271 + 313)
  const tiles: Tile[][] = Array.from({ length: H }, () =>
    Array.from({ length: W }, () => makeTile('red_sand'))
  )
  const setT = (x: number, y: number, t: TileType) => { if (x >= 0 && y >= 0 && x < W && y < H) tiles[y][x] = makeTile(t) }
  const isWalk = (x: number, y: number) => x >= 0 && y >= 0 && x < W && y < H && tiles[y][x].walkable

  // Bordas/paredões
  for (let x = 0; x < W; x++) { setT(x, 0, 'canyon_rock'); setT(x, H-1, 'canyon_rock') }
  for (let y = 0; y < H; y++) { setT(0, y, 'canyon_rock'); setT(W-1, y, 'canyon_rock') }

  // Paredões de mesa serpenteando (paredes carmesim) — corredores naturais
  const walls = 10 + floor * 4
  for (let i = 0; i < walls; i++) {
    let x = 4 + Math.floor(rand()*(W-8)), y = 4 + Math.floor(rand()*(H-8))
    const len = 20 + Math.floor(rand()*40)
    let dir = Math.floor(rand()*4)
    for (let s = 0; s < len; s++) {
      for (let t = -1; t <= 1; t++) {
        if (dir % 2 === 0) setT(x, y+t, 'mesa_stone')
        else setT(x+t, y, 'mesa_stone')
      }
      if (rand() < 0.2) dir = Math.floor(rand()*4)
      if (dir === 0) x++; else if (dir === 1) y++; else if (dir === 2) x--; else y--
      x = Math.max(2, Math.min(W-3, x)); y = Math.max(2, Math.min(H-3, y))
    }
  }
  // Rochedos, lava (mais nos andares finais) e areia movediça
  for (let i = 0; i < 70 + floor*14; i++) { const x = 3+Math.floor(rand()*(W-6)), y = 3+Math.floor(rand()*(H-6)); if (tiles[y][x].type === 'red_sand') setT(x, y, 'canyon_rock') }
  if (floor >= 3) for (let i = 0; i < 20 + floor*8; i++) { const x = 3+Math.floor(rand()*(W-6)), y = 3+Math.floor(rand()*(H-6)); if (tiles[y][x].type === 'red_sand') setT(x, y, 'lava') }
  for (let i = 0; i < 16 + floor*4; i++) { const x = 3+Math.floor(rand()*(W-6)), y = 3+Math.floor(rand()*(H-6)); if (tiles[y][x].type === 'red_sand') setT(x, y, 'quicksand') }

  // Oásis seco central com algum chão de pedra
  if (floor === 4) {
    const cx = Math.floor(W/2), cy = Math.floor(H/2)
    for (let y = cy-7; y <= cy+7; y++) for (let x = cx-7; x <= cx+7; x++) if (Math.hypot(x-cx,y-cy) < 7) setT(x, y, 'dungeon_floor')
    setT(cx, cy, 'chest')
  }

  // Spawn / portais
  let spawnX = 4, spawnY = 4
  outer: for (let y = 3; y < H-3; y++) for (let x = 3; x < W-3; x++) if (isWalk(x,y)) { spawnX = x; spawnY = y; break outer }
  for (let dy=-1;dy<=1;dy++) for (let dx=-1;dx<=1;dx++) setT(spawnX+dx,spawnY+dy,'red_sand')
  let fx = W-5, fy = H-5
  outer2: for (let y = H-4; y > 3; y--) for (let x = W-4; x > 3; x--) if (isWalk(x,y)) { fx = x; fy = y; break outer2 }
  for (let dy=-1;dy<=1;dy++) for (let dx=-1;dx<=1;dx++) setT(fx+dx,fy+dy,'red_sand')
  setT(fx, fy, 'canyon_portal')
  if (floor > 1) setT(spawnX+2, spawnY, 'portal')

  const minLvl = [10, 13, 16, 20][floor-1]
  const maxLvl = [15, 19, 24, 30][floor-1]
  const types: MonsterType[] = floor < 3 ? ['goblin', 'orc', 'wolf', 'skeleton'] : ['orc', 'troll', 'demon', 'skeleton']
  const monsters: Monster[] = []
  const count = 30 + floor * 10
  for (let i = 0; i < count; i++) {
    const x = 4+Math.floor(rand()*(W-8)), y = 4+Math.floor(rand()*(H-8))
    if (!isWalk(x,y)) continue
    const t = types[Math.floor(rand()*types.length)]
    monsters.push(createMonster(t, minLvl + Math.floor(rand()*(maxLvl-minLvl)), x*32, y*32, rollEliteTier(0.04)))
  }
  for (let i = 0; i < floor + 2; i++) {
    const x = 6+Math.floor(rand()*(W-12)), y = 6+Math.floor(rand()*(H-12))
    if (isWalk(x,y)) monsters.push(createMonster('demon', maxLvl, x*32, y*32, 'champion'))
  }
  if (floor === 4) monsters.push(createMonster('dragon', maxLvl + 6, Math.floor(W/2)*32, Math.floor(H/2 - 3)*32, 'boss'))

  return {
    id: `canyon${floor}`,
    name: `🏜 Cânion Carmesim - Nível ${ROMAN[floor-1]}`,
    width: W, height: H, tiles, monsters,
    spawnPoints: [{ x: spawnX*32, y: spawnY*32 }],
    ambience: 'desert', musicTheme: 'desert',
    minLevel: minLvl,
  }
}
