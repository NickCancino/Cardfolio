import { describe, expect, it } from 'vitest';
import { conditionPrice, dealPercent, dealRating, gainLoss, tradeComparison, wishlistDistance } from './calculations';
describe('collector calculations', () => {
  it('calculates deal percentage', () => expect(dealPercent(80, 100)).toBe(-20));
  it('rates deal thresholds', () => {
    expect(dealRating(84, 100)).toBe('Great Deal');
    expect(dealRating(90, 100)).toBe('Good Deal');
    expect(dealRating(102, 100)).toBe('Fair Price');
    expect(dealRating(110, 100)).toBe('Overpriced');
  });
  it('calculates gain and loss across quantity', () => expect(gainLoss(20, 12, 3)).toBe(24));
  it('compares trade sides', () => expect(tradeComparison(100, 120).assessment).toBe('Strongly in Your Favor'));
  it('calculates wishlist target distance', () => expect(wishlistDistance(40, 45)).toBe(-5));
  it('adjusts market value for condition', () => {
    expect(conditionPrice(100, 'Near Mint')).toBe(100);
    expect(conditionPrice(100, 'Lightly Played')).toBe(85);
    expect(conditionPrice(100, 'Damaged')).toBe(35);
    expect(conditionPrice(100, 'Near Mint', -12)).toBe(88);
  });
});
