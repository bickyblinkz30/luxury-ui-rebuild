# Luxury UI Design System
### Reverse-engineered from SOCAR Petroleum (socar-petroleum.az)

---

## Design Philosophy

**Style:** Dark Monochromatic Industrial Luxury  
**Mood:** Premium, authoritative, minimal, corporate-grade energy  
**Architecture:** Bootstrap-grid based → rebuilt in Tailwind

---

## Color System

| Token | Value | Use |
|-------|-------|-----|
| `bg-primary` | `#26282B` | Page background, header, footer |
| `bg-secondary` | `#303031` | CTA sections, cards |
| `bg-accent` | `#303236` | Subtle differentiators |
| `overlay` | `rgba(0,0,0,0.7)` | Navbar background |
| `text-primary` | `#FFFFFF` | All headings, body text |
| `text-muted` | `rgba(255,255,255,0.7)` | Subtext, captions |
| `border-subtle` | `rgba(255,255,255,0.15)` | Borders, dividers |

---

## Typography System

**Font:** Helvetica Now Display (premium) → fallback: Helvetica Neue, Arial

| Element | Size | Weight | Notes |
|---------|------|--------|-------|
| H1 | 36px | 900 | Hero titles, section heroes |
| H2 | 32px | 300 | Section subtitles (light contrast) |
| H3 | 28px | 600 | Card headings |
| H4 | 16px | 600 | UI labels, stats |
| H5 | 19px | 500 | Secondary headings |
| H6 | 14px | 600 | Small labels, captions |
| Body | 13px | 600 | Dense content text |
| Nav | 14px | 500 | Uppercase, 0.05em tracking |

---

## Spacing System

| Token | Value | Use |
|-------|-------|-----|
| `section-hero` | 100vh | Hero slider |
| `section-xl` | 120px | News section top padding |
| `section-lg` | 80px | Services section |
| `section-md` | 50px | Stats bar |
| `section-sm` | 30px | Footer bottom |
| `container-max` | 1200px | Max content width |
| `gutter` | 30px | Grid column gap |

---

## Component Inventory

1. **Navbar** — Transparent overlay, 2-row (utility + main), dropdown menus
2. **HeroSlider** — Full-viewport Swiper carousel, fraction pagination
3. **AboutSection** — Split-col with pattern bg + parallax image
4. **StatsBar** — 5-col animated counter grid (Framer Motion counter)
5. **ServicesGrid** — 3-col icon cards
6. **CtaSection** — Dark bg, large type, portal CTA
7. **NewsGrid** — 3-col press cards with date badge
8. **Footer** — Dark, logo, contact, social icons

---

## Animation Patterns

- **Entrance:** `fadeInUp` with staggered delay (0s, 0.1s, 0.2s...)
- **Counter:** Animate to number on scroll entry
- **Slider:** Auto-play carousel, 4s interval
- **Hover:** Subtle scale + opacity transitions (0.3s ease)
- **Parallax:** Background image offset on scroll
