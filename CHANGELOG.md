# Changelog

All notable changes to **Shygon UI** are documented in this file.

## [1.0.0] - 2026-12-15

### Added
- **`@shygon/tokens`**:
  - Warm Tea Forest (`#2F6E51`) × Sage Linen (`#F3F4EE`) Light theme & Dusk Pine Forest (`#121714`) Warm Dark theme.
  - Unified Flat 2.0 ceramic surface gradients (`--sg-surface-grad`, `--sg-elevated-grad`, `--sg-soft-grad`, `--sg-amber-grad`, `--sg-clay-grad`, `--sg-forest-grad`), 1px rim lights, concentric radius scale, and 3 calibrated cubic-bezier motion curves.
- **`@shygon/admin-ui` (62 components + `SAdminShell`)**:
  - Complete enterprise Web component suite across General, Form, Data Display, Charts (8 zero-dependency SVG charts), Navigation, Multi-Tab Bar (`SPageTabs`), Guided Tour (`STour`), Command Palette (`⌘K`), Live Theme Customizer (`SThemeCustomizer`), and Feedback.
  - Resizable & reorderable 2-level collapsible sidebar with gliding highlight indicator, halo ripple arrival, and rocket back-to-top (`SBackTop`).
  - Dual-format ESM/CJS library build, extracted `style.css`, TypeScript `.d.ts` declarations, `withInstall` per-component plugin support, and Volar `GlobalComponents` type augmentation.
- **`@shygon/mobile-ui` (56 components)**:
  - Unified Flat 2.0 tactile mobile components with 44px+ touch ergonomics, 8 mobile touch charts, gliding/draggable bottom tab bar (`SmTabBar`) with scroll-to-hide/idle-restore, halo ripple wave & 360° icon spin, rocket back-to-top (`SmBackTop`), canvas signature pad (`SmSignature`), 6-digit passcode + security keyboard (`SmPasscodeInput`), 3-anchor floating panel (`SmFloatingPanel`), swipe cell (`SmSwipeCell`), pull refresh (`SmPullRefresh`), and desktop phone preview stage.
  - Dual-format ESM/CJS library build, extracted `style.css`, `.d.ts` declarations, `withInstall`, and Volar `GlobalComponents` augmentation.
