# Cardfolio

Cardfolio is a mobile-first Pokémon card collection and pricing prototype built with Expo and React Native. It gives collectors a calm, premium workspace for scanning or searching cards, comparing deals, managing a collection and wishlist, and evaluating trades.

> This portfolio project is unofficial and is not affiliated with Pokémon, Nintendo, Game Freak, or The Pokémon Company.

## Features

- Collector dashboard with value, cost basis, gains, highlights, and quick actions
- Camera capture and photo upload flow with simulated card matching
- Search by name, set, or collector number across 15 realistic mock cards
- Card details with manual condition selection and 7-day movement
- Live deal rating and configurable calculation thresholds
- Searchable, sortable collection with status and gain/loss tracking
- Target-aware wishlist with purchase-to-collection workflow
- Two-sided trade calculator with locally saved trades
- Persistent local state, sample-data reset, and light/dark/system themes
- Unit-tested pricing calculations

## Technology

Expo SDK 54, React Native, TypeScript, Expo Router, Expo Camera, Expo Image Picker, AsyncStorage, React Context, and Vitest.

## Screenshots

| Dashboard | Scanner | Collection |
| --- | --- | --- |
| _Add screenshot_ | _Add screenshot_ | _Add screenshot_ |

## Run locally

1. Install Node.js 20 or newer and the Expo Go app on your phone.
2. In this folder, run `npm install`.
3. Run `npm start`.
4. Scan the terminal QR code with Expo Go. Your phone and computer should be on the same network.

Use `npm test` for calculation tests and `npm run typecheck` for TypeScript validation.

## Current limitations

Recognition, market prices, price history, and card imagery are mock/demo data. There is no authentication, cloud sync, automatic grading, payment handling, or production deployment. Collection editing uses a compact prototype interaction: long-press an item to manage it.

## Planned

Real card recognition, Pokémon TCG and market-price API integrations, historical charts, accounts and cloud sync, price alerts, slab/barcode scanning, collection import/export, richer filters, and saved-trade history.

API endpoints can later be supplied through the variables shown in `.env.example`.

## Live card data

Search uses the Pokémon TCG API by TCGGO through RapidAPI when the three
`EXPO_PUBLIC_TCG_API_*` values are configured in `.env`. Results are cached
locally for 15 minutes to conserve the request quota. If the service is
unavailable, search automatically falls back to the bundled sample catalog.

Because Expo public environment variables are embedded in the client bundle,
use this setup only for local development. A public release should call the
provider through a backend proxy that keeps the RapidAPI key private.
