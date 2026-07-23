import { describe, expect, it } from 'vitest';
import { mapApiCard } from './tcgMapper';

describe('TCG API mapping', () => {
  it('maps a RapidAPI card into the app model', () => {
    const card = mapApiCard({
      id: 3852,
      name: 'Giratina VSTAR',
      card_number: 'GG69',
      rarity: 'Rare Secret',
      image: 'https://example.com/card.png',
      episode: { id: 21, name: 'Crown Zenith', released_at: '2023-01-20', series: { name: 'Sword & Shield' } },
      prices: {
        tcgplayer: { market: 122.5, low: 110, currency: 'USD' },
        cardmarket: { lowest_near_mint: 105 },
      },
    });
    expect(card.id).toBe('api-3852');
    expect(card.set.name).toBe('Crown Zenith');
    expect(card.price.market).toBe(122.5);
    expect(card.price.low).toBe(110);
  });

  it('falls back to Cardmarket pricing', () => {
    const card = mapApiCard({
      id: 1,
      name: 'Test Card',
      prices: { cardmarket: { currency: 'EUR', lowest_near_mint: 42, '7d_average': 50 } },
    }, 1.2);
    expect(card.price.market).toBe(60);
    expect(card.price.low).toBe(50.4);
    expect(card.price.currency).toBe('USD');
    expect(card.price.source).toContain('ECB converted');
  });
});
