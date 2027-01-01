---
name: Ambia
description: The Sensory Sanctuary — quiet, atmospheric procedural noise generator PWA.
colors:
  surface-dark: "#0e0e0e"
  surface-container-lowest-dark: "#000000"
  surface-container-low-dark: "#131313"
  surface-container-dark: "#191a1a"
  surface-container-high-dark: "#1f2020"
  surface-container-highest-dark: "#252626"
  on-surface-dark: "#e7e5e5"
  on-surface-variant-dark: "#acabaa"
  primary-dark: "#e3c28e"
  primary-dim-dark: "#d4b481"
  primary-container-dark: "#5a431a"
  outline-dark: "#767575"
  outline-variant-dark: "#484848"
  surface-light: "#fcf9f8"
  surface-container-lowest-light: "#ffffff"
  surface-container-low-light: "#f7f3f2"
  surface-container-light: "#f1eeed"
  surface-container-high-light: "#ebe9e7"
  surface-container-highest-light: "#e6e2e1"
  on-surface-light: "#1c1b1b"
  on-surface-variant-light: "#484746"
  primary-light: "#745b30"
  primary-dim-light: "#5c4826"
  primary-container-light: "#ffdeab"
  outline-variant-light: "#cec6b9"
  noise-white-light: "#4a4a4a"
  noise-white-dark: "#ffffff"
  noise-pink-light: "#c91858"
  noise-pink-dark: "#ffb2bb"
  noise-brown-light: "#745b30"
  noise-brown-dark: "#e3c28e"
  error: "#ed7f64"
  error-light: "#b83b21"
  error-dim: "#ba573f"
  error-container: "#7e2b17"
typography:
  display:
    fontFamily: "Manrope, sans-serif"
    fontSize: "8rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.05em"
  display-mobile:
    fontFamily: "Manrope, sans-serif"
    fontSize: "5rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.05em"
  title:
    fontFamily: "Manrope, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 300
    lineHeight: 1.625
    letterSpacing: "0em"
  body-sm:
    fontFamily: "Manrope, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "Manrope, sans-serif"
    fontSize: "0.625rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.3em"
  mono-timer:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.2
rounded:
  md: "6px"
  lg: "12px"
  xl: "16px"
  modal-sheet: "40px"
  modal-card: "24px"
  full: "9999px"
spacing:
  control-gap: "8px"
  section-px: "24px"
  chrome-px: "32px"
  footer-py: "24px"
  footer-py-md: "32px"
components:
  play-button:
    backgroundColor: "{colors.primary-dark}"
    textColor: "{colors.surface-container-lowest-dark}"
    rounded: "{rounded.full}"
    height: "64px"
    width: "64px"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface-variant-dark}"
    rounded: "{rounded.full}"
    height: "44px"
    width: "44px"
  timer-chip:
    backgroundColor: "{colors.surface-container-highest-dark}"
    textColor: "{colors.on-surface-dark}"
    rounded: "{rounded.lg}"
    height: "44px"
    width: "44px"
  timer-chip-active:
    backgroundColor: "{colors.primary-container-dark}"
    textColor: "{colors.primary-dark}"
    rounded: "{rounded.lg}"
    height: "44px"
    width: "44px"
  timer-chip-off:
    backgroundColor: "rgba(237, 127, 100, 0.1)"
    textColor: "{colors.error}"
    rounded: "{rounded.lg}"
    height: "44px"
    width: "44px"
  keycap-tooltip:
    backgroundColor: "{colors.surface-container-highest-dark}"
    textColor: "{colors.primary-dark}"
    rounded: "{rounded.md}"
    padding: "4px 8px"
    typography: "{typography.label}"
  timer-pill:
    backgroundColor: "rgba(37, 38, 38, 0.4)"
    textColor: "{colors.on-surface-variant-dark}"
    rounded: "{rounded.full}"
    height: "44px"
    padding: "0 16px"
---

# Design System: Ambia (The Sensory Sanctuary)

## Overview

**Creative North Star: "The Digital Breath."**

