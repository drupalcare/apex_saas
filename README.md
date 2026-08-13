# APEX SaaS

SaaS / dev tools sub-theme for [APEX](https://www.drupal.org/project/apex). Bento grid + dashboard-preview homepage with three landing layouts (app/SaaS feature landing, pricing, documentation). Targets SaaS companies, developer tools, B2B software, and modern tech startups / scaleups.

## Overview

apex_saas is the catalog's dev-resonant sub-theme. Per the [APEX Sub-Theme Catalog](../../docs/planning/APEX-SUBTHEME-CATALOG.md):

- **Audience**: SaaS companies, developer tools, B2B software, modern tech startups + scaleups
- **Visual identity**: Geist sans (display + body) + JetBrains Mono (code blocks + technical chrome), Indigo 500 saturated primary + Cyan 500 gradient accent, **dark mode by default**
- **Homepage archetype**: Bento grid + dashboard preview
- **Landing layouts**: app/SaaS feature landing, pricing page, documentation page
- **Content emphasis**: service (features, pricing), faq (support questions), resource (docs, guides), announcement (product updates / changelog)

## Audience

Sites where buyer evaluation is doc-first, pricing-transparent, integration-rich. Reference set: Linear, Vercel, Resend, Cal.com, Stripe, Supabase, PostHog. Per OpenView PLG reports, product-led growth is the dominant SaaS go-to-market in 2024+; per observation across the reference set, bento-grid homepages and dark-mode defaults define the 2024-2026 visual norm. apex_saas bakes those conventions in.

## Visual identity

| Aspect | Choice |
|---|---|
| Display + body font | Geist (Inter / system fallback) — Vercel made it specifically for the SaaS/dev-tool aesthetic; instantly buyer-recognized |
| Mono font | JetBrains Mono (Geist Mono / IBM Plex Mono / SF Mono / Menlo / Consolas / DejaVu Sans Mono fallback) — for code blocks, version numbers, status timestamps, ticker / SLA values |
| Type scale | H1 clamp(2rem, 3vw + 1rem, 3.5rem); body 16px / 1.55 line-height marketing, 1.4 in resource libraries, 1.55 in code blocks |
| Palette | Indigo 500 `#6366f1` saturated primary + Slate 400 `#94a3b8` dark-mode-friendly secondary + Cyan 500 `#06b6d4` gradient accent (overridable via `apex_schemes` for buyer brand) |
| Default mode | **Dark** (`schemes__mode: 'dark'`) — engine generates light variant for users who toggle |
| Density | Dense in feature/pricing/docs grids, generous in marketing hero |
| Reading measure | 70ch (docs/blog reading optimal width) |
| Layout direction | LTR + RTL via logical properties |
| Accessibility | WCAG 2.2 AA baseline. 3px cyan focus ring. Devs notice keyboard a11y immediately; generous focus indication is essential. |

## Layouts

### Homepage — Bento grid + dashboard preview

Region map per the catalog:

```
[apex_top_bar — pricing / docs / login / Try-Free]
[apex_header — logo + utility nav]
[apex_main_navigation — product / solutions / pricing / docs / blog]
[apex_hero — dashboard screenshot + headline (with optional gradient-text helper) + Try-Free CTA]
[apex_content_pre — apex-saas-bento-grid (asymmetric mixed-size feature cards)]
[apex_content — apex-saas-integration-logos + customer logos + recent blog]
[apex_content_post — pricing teaser (apex-saas-pricing-table) + final Try-Free CTA]
[apex_footer — product + resources + company + legal + apex-saas-status-strip]
```

### Landing layouts

| Archetype | Drupal template | Content type |
|---|---|---|
| App / SaaS feature landing | `node--apex-service--full.html.twig` | apex_service |
| Pricing page | `node--apex-page--pricing.html.twig` (template suggestion) | apex_page |
| Documentation page | `node--apex-resource--docs.html.twig` (template suggestion) | apex_resource |

## SDC components

Per the catalog spec — 5 components ship with apex_saas:

- `apex-saas-bento-grid` — asymmetric feature card grid; cards declare 1x1 / 2x1 / 1x2 / 2x2 spans for the bento layout. Container queries collapse cleanly to 2-col + 1-col at narrower viewports.
- `apex-saas-pricing-table` — tier comparison with "most popular" highlight, monthly/annual toggle (template-side state), feature lists with green checkmarks
- `apex-saas-code-block` — syntax-highlighted code preview with filename + language chip + copy-button chrome (highlighting itself is template-side via Shiki/Prism/highlight.js); CSS-counter-based line numbers
- `apex-saas-integration-logos` — partner logo strip with grayscale-by-default + full-color on hover; harmonizes mixed-color partner brands
- `apex-saas-status-strip` — footer / chrome status indicator (operational / degraded / outage / maintenance) with uptime % + link to full status page

Components live in `components/<name>/` per the [sub-theme contract](../../docs/architecture/sub-theme-contract.md#sdc-components-contract).

## Demo content

apex_saas's demo content pack (`content/`) imports ~50 nodes via `drush apex:import-demo apex_saas`:

| Content type | Count |
|---|---|
| apex_service (features) | 12 |
| apex_service (pricing tiers) | 8 |
| apex_faq | 15 |
| apex_resource (docs) | 10 |
| apex_announcement (product updates) | 5 |

## Installation

```bash
composer require drupal/apex_saas
drush theme:enable apex_saas
drush config:set system.theme default apex_saas
drush cr
```

The sub-theme **automatically enables every APEX module** the parent theme depends on.

To install the demo content pack:

```bash
drush apex:import-demo apex_saas   # Drush command shipped by W5 Phase A scaffolding
```

## Customization

Per the [APEX cascade-layer contract](../../docs/architecture/css-cascade-layers.md):

- **Plain CSS** in this sub-theme beats every `@layer apex.*` rule. Brand assertions (Geist + JetBrains Mono pair, indigo/cyan palette, dark-mode-default) go here.
- **Layered CSS** (`@layer apex.base`, `@layer apex.components`, etc.) opts into a default that admin Live Editor / modules can override.

SaaS brands typically swap indigo primary, cyan accent, and possibly the canvas-darkness via apex_schemes. The engine derives both light and dark CSS variants from the same primary/secondary/accent anchors; users toggle modes via the apex_color editor.

## Dark-mode-default

apex_saas is the **first sub-theme in the catalog with `schemes__mode: 'dark'` as default**. Engine derivation produces full light CSS variants for the same scheme, so users on lighter brand-systems can toggle without re-theming. Hero / homepage assets are recommended at 1.5x density for retina displays since dark canvases reveal pixelation.

## Dependencies

- Drupal core `^11.1`
- `apex_theme` (parent theme — auto-pulls every APEX module the parent depends on)

## Screenshots

_Pending Phase 5 docs polish per [W2 v1-readiness](../../docs/planning/workstreams/2-apex-v1-readiness.md)._

## Changelog

See [CHANGELOG.md](./CHANGELOG.md).

## Troubleshooting

_Pending Phase 5 docs polish. For now, see [APEX-KNOWLEDGE-BASE.md](../../docs/APEX-KNOWLEDGE-BASE.md) and the [APEX briefing](../../docs/APEX-BRIEFING.md)._

## License

GPL-2.0-or-later. Part of the [APEX](https://www.drupal.org/project/apex) design system. Sub-themes are FREE per the [APEX commercial structure](../../docs/planning/workstreams/INDEX.md#commercial-structure-locked-expanded-2026-04-26).
