import { cards } from '../data/cards';
import { Card } from '../types';

const normalize = (value: string) => value.toLowerCase().replace(/[^\p{L}\p{N}/]+/gu, ' ').trim();
const ignoredLine = /^(basic|stage\s*[12]|trainer|supporter|item|energy|pok[eé]mon|rule|weakness|resistance|retreat|illus\.?|hp\s*\d+)$/i;

export type CardScanClues = {
  name?: string;
  number?: string;
  lines: string[];
};

export function extractCardClues(rawText: string, catalog: Card[] = cards): CardScanClues {
  const lines = rawText.split(/\r?\n/)
    .map(line => line.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  const normalizedText = normalize(rawText);
  const numberMatch = rawText.match(/\b(?:[A-Z]{0,4}\s*)?(\d{1,3})\s*\/\s*(?:[A-Z]{0,4}\s*)?(\d{1,3})\b/i);
  const knownName = [...catalog]
    .sort((a, b) => b.name.length - a.name.length)
    .find(card => normalizedText.includes(normalize(card.name)));
  const likelyName = lines.slice(0, 8).find(line => {
    const words = line.split(/\s+/);
    return /[a-z]/i.test(line) && line.length >= 3 && line.length <= 34 &&
      words.length <= 5 && !ignoredLine.test(line) && !/^\d|damage|ability|attack|during|your |this /i.test(line);
  });
  return {
    name: knownName?.name ?? likelyName,
    number: numberMatch?.[1],
    lines,
  };
}

export function rankCardCandidates(catalog: Card[], rawText: string, clues = extractCardClues(rawText, catalog)) {
  const normalizedText = normalize(rawText);
  const clueName = normalize(clues.name ?? '');
  return catalog.map(card => {
    const cardName = normalize(card.name);
    const printedNumber = card.number.split('/')[0].replace(/\D/g, '');
    let score = 0;
    if (normalizedText.includes(cardName)) score += 100;
    if (clueName && (cardName.includes(clueName) || clueName.includes(cardName))) score += 55;
    if (clues.number && printedNumber === clues.number.replace(/\D/g, '')) score += 65;
    for (const token of cardName.split(' ')) if (token.length > 2 && normalizedText.includes(token)) score += 8;
    return { card, score };
  }).filter(result => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(result => result.card);
}

export async function scanCardImage(imageUri: string) {
  let recognizeText: (path: string) => Promise<{ text: string }>;
  try {
    ({ recognizeText } = await import('@infinitered/react-native-mlkit-text-recognition'));
  } catch {
    throw new Error('On-device scanning requires a Cardfolio development build. Expo Go does not include the OCR module.');
  }
  let recognized: { text: string };
  try {
    recognized = await recognizeText(imageUri);
  } catch (error) {
    const message = error instanceof Error ? error.message : '';
    if (/native module|RNMLKit|not found/i.test(message)) {
      throw new Error('On-device scanning requires a Cardfolio development build. Expo Go does not include the OCR module.');
    }
    throw new Error('Card text could not be read. Retake the photo in bright, even light with the full card visible.');
  }
  if (!recognized.text.trim()) throw new Error('No card text was detected. Move closer and avoid glare, then try again.');
  const clues = extractCardClues(recognized.text);
  let live: Card[] = [];
  if (clues.name) {
    try {
      const { searchCards } = await import('./tcgApi');
      live = await searchCards(clues.name);
    } catch { /* Local matching remains available offline. */ }
  }
  const unique = [...live, ...cards].filter((card, index, all) => all.findIndex(item => item.id === card.id) === index);
  return {
    text: recognized.text,
    clues,
    candidates: rankCardCandidates(unique, recognized.text, clues).slice(0, 5),
  };
}

export function demoScanCardImage(imageUri: string) {
  const featured = cards.filter(card => ['Charizard ex', 'Mew ex', 'Dragonair', 'Magikarp', 'Mewtwo VSTAR'].includes(card.name));
  const seed = [...imageUri].reduce((total, character) => total + character.charCodeAt(0), 0);
  const selected = featured[seed % featured.length];
  const candidates = [selected, ...featured.filter(card => card.id !== selected.id)].slice(0, 3);
  return {
    text: `${selected.name}\n${selected.number}`,
    clues: { name: selected.name, number: selected.number.split('/')[0], lines: [selected.name, selected.number] },
    candidates,
  };
}
