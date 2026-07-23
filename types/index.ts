export type Condition = 'Near Mint' | 'Lightly Played' | 'Moderately Played' | 'Heavily Played' | 'Damaged';
export type ItemStatus = 'Owned' | 'Sold' | 'Traded';
export type ThemeMode = 'light' | 'dark' | 'system';

export interface CardSet { id: string; name: string; series: string; releaseDate: string; }
export interface MarketPrice {
  market: number; low: number; high: number; change7d: number; updatedAt: string;
  currency?: string; source?: string;
}
export interface Card {
  id: string; name: string; set: CardSet; number: string; rarity: string;
  image: string; accent: string; price: MarketPrice;
}
export interface CollectionItem {
  id: string; cardId: string; condition: Condition; purchasePrice: number;
  purchaseDate: string; quantity: number; status: ItemStatus; notes?: string;
}
export interface WishlistItem {
  id: string; cardId: string; targetPrice: number; priority: 1 | 2 | 3; notes?: string;
}
export interface TradeItem { id: string; cardId: string; condition: Condition; quantity: number; }
export interface Trade { id: string; createdAt: string; yours: TradeItem[]; theirs: TradeItem[]; notes?: string; }
export interface DealThresholds { great: number; good: number; fair: number; }
export interface UserSettings {
  collectorName: string; currency: string; defaultCondition: Condition;
  theme: ThemeMode; dealThresholds: DealThresholds;
}
