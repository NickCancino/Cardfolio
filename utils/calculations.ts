import { DealThresholds } from '@/types';

export const money = (value: number, currency = 'USD') =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(value);
export const dealPercent = (asking: number, market: number) => market ? ((asking - market) / market) * 100 : 0;
export const dealRating = (asking: number, market: number, t: DealThresholds = { great: -15, good: -5, fair: 5 }) => {
  const percent = dealPercent(asking, market);
  if (percent <= t.great) return 'Great Deal';
  if (percent <= t.good) return 'Good Deal';
  if (percent <= t.fair) return 'Fair Price';
  return 'Overpriced';
};
export const gainLoss = (market: number, purchase: number, quantity = 1) => (market - purchase) * quantity;
export const wishlistDistance = (market: number, target: number) => market - target;
export const tradeComparison = (yours: number, theirs: number) => {
  const difference = theirs - yours;
  const percent = yours ? (difference / yours) * 100 : (theirs ? 100 : 0);
  const assessment = percent >= 15 ? 'Strongly in Your Favor'
    : percent >= 5 ? 'Slightly in Your Favor'
    : percent > -5 ? 'Fair Trade'
    : percent > -15 ? 'Slightly Against You' : 'Strongly Against You';
  return { difference, percent, assessment };
};
