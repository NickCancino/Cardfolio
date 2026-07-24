# Cardfolio

Cardfolio is a polished, mobile-first Pokémon card portfolio built with Expo, React Native, and TypeScript. It gives collectors one place to identify cards, track collection value, manage a wishlist, evaluate purchases, and compare trades.

> Cardfolio is an independent portfolio project. It is not affiliated with Pokémon, Nintendo, Game Freak, or The Pokémon Company.

## Highlights

- Camera capture and photo-library scanning workflow
- On-device ML Kit OCR for native iOS and Android development builds
- Clearly disclosed interactive recognition demo in Expo Go and web
- Live catalog search with resilient bundled-data fallback
- Condition-adjusted estimates with manual percentage fine-tuning
- Persistent collection and wishlist management
- Swipe-to-delete gestures and animated in-app feedback
- Deal scoring and two-sided trade comparison
- Light, dark, and system appearance modes
- Responsive web support for easy portfolio review
- Type-safe business logic with automated tests

## Screenshots

| Dashboard | Card details | Collection |
| --- | --- | --- |
| ![Cardfolio dashboard](docs/screenshots/dashboard.png) | ![Condition-adjusted card details](docs/screenshots/card-details.png) | ![Cardfolio collection](docs/screenshots/collection.png) |

## How recognition works

Cardfolio supports two intentionally separate recognition paths:

```mermaid
flowchart LR
    A["Capture or choose a card photo"] --> B{"Runtime"}
    B -->|"Native development build"| C["On-device ML Kit OCR"]
    B -->|"Expo Go or web"| D["Disclosed portfolio demo match"]
    C --> E["Extract name and collector number"]
    D --> F["Representative catalog candidates"]
    E --> G["Search and rank catalog matches"]
    F --> H["User confirms printing"]
    G --> H
    H --> I["Card details, collection, or wishlist"]
```

The native path keeps recognition on-device. OCR text is normalized, parsed for a likely card name and collector number, and scored against catalog results. When native OCR is unavailable, the app preserves the complete interaction flow with an explicit demo-mode explanation rather than pretending recognition occurred.

## Valuation model

Near Mint market value is the baseline. Condition presets apply the following starting multipliers:

| Condition | Baseline |
| --- | ---: |
| Near Mint | 100% |
| Lightly Played | 85% |
| Moderately Played | 70% |
| Heavily Played | 55% |
| Damaged | 35% |

Users can fine-tune the percentage for wear, centering, and surface quality. Condition-adjusted values flow through collection totals, gain/loss, deal scoring, and trade comparisons.

## Technology

- Expo SDK 54 and Expo Router
- React 19 and React Native 0.81
- TypeScript
- Expo Camera and Image Picker
- Google ML Kit on-device text recognition
- AsyncStorage and React Context
- Vitest
- React Native Web

## Run the portfolio demo

Requirements: Node.js 20+ and pnpm.

```bash
pnpm install
pnpm start
```

Scan the QR code with Expo Go, or press `w` to open the responsive web version. Camera recognition runs in disclosed demo mode in these environments; search and all portfolio-management features remain fully interactive.

Run the web version directly:

```bash
pnpm web
```

## Run native OCR

ML Kit requires a native development build because Expo Go cannot load arbitrary native modules.

Android:

```bash
pnpm exec expo run:android
```

iOS requires macOS with Xcode for a local build, or an Apple Developer membership for an EAS device build.

## Live catalog configuration

The app can query the Pokémon TCG API through the configured provider. Copy `.env.example` to `.env` and supply the three `EXPO_PUBLIC_TCG_API_*` values.

If the service is unavailable or unconfigured, search automatically falls back to the bundled catalog. Public production deployments should proxy authenticated catalog requests through a backend rather than embedding provider credentials in the client.

## Quality checks

```bash
pnpm typecheck
pnpm test
```

The tests cover valuation utilities, API mapping and failure behavior, OCR clue extraction, candidate ranking, and deterministic portfolio demo recognition.

## Architecture notes

- Domain models and valuation rules are isolated from screens.
- Live API cards are registered into the same lookup path as bundled cards.
- API responses are cached locally to reduce quota usage.
- The scanner parser and ranking logic are pure functions and independently tested.
- Native OCR is dynamically loaded, allowing web and Expo Go to degrade gracefully.
- User state remains local-first and persists between sessions.

## Scope

Cardfolio is complete as a portfolio demonstration. It intentionally does not include accounts, payments, cloud synchronization, automatic professional grading, or production marketplace integrations. Market estimates are informational and should not be treated as appraisals.

## License

[MIT](LICENSE)
