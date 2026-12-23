# Ghumo Indiaa — Travel Agency Website (Frontend Recreation)

A responsive, animated frontend for a travel agency. It recreates the design, layout, navigation and user experience of [ghumoindiaa.com](https://ghumoindiaa.com/), with extra polish and working interactions. Everything runs in the browser. It uses local dummy data and has no backend.

**🔗 Live demo:** https://ghumo-indiaa-clone.vercel.app
**📦 Repository:** https://github.com/shubhghataliya/ghumo-indiaa-clone

![Home – desktop](screenshots/desktop/home.png)

---

## ✨ Features

### Pages

| Route | What's on it |
| --- | --- |
| `/` | Hero with parallax image and animated headline, Popular Destinations (arched cards and a count-up stat), "Let's Go Together" section, package tabs, and a review carousel |
| `/about-us` | Story section, animated stats, Why Choose Us cards, photo gallery with a lightbox, reviews, and a call-to-action banner |
| `/tour-packages` | Category tabs (synced to `?category=`), search, sorting, an animated grid and an empty state |
| `/tour-packages/[slug]` | Package hero, key facts, overview, day-by-day itinerary, inclusions, a sticky booking form and related packages |
| `/tour-blogs` | Featured post, category filter, search and "Load more" |
| `/tour-blogs/[slug]` | Article layout, share buttons (copy link, X, Facebook) and related posts |
| `/destinations` | All destinations, with listing counts taken from the package data |
| `/contact` | Lazy-loaded Google Map, contact info, a validated contact form, WhatsApp link and an FAQ accordion |
| `404` | Custom "off the map" page |

### Interactions and UX
- **Header:** floating header that hides when you scroll down and comes back when you scroll up. It has an animated hover indicator, highlights the current page, and shows a scroll progress bar.
- **Mobile menu:** slide-in drawer that pauses page scrolling and closes with Esc or a tap on the backdrop.
- **Smooth scrolling:** handled by **Lenis**. Every new page starts at the top.
- **Scroll animations:** sections animate in when they enter the screen. A custom `useInView` hook detects this with the **Intersection Observer API**, and **Motion** runs the animation.
- **Lazy loading:** images and the map only load when they get close to the screen, with a shimmer placeholder until then.
- **Count-up numbers**, an SVG flight path that draws itself, and floating badges.
- **Forms:** booking, contact and newsletter forms check what you type, show animated error messages and confirm success. Submissions are simulated, since there is no backend.
- **Review carousel:** autoplays while on screen, pauses on hover, and supports swiping, arrow buttons and dots.
- **Accessibility:** "Skip to content" link, labelled controls, `aria-*` states, visible keyboard focus, and support for the reduced-motion setting.
- **Responsive:** checked on mobile (390px), tablet, laptop and desktop (1440px).

---

## 🧱 Tech Stack

| Tech | Purpose |
| --- | --- |
| [Next.js 16](https://nextjs.org/) (App Router, Turbopack) | Routing, static pre-rendering, `next/image`, `next/font` |
| [React 19](https://react.dev/) + TypeScript | UI components |
| [Tailwind CSS v4](https://tailwindcss.com/) | Styling, with the colours, fonts and shadows defined in `globals.css` |
| [Motion](https://motion.dev/) (`motion/react`) | Animations: transitions, layout animations, drag, scroll effects |
| [Lenis](https://lenis.darkroom.engineering/) | Smooth scrolling |
| [Lucide React](https://lucide.dev/) | Icons |
| Intersection Observer API | Scroll-triggered reveals, lazy images and map, count-up numbers, autoplay control |

**Fonts:** Rubik for headings, DM Sans for body text, Libre Baskerville for the logo. **Colours:** navy `#14254C`, orange `#FF7B0D`, blue `#0051FF`, light grey `#F0F5F7`.

---

## 🚀 Getting Started

**Requirements:** Node.js ≥ 20.9 and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
# → http://localhost:3000

# 3. Production build
npm run build
npm start
```

### Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Create an optimised production build. All 27 routes are pre-rendered |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

---

## 📁 Project Structure

```
src/
├── app/                      # App Router pages
│   ├── layout.tsx            # Fonts, Lenis provider, header, footer, back-to-top button
│   ├── page.tsx              # Home
│   ├── about-us/  contact/  destinations/
│   ├── tour-packages/        # Listing + [slug] detail
│   ├── tour-blogs/           # Listing + [slug] article
│   └── not-found.tsx
├── components/
│   ├── layout/               # Header, Footer, NewsletterForm, BackToTop
│   ├── providers/            # SmoothScroll (Lenis + context)
│   ├── ui/                   # Reveal, LazyImage, ArrowButton, SectionHeading, PageBanner,
│   │                         # PlanePath, Counter, Logo, SocialIcons, DetailSkeleton
│   ├── home/                 # Hero, PopularDestinations, AboutTogether, PackagesShowcase, Reviews
│   ├── packages/             # PackageCard, CategoryTabs, PackagesExplorer, BookingForm
│   ├── blog/                 # BlogCard, BlogExplorer, ShareButtons
│   ├── about/                # Stats, WhyChooseUs, Gallery, CtaBand
│   └── contact/              # ContactForm, Faq, LazyMap
├── data/                     # Static data: packages, destinations, blogs, reviews, site info
├── hooks/useInView.ts        # Intersection Observer hook
└── lib/cn.ts                 # Class-name helper
public/images/                # Royalty-free photos (Unsplash)
screenshots/                  # Desktop and mobile screenshots
```

To change the content, edit the files in `src/data/`. Every page reads from them.

---

## 📸 Screenshots

All screenshots are full-page captures from the production build.

| Page | Desktop (1440px) | Mobile (390px) |
| --- | --- | --- |
| Home | [desktop/home.png](screenshots/desktop/home.png) | [mobile/home.png](screenshots/mobile/home.png) |
| About Us | [desktop/about-us.png](screenshots/desktop/about-us.png) | [mobile/about-us.png](screenshots/mobile/about-us.png) |
| Tour Packages | [desktop/tour-packages.png](screenshots/desktop/tour-packages.png) | [mobile/tour-packages.png](screenshots/mobile/tour-packages.png) |
| Package Detail | [desktop/package-detail.png](screenshots/desktop/package-detail.png) | [mobile/package-detail.png](screenshots/mobile/package-detail.png) |
| Tour Blogs | [desktop/tour-blogs.png](screenshots/desktop/tour-blogs.png) | [mobile/tour-blogs.png](screenshots/mobile/tour-blogs.png) |
| Blog Post | [desktop/blog-post.png](screenshots/desktop/blog-post.png) | [mobile/blog-post.png](screenshots/mobile/blog-post.png) |
| Destinations | [desktop/destinations.png](screenshots/desktop/destinations.png) | [mobile/destinations.png](screenshots/mobile/destinations.png) |
| Contact | [desktop/contact.png](screenshots/desktop/contact.png) | [mobile/contact.png](screenshots/mobile/contact.png) |
| Mobile menu | — | [mobile/menu-open.png](screenshots/mobile/menu-open.png) |

<p>
  <img src="screenshots/mobile/home.png" width="230" alt="Home on mobile" />
  <img src="screenshots/mobile/menu-open.png" width="230" alt="Mobile navigation drawer" />
</p>

---

## 📝 Notes

- **Frontend only.** Forms check your input and show a success message, but nothing is sent anywhere.
- **Images** are royalty-free photos from [Unsplash](https://unsplash.com/license), saved in `public/images`. The logo is rebuilt from text and icons; no original image files were used.
- **Original code.** All code was written from scratch for this project. Nothing was copied from the reference site's source.
