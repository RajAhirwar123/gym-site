# 🏋️ Titan Fitness Club — Website

A modern, responsive gym/fitness club website built with **React**, **TypeScript**, **Tailwind CSS**, and **Vite**.

---

## 📁 Project Structure

```
├── index.html                  # Entry HTML file (SEO meta tags, font imports)
├── src/
│   ├── main.tsx                # React app entry point → renders <App />
│   ├── App.tsx                 # Root component → routing + providers setup
│   ├── index.css               # Global styles, CSS variables, Tailwind config
│   ├── App.css                 # Additional app-level styles
│   │
│   ├── components/
│   │   ├── Layout.tsx          # Header (navbar) + Footer — wraps all pages
│   │   ├── AnimatedSection.tsx # Scroll-triggered fade-in animation wrapper
│   │   ├── ScrollToTop.tsx     # Auto-scrolls to top on route change
│   │   ├── NavLink.tsx         # Reusable navigation link component
│   │   └── ui/                 # shadcn/ui components (button, card, dialog, etc.)
│   │
│   ├── pages/
│   │   ├── Index.tsx           # Homepage — hero, stats, services, trainers, testimonials, CTA
│   │   ├── About.tsx           # About us page — gym story, mission, values
│   │   ├── Services.tsx        # All services listing (weight training, yoga, etc.)
│   │   ├── Trainers.tsx        # Trainers team page
│   │   ├── Membership.tsx      # Pricing plans — redirects to Contact with plan info
│   │   ├── Gallery.tsx         # Photo gallery of the gym
│   │   ├── Testimonials.tsx    # Member reviews & testimonials
│   │   ├── Blog.tsx            # Blog listing page
│   │   ├── BlogPost.tsx        # Individual blog post (dynamic route /blog/:slug)
│   │   ├── Contact.tsx         # Contact form — receives plan data via URL params
│   │   ├── PrivacyPolicy.tsx   # Privacy policy page
│   │   ├── TermsOfService.tsx  # Terms of service page
│   │   └── NotFound.tsx        # 404 page
│   │
│   ├── assets/                 # Optimized images (hero, services, gym photos)
│   ├── hooks/                  # Custom React hooks (use-mobile, use-toast)
│   └── lib/
│       └── utils.ts            # Utility functions (cn for classnames)
│
├── tailwind.config.ts          # Tailwind theme (colors, fonts, animations)
├── vite.config.ts              # Vite build config
└── public/                     # Static files (robots.txt, placeholder.svg)
```

---

## 🔄 Application Flow

### 1. Entry Point
```
index.html → src/main.tsx → src/App.tsx
```
- `index.html` loads Google Fonts (Oswald, Barlow) and renders `<div id="root">`
- `main.tsx` mounts the React app into `#root`
- `App.tsx` sets up all providers and routing

### 2. App.tsx — Core Setup
```
QueryClientProvider → TooltipProvider → BrowserRouter → Layout → Routes
```
- **React Query** for data fetching
- **React Router** for client-side navigation
- **Layout** component wraps every page (header + footer)
- All pages are **lazy-loaded** using `React.lazy()` for faster initial load

### 3. Layout.tsx — Header & Footer
```
Layout wraps → Header (navbar) + {children} (page content) + Footer
```
- **Header**: Fixed top navbar with logo, navigation links, and "Join Now" CTA button
- **Footer**: 4-column layout with logo, quick links, services, contact info, social links
- **Mobile**: Hamburger menu toggles a dropdown nav

---

## 🗺️ Routing Map (App.tsx)

| Route               | Page Component      | Description                          |
|---------------------|---------------------|--------------------------------------|
| `/`                 | `Index.tsx`         | Homepage with all sections           |
| `/about`            | `About.tsx`         | About the gym                        |
| `/services`         | `Services.tsx`      | All fitness services                 |
| `/trainers`         | `Trainers.tsx`      | Trainer profiles                     |
| `/membership`       | `Membership.tsx`    | Pricing plans                        |
| `/gallery`          | `Gallery.tsx`       | Photo gallery                        |
| `/testimonials`     | `Testimonials.tsx`  | Member testimonials                  |
| `/blog`             | `Blog.tsx`          | Blog article listing                 |
| `/blog/:slug`       | `BlogPost.tsx`      | Individual blog post                 |
| `/contact`          | `Contact.tsx`       | Contact form                         |
| `/privacy-policy`   | `PrivacyPolicy.tsx` | Privacy policy                       |
| `/terms-of-service` | `TermsOfService.tsx`| Terms of service                     |
| `*`                 | `NotFound.tsx`      | 404 page                             |

