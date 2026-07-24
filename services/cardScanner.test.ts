import { describe, expect, it } from 'vitest';
import { cards } from '../data/cards';
import { demoScanCardImage, extractCardClues, rankCardCandidates } from './cardScanner';

describe('card scan matching', () => {
  it('extracts a known name and collector number from noisy OCR', () => {
    const clues = extractCardClues('BASIC\nCharizard ex\n330 HP\n199 / 165\nBurning Darkness');
    expect(clues.name).toBe('Charizard ex');
    expect(clues.number).toBe('199');
  });

  it('ranks an exact name and number first', () => {
    const ranked = rankCardCandidates(cards, 'Charizard ex\n199/165\n330 HP');
    expect(ranked[0].id).toBe('sv03pt5-199');
  });

  it('can match primarily by collector number', () => {
    const ranked = rankCardCandidates(cards, 'BASIC\nMew\n151 / 165');
    expect(ranked[0].id).toBe('sv03pt5-151');
  });

  it('provides a stable, disclosed demo candidate flow', () => {
    const first = demoScanCardImage('file:///portfolio-card.jpg');
    const second = demoScanCardImage('file:///portfolio-card.jpg');
    expect(first.candidates).toHaveLength(3);
    expect(first.candidates[0].id).toBe(second.candidates[0].id);
    expect(first.clues.name).toBe(first.candidates[0].name);
  });
});