Ambia uses a "Quiet UI" editorial aesthetic designed to recede behind procedural audio. Each noise type occupies a full-viewport scroll-snap canvas anchored by generous negative space, a slow-drifting ambient aura, and a single dynamic accent color. Sticky header and footer chrome float delicately over the canvas with translucent blur rather than heavy opaque panels.

Instead of card grids or divider lines, Ambia separates surfaces through subtle tonal stepping and frosted glass overlays. Typography stays strictly in Manrope (plus system monospace strictly for tabular countdown readouts), keeping visual hierarchy calm, warm, and legible across both light and dark modes.

**Key Characteristics:**

- Full-viewport vertical scroll-snap canvases for White, Pink, and Brown soundscapes.
- Dynamic CSS custom properties (`--dynamic-primary`, `--dynamic-container`, `--dynamic-glow`, `--dynamic-text`) that re-theme controls and auras per active noise.
- Translucent frosted chrome (80% surface + backdrop blur) with barely-there ghost borders.
- **Slow, atmospheric transitions** (500ms–700ms) for theme/section shifts, shared `--ease-sanctuary` (`cubic-bezier(0.16, 1, 0.3, 1)`) for reveals and tooltips, `ResponsiveDialog` transitions (`@radix-ui/react-dialog` centered card on `sm:+`, `vaul` `Drawer` bottom sheet on mobile), and infinite radial-gradient breathing auras (15s), paused automatically on off-screen canvases and under `prefers-reduced-motion: reduce`.
- Light and dark mode parity with warm charcoal dark surfaces and soft off-white light surfaces.

## Colors

An atmospheric tonal system pairing warm neutral paper-like surfaces with dynamic soundscape accents that shift automatically as the user scrolls or enables Mood Sync.

### Primary & Dynamic Noise Accents

