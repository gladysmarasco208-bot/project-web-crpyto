# CryptoHub — Crypto Knowledge & Airdrop Portal

## Quy Tắc Bắt Buộc

> Các quy tắc này áp dụng cho **mọi** thay đổi trong dự án, không có ngoại lệ.

### 1. Screenshot & So sánh Design
- Sau mỗi thay đổi lớn (new section, layout update, component refactor), **phải** chụp screenshot trang đang chạy trên localhost
- So sánh trực tiếp với ảnh design gốc (`status.app__ref=godly.png`) và ghi nhận điểm khác biệt
- Nếu có sai lệch rõ ràng về spacing, màu sắc, hoặc typography → sửa trước khi tiếp tục
- Screenshot lưu tại `screenshots/` với tên theo format `YYYY-MM-DD_<tên-section>.png`

### 2. Mobile-First Bắt Buộc
- **Mọi** component phải được viết mobile-first: bắt đầu từ breakpoint `sm` (375px) rồi mở rộng lên `md`, `lg`, `xl`
- Không được merge/commit code nếu layout bị vỡ ở viewport 375px, 390px (iPhone), 430px (iPhone Pro Max)
- Test responsive trên 3 breakpoint tối thiểu: `375px` / `768px` / `1440px`
- Touch targets tối thiểu `44×44px` cho mọi button và link
- Navigation mobile phải có hamburger menu hoạt động đúng

### 3. Scroll Animation Bắt Buộc
- **Mọi section** trên tất cả các trang phải có animation khi scroll vào viewport
- Sử dụng Framer Motion `whileInView` + `viewport={{ once: true, margin: "-80px" }}`
- Animation mặc định nếu không có chỉ định riêng:
  ```typescript
  // Dùng cho tất cả section wrappers
  const sectionVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } }
  }
  ```
- Cards trong grid/list phải stagger (delay 0.08s mỗi item)
- Không dùng CSS-only animation cho scroll effects — dùng Framer Motion để đồng nhất

---

## Project Overview

A Vietnamese crypto knowledge-sharing website covering market trends, DeFi/Web3 education, and airdrop hunting guides. Target audience: Vietnamese crypto enthusiasts from beginner to intermediate level.

**Core content pillars:**
- Market trend updates & analysis
- Step-by-step airdrop guides
- DeFi / Web3 education
- Token / project research (DYOR)
- Community & portfolio tools

---

## Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS + custom CSS variables for design tokens
- **UI Components:** shadcn/ui (customized to match Web3 theme)
- **Animations:** Framer Motion
- **Icons:** Lucide React + custom SVG crypto icons
- **Fonts:** Inter (body) + Space Grotesk (headings)
- **CMS:** Contentlayer or MDX for blog/guide content
- **Deployment:** Vercel

---

## Design System

### Color Palette (Web3 Dark Theme)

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

### Typography Scale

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

### Design Principles

1. **Dark-first:** All components designed on `--bg-base` background
2. **Gradient-as-hero:** Use gradients for primary CTAs, section headings, and highlight text — not decorative filler
3. **Glass morphism cards:** `backdrop-filter: blur(12px)` + subtle border + translucent bg
4. **Bold section breaks:** Alternate dark sections with gradient banner sections (like Status.app reference)
5. **Motion-forward:** Entrance animations on scroll, hover micro-interactions, smooth transitions (200–400ms easing)
6. **Data is content:** Price tickers, market stats, and on-chain data should be visually prominent

---

## Site Architecture

```
/                          → Homepage (hero + featured content + market ticker)
/tin-tuc                   → News & market updates
/tin-tuc/[slug]            → Article detail
/airdrop                   → Airdrop hub (list + filters by status/chain)
/airdrop/[slug]            → Airdrop step-by-step guide
/hoc-crypto                → Education center (beginner → advanced)
/hoc-crypto/[category]     → Category: defi | nft | trading | blockchain-co-ban
/hoc-crypto/[slug]         → Lesson/guide detail
/du-an                     → Project research / DYOR database
/du-an/[slug]              → Project deep-dive
/cong-cu                   → Tools (portfolio tracker links, gas checker, etc.)
/ve-chung-toi              → About
```

---

## Page Components

### Global Components
- `Navbar` — sticky, blur backdrop, logo + nav links + CTA button "Tham gia cộng đồng"
- `Footer` — dark, links, social icons (Telegram, Twitter/X, Discord), newsletter signup
- `MarketTicker` — horizontal scroll bar with BTC, ETH, SOL prices + 24h change (green/red)
- `ThemeProvider` — dark mode only

