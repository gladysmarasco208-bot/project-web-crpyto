# Design System

## Color Palette (Web3 Dark Theme)

```css
/* Background */
--bg-base: #0A0A0F;         /* Near-black base */
--bg-surface: #12121A;      /* Card/surface */
--bg-elevated: #1A1A28;     /* Elevated elements */
--bg-overlay: #22223A;      /* Overlays, modals */

/* Brand Gradients */
--gradient-primary: linear-gradient(135deg, #6C63FF 0%, #3ECFCF 100%);
--gradient-accent: linear-gradient(135deg, #00FFA3 0%, #03E1FF 50%, #DC1FFF 100%);
--gradient-warm: linear-gradient(135deg, #F7931A 0%, #FBCA0A 100%);
--gradient-green: linear-gradient(135deg, #00FFA3 0%, #00C97F 100%);

/* Accent Colors */
--accent-purple: #6C63FF;   /* Primary brand */
--accent-cyan: #3ECFCF;     /* Secondary */
--accent-green: #00FFA3;    /* Positive / profit */
--accent-orange: #F7931A;   /* Bitcoin / warning */
--accent-pink: #DC1FFF;     /* Highlight / hot */

/* Text */
--text-primary: #FFFFFF;
--text-secondary: #A0A0B8;
--text-muted: #5A5A7A;
--text-link: #6C63FF;

/* Borders */
--border-subtle: rgba(255, 255, 255, 0.06);
--border-default: rgba(255, 255, 255, 0.12);
--border-accent: rgba(108, 99, 255, 0.4);
```

All colors must be used via CSS variables — **never hardcode hex values in components**.

## Typography Scale

```
Display:   Space Grotesk, 56–80px, weight 700–800, tight letter-spacing
H1:        Space Grotesk, 40–56px, weight 700
H2:        Space Grotesk, 32–40px, weight 600–700
H3:        Space Grotesk, 24–32px, weight 600
Body LG:   Inter, 18px, weight 400–500
Body:      Inter, 16px, weight 400
Body SM:   Inter, 14px, weight 400
Caption:   Inter, 12px, weight 500, uppercase tracking-wide
```

Fonts loaded via `next/font` with `display: swap`.

## Design Principles

1. **Dark-first:** All components designed on `--bg-base` background
2. **Gradient-as-hero:** Use gradients for primary CTAs, section headings, and highlight text — not decorative filler
3. **Glass morphism cards:** `backdrop-filter: blur(12px)` + subtle border + translucent bg
4. **Bold section breaks:** Alternate dark sections with gradient banner sections (like Status.app reference)
5. **Motion-forward:** Entrance animations on scroll, hover micro-interactions, smooth transitions (200–400ms easing)
6. **Data is content:** Price tickers, market stats, and on-chain data should be visually prominent

## Reference Design Inspiration

Based on [Status.app](https://status.app) captured via Godly.website:
- Dark near-black backgrounds with bold white typography
- Vibrant gradient accent sections breaking up dark content
- Card-based content with subtle borders and glass effects
- Large, confident display text with gradient highlights
- Mixed illustration + UI screenshot compositions
- Alternating full-width colored sections for rhythm and visual interest
