import { Card } from '../types';

const set = (id: string, name: string, series: string, releaseDate: string) => ({ id, name, series, releaseDate });
const sets = {
  base: set('base1', 'Base Set', 'Original', '1999-01-09'),
  neo: set('neo4', 'Neo Destiny', 'Neo', '2002-02-28'),
  evo: set('xy12', 'Evolutions', 'XY', '2016-11-02'),
  hf: set('sm115', 'Hidden Fates', 'Sun & Moon', '2019-08-23'),
  vs: set('swsh12pt5', 'Crown Zenith', 'Sword & Shield', '2023-01-20'),
  pa: set('sv02', 'Paldea Evolved', 'Scarlet & Violet', '2023-06-09'),
  mew: set('sv03pt5', '151', 'Scarlet & Violet', '2023-09-22'),
  tf: set('sv05', 'Temporal Forces', 'Scarlet & Violet', '2024-03-22'),
};
const price = (market: number, change7d: number) => ({
  market, low: +(market * .86).toFixed(2), high: +(market * 1.18).toFixed(2), change7d,
  updatedAt: '2026-07-23', currency: 'USD', source: 'Sample market data',
});
const img = (id: string) => {
  const [setId, number] = id.split('/');
  return `https://images.pokemontcg.io/${setId}/${number}_hires.png`;
};

export const cards: Card[] = [
  { id:'base1-4', name:'Charizard', set:sets.base, number:'4/102', rarity:'Rare Holo', image:img('base1/4'), accent:'#B45F45', price:price(389.20,3.8) },
  { id:'base1-2', name:'Blastoise', set:sets.base, number:'2/102', rarity:'Rare Holo', image:img('base1/2'), accent:'#507CA8', price:price(124.50,-1.2) },
  { id:'base1-15', name:'Venusaur', set:sets.base, number:'15/102', rarity:'Rare Holo', image:img('base1/15'), accent:'#5E8668', price:price(98.75,2.1) },
  { id:'neo4-109', name:'Shining Mewtwo', set:sets.neo, number:'109/105', rarity:'Secret Rare', image:img('neo4/109'), accent:'#7A6A96', price:price(445.00,5.4) },
  { id:'xy12-11', name:'Charizard', set:sets.evo, number:'11/108', rarity:'Rare Holo', image:img('xy12/11'), accent:'#B45F45', price:price(54.30,-2.8) },
  { id:'sm115-44', name:'Moltres & Zapdos & Articuno-GX', set:sets.hf, number:'44/68', rarity:'Rare Holo GX', image:img('sm115/44'), accent:'#B89556', price:price(16.80,1.4) },
  { id:'swsh12pt5-GG44', name:'Mewtwo VSTAR', set:sets.vs, number:'GG44/GG70', rarity:'Ultra Rare', image:img('swsh12pt5/GG44'), accent:'#766C99', price:price(108.25,7.2) },
  { id:'swsh12pt5-GG36', name:'Entei V', set:sets.vs, number:'GG36/GG70', rarity:'Ultra Rare', image:img('swsh12pt5/GG36'), accent:'#A95657', price:price(28.60,0.8) },
  { id:'sv02-269', name:'Iono', set:sets.pa, number:'269/193', rarity:'Special Illustration Rare', image:img('sv2/269'), accent:'#8B718E', price:price(83.40,-4.1) },
  { id:'sv02-203', name:'Magikarp', set:sets.pa, number:'203/193', rarity:'Illustration Rare', image:img('sv2/203'), accent:'#507CA8', price:price(182.90,9.5) },
  { id:'sv03pt5-199', name:'Charizard ex', set:sets.mew, number:'199/165', rarity:'Special Illustration Rare', image:img('sv3pt5/199'), accent:'#B45F45', price:price(214.75,4.3) },
  { id:'sv03pt5-151', name:'Mew ex', set:sets.mew, number:'151/165', rarity:'Double Rare', image:img('sv3pt5/151'), accent:'#90789E', price:price(12.40,-.4) },
  { id:'sv03pt5-181', name:'Dragonair', set:sets.mew, number:'181/165', rarity:'Illustration Rare', image:img('sv3pt5/181'), accent:'#6F8CA5', price:price(27.85,2.7) },
  { id:'sv05-203', name:'Gouging Fire ex', set:sets.tf, number:'203/162', rarity:'Special Illustration Rare', image:img('sv5/203'), accent:'#A95C4B', price:price(62.15,-3.5) },
  { id:'sv05-208', name:'Iron Crown ex', set:sets.tf, number:'208/162', rarity:'Special Illustration Rare', image:img('sv5/208'), accent:'#4F8292', price:price(48.90,6.1) },
];
const apiCards = new Map<string, Card>();

export const registerApiCards = (incoming: Card[]) => {
  incoming.forEach(card => apiCards.set(card.id, card));
};

export const cardById = (id: string) =>
  cards.find(card => card.id === id) ?? apiCards.get(id)!;
