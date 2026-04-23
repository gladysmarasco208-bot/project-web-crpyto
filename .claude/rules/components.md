# Page Components

## Global Components

- `Navbar` — sticky, blur backdrop, logo + nav links + CTA button "Tham gia cộng đồng"
- `Footer` — dark, links, social icons (Telegram, Twitter/X, Discord), newsletter signup
- `MarketTicker` — horizontal scroll bar with BTC, ETH, SOL prices + 24h change (green/red)
- `ThemeProvider` — dark mode only

## Homepage Sections (in order)

1. **Hero** — Large gradient headline, subheading, 2 CTAs, floating mockup/illustration
2. **MarketSnapshot** — 3–4 cards: BTC price, ETH price, Fear & Greed index, trending coin
3. **FeaturedArticles** — "Nổi bật tuần này" — 1 large card + 3 small cards
4. **AirdropHot** — "Airdrop đang hot" — horizontal scroll cards with status badges
5. **LearnSection** — "Bắt đầu học crypto" — 3 tracks: Cơ bản / DeFi / Airdrop Hunting
6. **ProjectSpotlight** — 1 featured project research (alternating image/text layout)
7. **CommunityBanner** — Full-width gradient section, bold CTA to join Telegram
8. **LatestPosts** — Grid of 6 recent articles
9. **Newsletter** — Email capture with glassmorphism card

## Article/Guide Page

- Full-width hero image
- Reading time, author, date, category tags
- Table of contents (sticky sidebar on desktop)
- MDX content with custom components: `<Callout>`, `<StepCard>`, `<TokenBadge>`, `<RiskWarning>`
- Related articles at bottom
- Share buttons (Twitter, Telegram, copy link)

## Airdrop Card Component

```typescript
AirdropCard {
  logo: image
  name: string
  chain: 'Ethereum' | 'Solana' | 'Base' | 'Arbitrum' | ...
  status: 'live' | 'upcoming' | 'ended'
  difficulty: 'Dễ' | 'Trung bình' | 'Khó'
  estimatedValue: string  // e.g. "$50–$500"
  deadline?: date
  tags: string[]
  slug: string
}
```

Status badge colors:
- `live` → `--accent-green` (pulsing dot animation)
- `upcoming` → `--accent-purple`
- `ended` → `--text-muted` (greyed out)