- **Warm Gold (Dark Primary)** (#e3c28e): Default dark-mode primary and Brown noise accent.
- **Deep Bronze (Light Primary)** (#745b30): Default light-mode primary and Brown noise accent.
- **Pure Haze (White Noise Dark)** (#ffffff): Active accent on the White noise canvas in dark mode.
- **Graphite Mist (White Noise Light)** (#4a4a4a): Active accent on the White noise canvas in light mode.
- **Blush Noise (Pink Noise Dark)** (#ffb2bb): Active accent on the Pink noise canvas in dark mode.
- **Rose Signal (Pink Noise Light)** (#c91858): Active accent on the Pink noise canvas and `--noise-pink-text` in light mode (5.08:1 on `#f7f3f2`, 4.62:1 on `#ebe9e7`).
- **Muted Coral (Error Dark)** (#ed7f64): Destructive/off actions in dark mode (timer `OFF`, muted volume icon, error state).
- **Burnt Sienna (Error Light)** (#b83b21): Destructive/off actions in light mode (5.44:1 on `#fcf9f8`, 4.70:1 on `error/10`).

### Neutral Surfaces

- **Obsidian Base (Dark Surface)** (#0e0e0e): Primary dark canvas (`surface`), sticky chrome base at 80% opacity.
- **Void Black (Dark Lowest)** (#000000): Deepest tonal band used on the Brown noise section.
- **Charcoal Low (Dark Low)** (#131313): Subtle recessed band used on the Pink noise section.
- **Smoke Container (Dark Container High)** (#1f2020): Modals and Mood Sync pill container.
- **Mist Variant (Dark Highest / Variant)** (#252626): Timer chips, keycap badges, and inputs.
- **Off-White Paper (Light Surface)** (#fcf9f8): Primary light canvas and warm inverse text base.
- **Soft Alabaster (Light Low / Container / High / Highest)** (#f7f3f2, #f1eeed, #ebe9e7, #e6e2e1): Stepped light-mode layers.
- **Fog Text (Dark On-Surface)** (#e7e5e5) and **Ash Variant** (#acabaa): High-comfort dark-mode body and icon inks.
- **Charcoal Ink (Light On-Surface)** (#1c1b1b) and **Slate Variant** (#484746): Light-mode body and secondary inks.
- **Ghost Outline** (#484848 dark / #cec6b9 light): Used exclusively at 10–20% opacity for subtle chrome and control edges.

### Named Rules

**The No-Line Rule.** Never divide major sections with 1px opaque borders; separate White, Pink, and Brown canvases purely through tonal background shifts (`bg-surface`, `bg-surface-container-low`, `bg-surface-container-lowest`).

**The Dynamic Atmosphere Rule.** Interactive highlights, focus rings, keycap text, and primary play controls must consume `--dynamic-primary`, `--dynamic-container`, and `--dynamic-glow` rather than hardcoded accent colors so every noise section feels cohesive. `--dynamic-glow` tints per section for Pink (`rgba(201, 24, 88, 0.25)` light / `rgba(255, 178, 187, 0.35)` dark) and Brown (`rgba(116, 91, 48, 0.25)` light / `rgba(227, 194, 142, 0.35)` dark).

## Typography

**Display / Body / Label Fonts:** **Manrope** (weights 300–800, loaded via `next/font/google`) for all UI copy, paired with **system monospace** (`tabular-nums`) solely for the active sleep timer readout.

### Hierarchy

- **Display (Desktop / Mobile)** (800 weight, 8rem / `clamp(3.25rem, 17vw, 5rem)`, line-height 1, tracking `-0.05em`): Soundscape hero titles (`WHITE`, `PINK`, `BROWN`).
- **Title** (700 weight, 1.875rem, line-height 1.2, tracking `-0.025em`): Modal headings (`About Ambia`, `Custom Timer`) and root error title (`app/global-error.tsx`).
- **Body** (300 weight, 1.125rem, line-height 1.625, max-width 28rem): Soundscape descriptions with generous reading measure.
- **Body Small** (400 weight, 0.875rem, line-height 1.6): Modal research explanations and helper text.
- **Label** (700 weight, 0.625rem, all-caps, tracking `0.3em`): Frequency metadata, brand wordmark (`AMBIA`), modal section headers, and shortcut keycaps.
- **Timer Readout** (700 weight, 0.875rem, monospace `tabular-nums`): Prevents layout jitter while counting down.

## Layout

Ambia is locked to a full-height flex column (`h-dvh overflow-hidden`) containing three vertical regions:

- **Sticky Header**: `px-4 py-4 sm:px-8 sm:py-5`, housing the `<h1>` brand button on the left and `Info` and `Theme` 44px icon buttons on the right; optional Mood Sync status/error pills wrap into a clean sub-row on `< sm`.
- **Snap Main Canvas**: Full-height vertical scroll-snap container (`snap-y snap-mandatory`) inside a `relative flex min-h-0 flex-1 flex-col` wrapper with hidden scrollbars; each `NoiseSection` centers its content with `px-12 sm:px-14 md:px-6` to stay clear of the right-edge dot rail on narrow phones.
- **Sticky Footer Control Bar**: `max-w-screen-2xl`, `px-4 py-6 sm:px-8 md:py-8`, with `safe-area-inset-bottom` padding. Uses a 3-column asymmetric desktop grid (sleep timer left, primary playback center, volume slider right) that reorders on mobile (playback first, volume second, timer third).
- **Navigation Dots**: Right-edge vertical 3-dot stack vertically centered inside the canvas wrapper across all viewports (`absolute top-1/2 right-1 -translate-y-1/2 flex-col gap-1 md:right-10 md:gap-2`).

## Elevation & Depth

Ambia relies on tonal layering, translucent glass blur, and soft dynamic glows rather than heavy drop shadows.

- **Chrome Layering**: Sticky header uses `bg-surface/80` with `backdrop-blur-md`; sticky footer uses `bg-surface/80` with `backdrop-blur-lg`; modals sit over `bg-black/60 backdrop-blur-md` with `bg-surface-container-high backdrop-blur-3xl`.
- **Ambient Glows**: Background `BackgroundAura` uses soft `radial-gradient(ellipse closest-side at 50% 50%, color 0%, transparent 100%)` layers animated purely via transform (`float-slow`, 15s) at 45% light / 65% dark opacity—no animated CSS `blur()` filters and zero edge clipping at any aspect ratio. Off-screen sections pause animation via `animation-play-state: paused`, and `@media (prefers-reduced-motion: reduce)` halts ambient motion, switches scroll snapping to `auto`, and makes programmatic `scrollIntoView` respect `auto`.
- **Play Button Lift**: `0 20px 25px -5px var(--dynamic-glow)` gives the circular play control a colored diffused halo.
- **Keycap Bevel**: Tooltip `<kbd>` elements use a tactile `border-b-2 border-outline-variant/20` with `0 2px 0 0 rgba(0,0,0,0.2)` and `ring-1 ring-outline-variant/20` to resemble physical keycaps.

### Named Rules

**The Glass & Glow Rule.** Floating chrome and modals combine translucent surface fills with backdrop blur (12px–48px) and ghost borders (`outline-variant` at 10% opacity max) so the ambient aura breathes underneath without visual clutter.

## Shapes

- **Full Pills & Circles** (`9999px`): Primary play button (64px), icon buttons (44px), nav dots (10px visual, 44px target), Mood Sync pill, link chips, and Offline retry CTA.
- **Controls & Inputs** (`12px` / `rounded-xl`): Sleep timer preset chips (44px × 44px), custom timer button, and `OFF` button.
- **Modal Surfaces** (`40px` top radius bottom sheet on mobile, `24px` / `rounded-3xl` centered card on `sm:+`).
- **Keycap Badges** (`6px` / `rounded-md`): Tactile keyboard shortcut indicators with `min-w-[1.6rem]`.

## Components

- **Primary Play Button (`PlaybackControls`)**: High-emphasis circular control (64px × 64px, `rounded-full`) filled with `--dynamic-primary` and `--dynamic-text` ink plus colored diffused shadow; scales gently (`hover:scale-105 active:scale-95`). Flanked by matching 44px-target (`p-3`) `SkipBack` and `SkipForward` buttons in `on-surface-variant`.
- **Icon Utility Buttons (`IconButton`, `ICON_BUTTON_CLASS`)**: Shared 44px circular button (`components/icon-button.tsx`) with `tone="muted" | "surface"`, `hover:bg-on-surface/5 hover:text-on-surface`, and `active:scale-90`. Reused across `Header` (`Info`, `Theme`), `VolumeSlider` (`-5%`, `+5%`), and `ResponsiveDialogClose` in `AboutModal` / `TimerModal`. Theme button uses an invisible `<Sun>` placeholder before mount to prevent SSR flicker.
- **Status Fallback Pages (`StatusPage`)**: Shared centered fallback layout (`components/status-page.tsx`) with circular 80px icon badge (`iconTone="primary" | "error"`), heading (`headingAs="h1" | "h2"`), `max-w-xs` description, and action slot. Reused by `app/error.tsx`, `app/not-found.tsx`, and `app/~offline/page.tsx`. (`app/global-error.tsx` stays inline-styled outside the root CSS bundle.)
- **Sleep Timer Pill & Chips (`SleepTimer`)**: Collapses to a single quiet 44px `Timer` pill (`rounded-full`, `aria-expanded`) when idle. Expanding reveals a `flex-wrap` row of 44px square `rounded-xl` buttons (`15m`, `30m`, `60m`, custom `+`) at `12px` (`text-xs`). Selecting a preset collapses back to the live `role="timer"` countdown pill plus `OFF`; tapping the countdown re-opens options, and `Escape` collapses and returns focus to the trigger pill. Custom active state renders the chosen minutes with `aria-pressed`.
- **Volume Slider (`VolumeSlider`)**: Minimal 6px (`h-1.5`) rounded track filled with `on-surface/15`, dynamic `--dynamic-primary` progress bar, and circular 14px thumb inside a 44px-tall (`h-11`) `touch-none` hit area with `focus-within:ring-2` and `aria-valuetext`, flanked by 44px 5%-step buttons with haptics (`VolumeX` at `0%`) and mouse-wheel throttling.
- **Keycap Tooltips (`ShortcutTooltip`)**: Desktop-only (`[@media(hover:hover)_and_(pointer:fine)]`) hover- and `focus-visible`-revealed (`group-has-[:focus-visible]:opacity-100`, `aria-hidden="true"`) floating badges using `surface-container-highest/90`, `backdrop-blur-sm`, tactile `border-b-2 border-outline-variant/20` bevel, and `--dynamic-primary` uppercase symbols (`↑`, `↓`, `←`, `→`, `SPACE`, `T`, `M`, `A`, `E`).
- **Mood Sync Pill & Opt-In Card (`Header`, `AboutModal`)**: Experimental opt-in lives inside `AboutModal` with explicit on-device privacy reassurance, a `min-h-11` toggle, and resets off on reload. While active, `Header` displays a rounded-full preview/loading/error pill (`surface-container-high/80`, `backdrop-blur-xl`, `border-outline-variant/15`) with a mirrored 32px circular `<video>` preview (`aria-hidden="true"`) shared with `useEmotion` to avoid duplicate decoding. Error dismiss buttons use 28×28px (`h-7 w-7`) targets.
- **Soundscape Canvas (`NoiseSection`)**: Full-viewport centered stack with `BackgroundAura` (paused when inactive), display title (`WHITE`/`PINK`/`BROWN`), relaxed description (`max-w-md`), and trailing muted `Frequency Level: {level}` line (`text-xs`, no kicker above heading). Active noise switches are announced via a visually hidden `aria-live="polite"` region.
- **Navigation Dots (`NavDots`)**: Vertical right-edge stack centered inside the canvas wrapper on all viewports (`absolute top-1/2 right-1 -translate-y-1/2 md:right-10`), with 44×44px (`h-11 w-11`) hit targets, `aria-current="true"` on the active section, and desktop-only `pointer-events-none` labels revealed on hover and `focus-visible`.
- **Modals (`ResponsiveDialog`, `AboutModal`, `TimerModal`)**: Shared `ResponsiveDialog` switches on `matchMedia("(min-width: 640px)")` via `useSyncExternalStore`. Desktop (`sm:+`) renders `@radix-ui/react-dialog` centered natively with Tailwind `-translate-x-1/2 -translate-y-1/2` and dedicated `dialog-fade-*` / `dialog-card-*` keyframes (`260ms` enter / `160ms` exit, animating only `opacity`, `translateY`, and `scale`). Mobile (`< 640px`) renders `vaul` `Drawer` bottom sheet with `Drawer.Handle` (`bg-on-surface/15`) and native swipe-to-dismiss. Both provide focus trapping, scroll locking, Escape/overlay dismissal, 44×44px close button, and `border-outline-variant/20` ghost borders. Under `prefers-reduced-motion: reduce`, animations collapse to `120–150ms` opacity fades. `AboutModal` uses `--noise-pink-text` and `--noise-brown-text` tokens, full-opacity footer attribution, Mood Sync opt-in card (`@vladmandic/face-api`), and a persistent `Single-key: On/Off` shortcut toggle (`min-h-11`, WCAG 2.1.4); `TimerModal` validates whole integers `1–720` inline and scopes safe-area bottom button padding to mobile (`sm:py-5`).

## Do's and Don'ts

### Do:

- **Do** preserve generous negative space around soundscape hero typography and keep chrome sparse.
- **Do** drive interactive accents, focus rings, and halos through `--dynamic-primary`, `--dynamic-container`, and `--dynamic-glow`.
- **Do** keep transitions unhurried (`duration-500` to `duration-700`) for theme shifts, modal reveals, and tooltip fades.
- **Do** maintain 44px minimum touch targets on sleep timer controls and explicit `type="button"` / `aria-label` on buttons.
- **Do** use `tabular-nums` monospace exclusively for live timer countdowns to prevent horizontal shifting.

### Don't:

- **Do** use `on-surface`/`outline-variant` alpha utilities instead of `white/*` so controls remain legible in both light and dark modes.
- **Do** respect `prefers-reduced-motion: reduce` by pausing ambient aura animations and switching scroll snapping to `auto`.
- **Don't** add 100% opaque 1px section dividers or card borders; keep ghost borders at 10–20% opacity.
- **Don't** use pure `#ffffff` body text in dark mode; use `on-surface` (`#e7e5e5`) and `on-surface-variant` (`#acabaa`).
- **Don't** introduce bouncy/pop spring animations that fight the calm acoustic atmosphere.
- **Don't** remove the keyboard shortcut tooltip bevel (`border-b-2`)—it is an intentional tactile keycap cue.
