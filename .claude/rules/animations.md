# Animation Guidelines (Framer Motion)

All scroll-triggered animations must use Framer Motion — no CSS-only scroll effects.

## Standard Patterns

```typescript
// Standard entrance animation
const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }
}

// Stagger children (delay 0.08s per item)
const staggerContainer = {
  animate: { transition: { staggerChildren: 0.08 } }
}

// Card hover
const cardHover = {
  whileHover: { y: -4, scale: 1.01 },
  transition: { duration: 0.2 }
}

// Section wrapper (whileInView default)
const sectionVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } }
}
```

## Rules

- Use `whileInView` + `viewport={{ once: true, margin: "-80px" }}` for all scroll-triggered animations
- Keep animation `duration` under 500ms
- Never animate layout properties (`width`, `height`) — use `opacity` and `transform` only
- Cards in grids/lists must stagger with 0.08s delay per item
