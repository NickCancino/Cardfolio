import AsyncStorage from '@react-native-async-storage/async-storage';

const CACHE_KEY = '@cardfolio/exchange-rates/eur-usd/v1';
const CACHE_TTL = 24 * 60 * 60 * 1000;
const ECB_URL = 'https://data-api.ecb.europa.eu/service/data/EXR/D.USD.EUR.SP00.A?format=csvdata&lastNObservations=1';

type CachedRate = { rate: number; date: string; savedAt: number };

export async function getEurToUsdRate(): Promise<{ rate: number; date: string } | undefined> {
  const stored = await AsyncStorage.getItem(CACHE_KEY);
  if (stored) {
    const cached = JSON.parse(stored) as CachedRate;
    if (Date.now() - cached.savedAt < CACHE_TTL) return cached;
  }

  try {
    const response = await fetch(ECB_URL, { headers: { accept: 'text/csv' } });
    if (!response.ok) return stored ? JSON.parse(stored) as CachedRate : undefined;
    const rows = (await response.text()).trim().split(/\r?\n/);
    if (rows.length < 2) return undefined;
    const headers = rows[0].split(',');
    const values = rows[rows.length - 1].split(',');
    const rate = Number(values[headers.indexOf('OBS_VALUE')]);
    const date = values[headers.indexOf('TIME_PERIOD')];
    if (!Number.isFinite(rate) || !date) return undefined;
    await AsyncStorage.setItem(CACHE_KEY, JSON.stringify({ rate, date, savedAt: Date.now() } satisfies CachedRate));
    return { rate, date };
  } catch {
    return stored ? JSON.parse(stored) as CachedRate : undefined;
  }
}
