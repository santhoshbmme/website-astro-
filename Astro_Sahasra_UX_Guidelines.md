# Astro Sahasra: Premium UX & UI Guidelines
**Version:** 1.0.0  
**Derived From:** `ux-guidelines.csv` and Google Antigravity Premium Protocols  

---

## 1. Core Aesthetic Philosophy
Astro Sahasra utilizes the **Google Antigravity Premium** style. The brand represents deep Vedic cosmic wisdom presented through an ultra-modern, high-fidelity digital interface. Our primary aesthetic drivers are:
- **Glassmorphism & Translucency:** Using soft `backdrop-filter: blur()` properties to mirror the ethereal nature of astrology.
- **Fluid Typography:** Scales gracefully across mobile and 4K displays.
- **Micro-Interactions:** Delivering dynamic, tactile feedback (e.g., 360-degree icon rotation, branded fill-up animations, liquid move backgrounds).
- **Accessibility Validated:** Strict adherence to WCAG 2.1 AAA contrast ratios.

---

## 2. Color Architecture (Mapped from UX Data)
Based on the `ux-guidelines.csv` framework, we have fused three distinct product categories to create the bespoke Astro Sahasra palette: **Luxury/Premium Brand (Row 35)** for elegance, **Spiritual/Religious (Row 80)** for cosmic depth, and **Modern Service (Row 5)** for high-conversion CTAs.

### 2.1 The Cosmic Dark Theme (Hero & Storytelling)
*Derived from: Luxury/Premium Brand (CSV Row 35) & Cosmic References*
- **Primary Background (Midnight):** `#0A0C14` / `#1C1917` — Delivers a boundless, deep-space canvas.
- **Secondary (Atmosphere):** `#44403C` — Used for glass borders and sub-panels.
- **Text (Starlight White):** `#FAFAF9` — Maximum legibility against dark voids.
- **Accent (Vedic Gold):** `#CA8A04` (with glow `#D4AF37`) — Exudes premium, ancient luxury.

### 2.2 The Liquid White Theme (Transactional & Footer)
*Engineered for premium SaaS clarity during booking and information gathering.*
- **Primary Background (Porcelain):** `linear-gradient(135deg, #ffffff, #f7f7f7, #ffffff)`
- **Text (Charcoal):** `#0C0A09` / `#44403C` — Prevents eye strain on bright backgrounds.
- **Action (Coral/Energetic Orange):** `#FF7F50` / `#F97316` (from CSV Row 5) — Creates urgency and high visibility for scheduling and payments.

---

## 3. UI Component Construction

### 3.1 Buttons & CTAs
- **Primary CTA:** Solid accent color (`#FF7F50` or `#CA8A04` depending on the theme), bold fluid typography, rounded corners (`border-radius: 30px` for pills), and a subtle `transform: translateY(-3px)` hover lift.
- **Ghost Buttons:** Transparent background with a `1px` or `2px` solid border echoing the text color. Fills with the text color on hover.

### 3.2 Glass Cards
Always implemented against complex backgrounds (like the 3D Earth or Liquid Gradients):
```css
.glass-card {
    background: rgba(20, 25, 45, 0.65); /* Dark mode */
    /* OR rgba(255, 255, 255, 0.8) for light mode */
    backdrop-filter: blur(15px);
    border: 1px solid rgba(212, 175, 55, 0.2); /* Subtle gold rim */
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}
```

### 3.3 Micro-Animations & Feedback
- **Social Connectors:** Must utilize the "Fill-Up" interaction model where the base icon reveals the brand's primary hex code on hover (e.g., `#25D366` for WhatsApp) alongside a `rotateY(360deg)` transition.
- **Form Submission:** Booking interfaces avoid harsh page reloads. Instead, buttons trigger a loading state ("Booking...") before dynamically revealing a native inline success (`#4CAF50`) or error (`#ff4d4d`) frame.

---

## 4. Typography Hierarchy
- **Primary Headings (H1/H2):** Bold, structured, and commanding. Where appropriate on dark themes, use `linear-gradient(to right, #fff, var(--gold))` with `-webkit-background-clip: text`.
- **Paragraphs (p):** Optimal readability with `font-weight: 300` or `400`, `letter-spacing: 0.02em`, and `line-height: 1.7`.

## 5. Accessibility Baseline
- **Contrast Check:** Gold (#CA8A04) and Coral (#FF7F50) must not be placed directly against pure white or pure black without evaluating the specific WCAG contrast ratio. Charcoal (#444) overrides white text in Liquid White sections.
- **Touch Targets:** Minimal interactive element size of `44x44px` on mobile (applied to Nav pills and Social Icons).