### Homepage Sections (in order)

1. **Hero** — Large gradient headline, subheading, 2 CTAs, floating mockup/illustration
2. **MarketSnapshot** — 3–4 cards: BTC price, ETH price, Fear & Greed index, trending coin
3. **FeaturedArticles** — "Nổi bật tuần này" — 1 large card + 3 small cards
4. **AirdropHot** — "Airdrop đang hot" — horizontal scroll cards with status badges
5. **LearnSection** — "Bắt đầu học crypto" — 3 tracks: Cơ bản / DeFi / Airdrop Hunting
6. **ProjectSpotlight** — 1 featured project research (alternating image/text layout)
7. **CommunityBanner** — Full-width gradient section, bold CTA to join Telegram
8. **LatestPosts** — Grid of 6 recent articles
9. **Newsletter** — Email capture with glassmorphism card

### Article/Guide Page
- Full-width hero image
- Reading time, author, date, category tags
- Table of contents (sticky sidebar on desktop)
- MDX content with custom components: `<Callout>`, `<StepCard>`, `<TokenBadge>`, `<RiskWarning>`
- Related articles at bottom
- Share buttons (Twitter, Telegram, copy link)

### Airdrop Card Component
```
AirdropCard {
  logo: image
  name: string
  chain: 'Ethereum' | 'Solana' | 'Base' | 'Arbitrum' | ...
  status: 'live' | 'upcoming' | 'ended'
  difficulty: 'Dễ' | 'Trung bình' | 'Khó'
  estimatedValue: string  (e.g. "$50–$500")
  deadline?: date
  tags: string[]
  slug: string
}
```

Status badge colors:
- `live` → `--accent-green` (pulsing dot animation)
- `upcoming` → `--accent-purple`
- `ended` → `--text-muted` (greyed out)

---

## Content Guidelines

### Vietnamese UI Copy Conventions
- Navigation: Vietnamese (Tin tức, Airdrop, Học Crypto, Dự án, Công cụ)
- Article content: Vietnamese, casual but informative tone
- Technical terms: Keep English (airdrop, staking, yield farming, wallet, smart contract)
- Numbers: Use VND context where relevant, USD for crypto prices

### Risk Disclaimer
Every airdrop guide and project research page must include:
```
⚠️ Tuyên bố miễn trách: Nội dung này chỉ mang tính chất thông tin, không phải lời khuyên đầu tư. Crypto có rủi ro cao, chỉ đầu tư số tiền bạn có thể mất.
```

---

## Animation Guidelines (Framer Motion)

```typescript
// Standard entrance animation
const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }
}

// Stagger children
const staggerContainer = {
  animate: { transition: { staggerChildren: 0.08 } }
}

// Card hover
const cardHover = {
  whileHover: { y: -4, scale: 1.01 },
  transition: { duration: 0.2 }
}
```

Use `IntersectionObserver` / `whileInView` for scroll-triggered animations. Keep animation `duration` under 500ms. Never animate layout properties (`width`, `height`) — use `opacity`, `transform` only.

---

## Performance Requirements

- Lighthouse score ≥ 90 on all metrics
- Images: Next.js `<Image>` with `webp`/`avif` format, lazy loading
- Fonts: `next/font` with `display: swap`
- Market data: SWR or React Query with 60s revalidation, skeleton loaders while fetching
- No client-side fetching on initial render for SEO-critical content (use SSG/ISR)

---

## SEO

- Vietnamese meta titles and descriptions on all pages
- Open Graph images for articles (auto-generated with `@vercel/og`)
- Sitemap.xml + robots.txt
- Schema.org markup for articles (Article, BreadcrumbList)
- Canonical URLs

---

## Development Conventions

- File structure: `src/app/` (App Router), `src/components/`, `src/lib/`, `src/content/`
- Component naming: PascalCase, one component per file
- Tailwind: utility-first, extract repeated patterns to `@layer components`
- No inline styles except for dynamic CSS custom properties
- Prefer `clsx` / `cn` for conditional class names
- All colors via CSS variables — never hardcode hex values in components
- TypeScript strict mode enabled

---

## Reference Design Inspiration

Based on [Status.app](https://status.app) captured via Godly.website:
- Dark near-black backgrounds with bold white typography
- Vibrant gradient accent sections breaking up dark content
- Card-based content with subtle borders and glass effects
- Large, confident display text with gradient highlights
- Mixed illustration + UI screenshot compositions
- Alternating full-width colored sections for rhythm and visual interest
