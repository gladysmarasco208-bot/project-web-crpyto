# Tech Stack & Development Conventions

## Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS + custom CSS variables for design tokens
- **UI Components:** shadcn/ui (customized to match Web3 theme)
- **Animations:** Framer Motion
- **Icons:** Lucide React + custom SVG crypto icons
- **Fonts:** Inter (body) + Space Grotesk (headings)
- **CMS:** Contentlayer or MDX for blog/guide content
- **Deployment:** Vercel

## Development Conventions

- File structure: `src/app/` (App Router), `src/components/`, `src/lib/`, `src/content/`
- Component naming: PascalCase, one component per file
- Tailwind: utility-first, extract repeated patterns to `@layer components`
- No inline styles except for dynamic CSS custom properties
- Prefer `clsx` / `cn` for conditional class names
- All colors via CSS variables — never hardcode hex values in components
- TypeScript strict mode enabled
