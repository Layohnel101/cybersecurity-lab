# SwiftRoute Logistics — Website Redesign Plan

## Competitor Analysis: EuroPacific Shipments (europacificshipments.com/tracker.php)

### Identified Weaknesses (based on URL pattern & industry audit)
- Basic PHP tracker page suggests legacy stack with no SPA interactivity
- Likely static layout with poor mobile responsiveness
- Minimal animations or visual hierarchy
- Generic color palette common to legacy logistics sites
- No real-time tracking UX feedback (spinners, progress, map)
- Poor trust signal presentation (stats, certifications buried)
- Weak SEO structure (PHP pages, thin meta tags)
- Accessibility gaps (form labels, ARIA, contrast)

---

## Our Advantage: SwiftRoute Logistics

### Brand Identity
- **Name:** SwiftRoute Logistics
- **Tagline:** "Your Cargo, Our Commitment — Delivered Precisely."
- **Primary Color:** #0A2540 (deep navy — trust, authority)
- **Accent Color:** #FF6B35 (vivid orange — energy, speed)
- **Secondary:** #00C4A1 (teal — reliability, global reach)
- **Background:** #F8FAFC (near-white), #FFFFFF (cards)
- **Typography:** Inter (body), Poppins (headings) — Google Fonts
- **Tone:** Professional, confident, globally-minded

### Site Architecture
```
/ (index.html)          — Homepage
/pages/tracker.html     — Shipment Tracker
/pages/services.html    — Services
/pages/about.html       — About Us
/pages/contact.html     — Contact
```

### Pages & Sections

#### Homepage (index.html)
1. **Sticky Navbar** — Logo + nav links + "Track Shipment" CTA button
2. **Hero** — Full-viewport with animated gradient, tracking input, stats ticker
3. **Services Strip** — Icon cards: Air Freight, Ocean Freight, Road, Warehousing, Express, Customs
4. **How It Works** — 3-step visual flow
5. **Stats Counter** — Animated counters: countries, deliveries, partners, years
6. **Why Choose Us** — Feature grid with icons
7. **Testimonials** — Carousel with ratings
8. **Partners/Certifications** — Logo strip
9. **CTA Banner** — "Get a Quote Today"
10. **Footer** — Full multi-column with links, social, newsletter

#### Tracker Page (/pages/tracker.html)
1. Hero with tracking form (tracking number input)
2. Real-time status timeline (animated steps)
3. Package details card
4. Estimated delivery with progress bar
5. Route map placeholder
6. Share / print tracking controls

#### Services Page (/pages/services.html)
- Hero with breadcrumb
- 6 service cards with details
- Process flow
- Quote request form

#### About Page (/pages/about.html)
- Mission & vision
- Team section
- Timeline/history
- Stats

#### Contact Page (/pages/contact.html)
- Multi-field contact form
- Office locations
- Google Maps embed placeholder
- Live chat CTA

---

## Technical Stack
- **HTML5** semantic markup
- **CSS3** — Custom properties, Grid, Flexbox, animations
- **Vanilla JS** — No framework dependency (fast load)
- **Google Fonts** — Inter + Poppins
- **Font Awesome 6** — Icons via CDN
- **AOS.js** — Scroll animations (CDN)
- **Swiper.js** — Testimonial carousel (CDN)

## Performance & SEO
- Semantic HTML5 (header, main, section, article, footer, nav)
- Meta tags: title, description, og:image, og:title, twitter:card
- Schema.org structured data (Organization, LocalBusiness)
- Lazy loading images
- CSS custom properties for theming
- Minification-ready code structure
- ARIA labels on all interactive elements
- Skip-to-content link for accessibility
- Keyboard navigation support
- Color contrast ratio ≥ 4.5:1 (WCAG AA)

## Responsive Breakpoints
- Mobile: 320px–767px
- Tablet: 768px–1023px
- Desktop: 1024px–1439px
- Wide: 1440px+
