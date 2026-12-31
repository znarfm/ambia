# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Focus, sleep, and relaxation seekers on desktop or mobile web who want instant, ad-free procedural soundscapes without accounts, downloads, or looping audio artifacts.

## Product Purpose

Ambia is a minimalist "Sensory Sanctuary" Progressive Web App that generates real-time White, Pink, and Brown/Red noise using the Web Audio API. Success means immediate playback, effortless distraction masking, and restful sleep or sustained deep focus—even offline.

## Positioning

Unlike streaming playlists or static looped audio files, Ambia synthesizes infinite, seamless soundscapes directly in the browser via the Web Audio API and pairs them with a quiet, distraction-free interface, keyboard-first navigation, tactile haptics, and optional on-device Mood Sync.

## Operating Context

Used during deep-work sessions on desktop (keyboard shortcuts: `SPACE`, `↑`/`↓`, `←`/`→`, `T`, `M`, `A`, `E`; mouse-wheel volume control) and wind-down/sleep sessions on mobile (installable PWA, offline support, sleep timer, touch/haptic controls, safe-area inset handling). Developed as part of the "Current Trends and Topics in Computing" course.

## Capabilities and Constraints

- **Procedural Audio**: Real-time Web Audio API synthesis for White, Pink, and Brown noise (30s stereo-free mono buffer loops warmed up for seamless playback).
- **Dynamic Noise & Theme Context**: Switching between White, Pink, and Brown shifts active theme accents and ambient aura; supports Light, Dark, and System color themes via `next-themes`.
- **Sleep Timer**: 15, 30, and 60 minute presets plus custom minute duration, persisted across reloads and synced on visibility change.
- **Persistence**: Saves volume, active noise, and timer state in `localStorage` (Mood Sync intentionally resets off on reload).
- **Media Session & Haptics**: Integrates browser Media Session API controls and Web Haptics feedback on interactive controls.
- **Optional Mood Sync**: Opt-in client-side webcam emotion detection using `face-api.js` models in `/public/models` (requires HTTPS or `localhost`). Maps detected emotions to noise types automatically.
- **PWA & Offline**: Installable with offline fallback (`/~offline`) via Serwist service worker.
- **Explicit Absences**: No user accounts, backend database, cloud sync, analytics, ads, or custom audio mixing across multiple simultaneous noise channels.

## Brand Commitments

- **Name**: Ambia (`ambia.meinard.dev`).
- **Voice**: Calm, sparse, restorative, and editorial—recedes so the audio stays primary.
- **Attribution**: Created by `znarfm` (`https://github.com/znarfm/ambia`).
- **Identity Assets**: `public/favicon.svg`, `app/icon.tsx`, `app/apple-icon.tsx`, `app/opengraph-image.tsx`, `app/manifest.ts`.

## Evidence on Hand

- Production app routes: `app/page.tsx`, `app/error.tsx`, `app/loading.tsx`, `app/not-found.tsx`, `app/~offline/page.tsx`.
- Core references cited in About modal: YouTube video on noise types, AAS 2024 paper (`p76.pdf`), and _Noise & Health_ (2020) spectral content study.
- No testimonials, pricing tiers, or usage benchmarks exist in the repository; do not fabricate them.

## Product Principles

1. **Recede Behind Sound**: Every interface element exists to support listening, not compete for attention.
2. **Instant & Offline-First**: Playback, timers, and saved preferences work immediately with zero network dependency once cached.
3. **Keyboard & Touch Parity**: Core controls are reachable with one keystroke on desktop and comfortable 44px+ targets with subtle haptics on mobile.
4. **Opt-In Sensing**: Camera-based Mood Sync is disabled by default and clearly fails back to manual control if denied or unavailable.

## Accessibility & Inclusion

- Explicit `type="button"` and descriptive `aria-label` attributes on icon-only and playback controls.
- Supports reduced eye strain via warm off-white/charcoal surfaces and both Light and Dark modes.
- Full keyboard shortcut coverage with input/textarea focus guards so typing in custom timer inputs never triggers playback shortcuts.