---

## 🔗 Key User Flows

### Membership → Contact Flow
```
Membership.tsx → user clicks "Join Now" on a plan
  → navigates to /contact?plan=PlanName&price=$49/month
  → Contact.tsx reads URL params via useSearchParams()
  → Pre-fills the message field with selected plan details
```

### Blog Flow
```
Blog.tsx → shows all blog posts as cards
  → user clicks "Read More"
  → navigates to /blog/:slug (BlogPost.tsx)
  → BlogPost.tsx reads :slug via useParams() and displays the article
```

### Navigation Flow
```
Any page → Header links → React Router <Link> → new page loads (lazy)
         → ScrollToTop.tsx scrolls window to top on every route change
```

---

## 🎨 Design System

### Fonts
- **Oswald** — headings, buttons, bold text (uppercase)
- **Barlow** — body text, labels, descriptions

### Colors (defined in `index.css` as CSS variables)
- `--primary` — Red accent color (CTAs, highlights)
- `--background` — Dark background
- `--foreground` — Light text
- `--card`, `--muted`, `--secondary` — UI surface colors

### Custom Classes (in `index.css`)
- `.gradient-red` — Red gradient for buttons and accents
- `.gradient-dark` — Dark gradient for sections
- `.glass-card` — Glassmorphism card effect
- `.hero-overlay` — Dark overlay for hero images
- `.text-gradient-red` — Red gradient text effect
- `.section-title` — Standard heading size
- `.section-padding` — Consistent section spacing
- `.hover-lift` — Hover scale-up animation
- `.animate-pulse-red` — Pulsing red glow effect

---

## 🖼️ Assets

All images are in `src/assets/` (optimized JPGs):

| File                   | Used In                    |
|------------------------|----------------------------|
| `hero-gym.jpg`         | Index.tsx (hero + CTA)     |
| `weight-training.jpg`  | Index.tsx, Services.tsx     |
| `personal-training.jpg`| Index.tsx, Services.tsx     |
| `crossfit.jpg`         | Index.tsx, Services.tsx     |
| `cardio.jpg`           | Index.tsx, Services.tsx     |
| `yoga.jpg`             | Index.tsx, Services.tsx     |
| `nutrition.jpg`        | Index.tsx, Services.tsx     |
| `gym-interior.jpg`     | About.tsx, Gallery.tsx      |
| `zumba.jpg`            | Services.tsx                |

---

## ⚡ Performance Optimizations

1. **Code Splitting** — Every page is lazy-loaded (`React.lazy`)
2. **Image Lazy Loading** — All `<img>` tags use `loading="lazy"`
3. **Compressed Images** — All JPGs are optimized (~38% size reduction)
4. **Suspense Fallback** — Shows a spinner while pages load

---

## 🛠️ Tech Stack

| Technology       | Purpose                          |
|------------------|----------------------------------|
| React 18         | UI framework                     |
| TypeScript       | Type safety                      |
| Vite             | Build tool & dev server          |
| React Router v6  | Client-side routing              |
| Tailwind CSS     | Utility-first styling            |
| shadcn/ui        | Pre-built UI components          |
| Framer Motion    | Scroll animations                |
| React Query      | Data fetching & caching          |
| Lucide React     | Icon library                     |

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📝 Notes

- All navigation uses React Router `<Link>` for SPA behavior (no page reloads)
- The `AnimatedSection` component uses Framer Motion's `useInView` for scroll-triggered animations
- The design follows a dark theme with red accents — gym/fitness aesthetic
- All colors use Tailwind CSS semantic tokens (not hardcoded values)
