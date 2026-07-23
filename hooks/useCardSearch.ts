import { useEffect, useState } from 'react';
import { cards } from '@/data/cards';
import { Card } from '@/types';
import { searchCards, TcgApiError } from '@/services/tcgApi';

export function useCardSearch(query: string) {
  const [results, setResults] = useState<Card[]>(cards);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();
  const [source, setSource] = useState<'live' | 'mock'>('mock');

  useEffect(() => {
    const normalized = query.trim().toLowerCase();
    if (normalized.length < 2) {
      setResults(cards.filter(card =>
        `${card.name} ${card.set.name} ${card.number}`.toLowerCase().includes(normalized)));
      setLoading(false);
      setError(undefined);
      setSource('mock');
      return;
    }

    let active = true;
    const timer = setTimeout(async () => {
      setLoading(true);
      setError(undefined);
      try {
        const live = await searchCards(normalized);
        if (active) {
          setResults(live);
          setSource('live');
        }
      } catch (caught) {
        if (!active) return;
        const fallback = cards.filter(card =>
          `${card.name} ${card.set.name} ${card.number}`.toLowerCase().includes(normalized));
        setResults(fallback);
        setSource('mock');
        setError(caught instanceof TcgApiError ? caught.message : 'Live search is unavailable.');
      } finally {
        if (active) setLoading(false);
      }
    }, 450);
    return () => { active = false; clearTimeout(timer); };
  }, [query]);

  return { results, loading, error, source };
}
