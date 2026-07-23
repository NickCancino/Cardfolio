import type { Card } from '../types';

export type ApiCard = {
  id: number;
  name: string;
  card_number?: string;
  rarity?: string;
  tcgid?: string;
  image?: string;
  prices?: {
    tcgplayer?: Record<string, unknown> | null;
    cardmarket?: Record<string, unknown> | null;
  };
  episode?: {
    id?: number;
    name?: string;
    released_at?: string;
    series?: { name?: string } | null;
  };
};

const firstNumber = (source: Record<string, unknown> | null | undefined, keys: string[]) => {
  for (const key of keys) {
    const value = source?.[key];
    if (typeof value === 'number' && Number.isFinite(value)) return value;
  }
  return undefined;
};

export const mapApiCard = (raw: ApiCard, eurToUsd?: number): Card => {
  const tcg = raw.prices?.tcgplayer;
  const tcgMarket = firstNumber(tcg, ['market', 'market_price', 'tcg_player_market', 'mid']);
  const cardmarket = raw.prices?.cardmarket;
  const cardmarketAverage = firstNumber(cardmarket, ['7d_average', '30d_average', 'trend', 'lowest_near_mint', 'lowest']);
  const cardmarketLow = firstNumber(cardmarket, ['lowest_near_mint', 'lowest']);
  const usesCardmarket = tcgMarket === undefined && cardmarketAverage !== undefined;
  const conversion = usesCardmarket && eurToUsd ? eurToUsd : 1;
  const market = (tcgMarket ?? cardmarketAverage ?? 0) * conversion;
  const low = (firstNumber(tcg, ['low', 'low_price']) ?? cardmarketLow ?? market / conversion) * conversion;
  const high = (firstNumber(tcg, ['high', 'high_price']) ?? cardmarketAverage ?? market / conversion) * conversion;
  const currency = usesCardmarket ? (eurToUsd ? 'USD' : String(cardmarket?.currency || 'EUR')) : String(tcg?.currency || 'USD');
  const source = usesCardmarket
    ? `Cardmarket 7-day average${eurToUsd ? ' · ECB converted' : ''}`
    : 'TCGPlayer market';
  const setName = raw.episode?.name || 'Unknown Set';
  return {
    id: `api-${raw.id}`,
    name: raw.name,
    set: {
      id: String(raw.episode?.id ?? 'unknown'),
      name: setName,
      series: raw.episode?.series?.name || 'Pokémon TCG',
      releaseDate: raw.episode?.released_at || '',
    },
    number: raw.card_number || '—',
    rarity: raw.rarity || 'Unknown rarity',
    image: raw.image || '',
    accent: '#557EA8',
    price: {
      market,
      low,
      high,
      change7d: 0,
      updatedAt: new Date().toISOString(),
      currency,
      source,
    },
  };
};
