export type CardType =
  | 'Normal Monster'
  | 'Effect Monster'
  | 'Ritual Monster'
  | 'Fusion Monster'
  | 'Synchro Monster'
  | 'XYZ Monster'
  | 'Spell Card'
  | 'Trap Card';

export type CardAttribute = 'DARK' | 'LIGHT' | 'EARTH' | 'WATER' | 'FIRE' | 'WIND' | 'DIVINE' | '—';
export type CardRarity = 'Comum' | 'Rara' | 'Super Rara' | 'Ultra Rara' | 'Secret Rara';
export type CardSize = 'A4' | 'A3' | 'A2';

export interface Card {
  id: number;
  slug: string;
  name: string;
  type: CardType;
  attribute: CardAttribute;
  level?: number;
  atk?: number;
  def?: number;
  description: string;
  rarity: CardRarity;
  /** preço base (tamanho A4) em BRL */
  price: number;
  image: string;
}
