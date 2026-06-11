// ─── Design Tokens ─────────────────────────────────────────────────────────
// Single source of truth for the luxury UI system

export const colors = {
  brand: {
    primary:   "#26282B",
    secondary: "#303031",
    accent:    "#303236",
  },
  text: {
    primary: "#FFFFFF",
    muted:   "rgba(255,255,255,0.7)",
    faint:   "rgba(255,255,255,0.4)",
  },
  border: {
    subtle: "rgba(255,255,255,0.15)",
    muted:  "rgba(255,255,255,0.08)",
  },
} as const;

export const typography = {
  fontFamily: '"Helvetica Now Display", "Helvetica Neue", Arial, sans-serif',
  scale: {
    hero:   { size: "clamp(2rem, 5vw, 3.5rem)", weight: 900, lh: 1.1 },
    h1:     { size: "2.25rem",   weight: 900, lh: 1.2 },
    h2:     { size: "2rem",      weight: 300, lh: 1.2 },
    h3:     { size: "1.75rem",   weight: 600, lh: 1.2 },
    h4:     { size: "1rem",      weight: 600, lh: 1.2 },
    h5:     { size: "1.1875rem", weight: 500, lh: 1.2 },
    body:   { size: "0.8125rem", weight: 600, lh: 1.5 },
    nav:    { size: "0.875rem",  weight: 500, lh: 1, tracking: "0.05em" },
  },
} as const;

export const spacing = {
  sectionXl:  "120px",
  sectionLg:  "80px",
  sectionMd:  "50px",
  sectionSm:  "30px",
  containerMax: "1200px",
  gutter: "30px",
} as const;

export const animation = {
  easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
  fast:   "0.3s",
  medium: "0.6s",
  slow:   "1s",
} as const;

// ─── Navigation Data ────────────────────────────────────────────────────────
export const navItems = [
  {
    label: "About",
    children: [
      { label: "Leadership",    href: "/about/leadership" },
      { label: "Company",       href: "/about/company" },
      { label: "Service Network",href: "/about/network" },
    ],
  },
  {
    label: "Operations",
    children: [
      { label: "Products",      href: "/operations/products" },
      { label: "Fuel Cards",    href: "/operations/fuel-cards" },
      { label: "Procurement",   href: "/operations/procurement" },
      { label: "STQ",           href: "/operations/stq" },
    ],
  },
  {
    label: "Sustainability",
    children: [
      { label: "HSSE Policy",   href: "/sustainability/hsse" },
      { label: "Quality Policy",href: "/sustainability/quality" },
    ],
  },
  {
    label: "Careers",
    children: [
      { label: "HR Policy",     href: "/careers/policy" },
      { label: "Vacancies",     href: "/careers/vacancies" },
      { label: "Apply Online",  href: "/careers/apply" },
    ],
  },
  {
    label: "Media",
    children: [
      { label: "Photo Gallery", href: "/media/photos" },
      { label: "Video Gallery", href: "/media/videos" },
      { label: "News",          href: "/media/news" },
    ],
  },
  { label: "Contact", href: "/contact" },
] as const;

// ─── Stats Data ──────────────────────────────────────────────────────────────
export const statsData = [
  { value: 56,   label: "Fuel Stations",       icon: "⛽" },
  { value: 13,   label: "Terminal Bases",       icon: "🏭" },
  { value: 15,   label: "Modular Stations",     icon: "📦" },
  { value: 10,   label: "CNG Stations",         icon: "🌿" },
  { value: 2500, label: "Corporate Clients",    icon: "💳" },
] as const;

// ─── Services Data ───────────────────────────────────────────────────────────
export const servicesData = [
  {
    icon: "📍",
    title: "Service Network",
    description: "Nearest and most convenient fuel stations across the country.",
    href: "/about/network",
  },
  {
    icon: "⛽",
    title: "Products",
    description: "Full range of petroleum products offered to our customers.",
    href: "/operations/products",
  },
  {
    icon: "📊",
    title: "CNG Calculator",
    description: "Try our fuel savings calculator for your vehicle.",
    href: "/operations/stq",
  },
] as const;

// ─── News Data ───────────────────────────────────────────────────────────────
export const newsData = [
  {
    id: 1,
    title: "Fire-tactical training exercise held at SOCAR PETROLEUM – Video",
    date: "05.05.2026",
    image: "/placeholder-news-1.jpg",
    href: "/media/news/1",
  },
  {
    id: 2,
    title: "SOCAR PETROLEUM launches ship-to-ship fuel supply operations in the Caspian Sea",
    date: "21.04.2026",
    image: "/placeholder-news-2.jpg",
    href: "/media/news/2",
  },
  {
    id: 3,
    title: "First SOCAR-branded fuel station opened in Ganja",
    date: "23.07.2025",
    image: "/placeholder-news-3.jpg",
    href: "/media/news/3",
  },
] as const;

// ─── Slides Data ─────────────────────────────────────────────────────────────
export const slidesData = [
  {
    id: 1,
    title: "Powering the Nation",
    subtitle: "Premium fuel solutions across Azerbaijan",
    image: "/slide-1.jpg",
  },
  {
    id: 2,
    title: "Caspian Operations",
    subtitle: "Ship-to-ship fuel supply at international scale",
    image: "/slide-2.jpg",
  },
  {
    id: 3,
    title: "Green Energy Future",
    subtitle: "CNG solutions for sustainable mobility",
    image: "/slide-3.jpg",
  },
  {
    id: 4,
    title: "Corporate Excellence",
    subtitle: "Trusted by 2,500+ corporate clients",
    image: "/slide-4.jpg",
  },
] as const;
