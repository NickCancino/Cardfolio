import AsyncStorage from '@react-native-async-storage/async-storage';
import { Card } from '@/types';
import { registerApiCards } from '@/data/cards';
import { ApiCard, mapApiCard } from './tcgMapper';
import { getEurToUsdRate } from './exchangeRates';

const BASE_URL = process.env.EXPO_PUBLIC_TCG_API_URL;
const API_HOST = process.env.EXPO_PUBLIC_RAPIDAPI_HOST;
const API_KEY = process.env.EXPO_PUBLIC_RAPIDAPI_KEY;
const CACHE_PREFIX = '@cardfolio/tcg-cache/v1/';
const CACHE_TTL = 15 * 60 * 1000;

type ListResponse = {
  data: ApiCard[];
  results?: number;
  paging?: { current: number; total: number; per_page: number };
};

type Cached<T> = { savedAt: number; value: T };

export class TcgApiError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = 'TcgApiError';
  }
}

const configurationError = () => {
  if (!BASE_URL || !API_HOST || !API_KEY) {
    return new TcgApiError('RapidAPI is not configured. Add the three EXPO_PUBLIC_TCG_API values to .env.');
  }
};

async function request<T>(path: string): Promise<T> {
  const configError = configurationError();
  if (configError) throw configError;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);
  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      headers: {
        accept: 'application/json',
        'x-rapidapi-host': API_HOST!,
        'x-rapidapi-key': API_KEY!,
      },
      signal: controller.signal,
    });
    if (!response.ok) {
      const body = await response.json().catch(() => ({})) as { message?: string };
      throw new TcgApiError(body.message || `Card service returned ${response.status}.`, response.status);
    }
    return await response.json() as T;
  } catch (error) {
    if (error instanceof TcgApiError) throw error;
    if (error instanceof Error && error.name === 'AbortError') throw new TcgApiError('Card search timed out. Try again.');
    throw new TcgApiError('Could not reach the card service. Check your connection.');
  } finally {
    clearTimeout(timeout);
  }
}

async function cached<T>(key: string, load: () => Promise<T>): Promise<T> {
  const storageKey = `${CACHE_PREFIX}${key}`;
  const stored = await AsyncStorage.getItem(storageKey);
  if (stored) {
    const parsed = JSON.parse(stored) as Cached<T>;
    if (Date.now() - parsed.savedAt < CACHE_TTL) return parsed.value;
  }
  const value = await load();
  await AsyncStorage.setItem(storageKey, JSON.stringify({ savedAt: Date.now(), value } satisfies Cached<T>));
  return value;
}

export async function searchCards(query: string): Promise<Card[]> {
  const normalized = query.trim();
  if (!normalized) return [];
  const result = await cached(`search:${normalized.toLowerCase()}`, () =>
    request<ListResponse>(`/cards?search=${encodeURIComponent(normalized)}&sort=relevance&per_page=20`));
  const exchange = await getEurToUsdRate();
  const mapped = result.data.map(card => mapApiCard(card, exchange?.rate));
  registerApiCards(mapped);
  return mapped;
}

export async function getCard(apiId: string): Promise<Card> {
  const numericId = apiId.replace(/^api-/, '');
  const result = await cached(`card:${numericId}`, () =>
    request<{ data: ApiCard }>(`/cards/${encodeURIComponent(numericId)}`));
  const exchange = await getEurToUsdRate();
  const mapped = mapApiCard(result.data, exchange?.rate);
  registerApiCards([mapped]);
  return mapped;
}

export async function checkApiHealth() {
  return request<{ status: string; timestamp?: string }>('/healthcheck');
}
