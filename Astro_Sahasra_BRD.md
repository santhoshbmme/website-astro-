# Astro Sahasra - BRD
## Business & Functional Requirements Document

**Version:** 1.0.0  
**Status:** Final Draft  
**Author:** Antigravity AI  
**Date:** March 8, 2026

---

## 1. Business Requirements Document (BRD)

### 1.1 Project Overview
Astro Sahasra is a premium Vedic Astrology platform designed to provide clarity and spiritual guidance through modern digital interfaces. The name "Sahasra" (Infinite/Thousand) represents the depth of Vedic wisdom being made accessible to a global audience.

### 1.2 Business Objectives
- **Modernize Vedic Astrology:** Replace outdated astrological interfaces with high-end, cinematic web experiences.
- **Conversion focused:** Drive user engagement through interactive storytelling (3D Earth, Scroll Timelines) leading to booked consultations.
- **Bilingual Accessibility:** Bridge the gap between traditional Tamil astrology and global English-speaking markets.

### 1.3 Target Audience
- Individuals seeking life clarity (Career, Relationships, Finances).
- Tech-savvy spiritual seekers who appreciate premium design.
- Traditionalists looking for authentic Vedic roots in a modern package.

### 1.4 Success Metrics
- Average session duration (Target: >3 minutes).
- Booking conversion rate from the "Services" section.
- Successful localization switching (Tamil/English toggle usage).

---

## 2. Functional Requirements Document (FRD)

### 2.1 UI/UX Specifications
The website follows the **Antigravity Premium** design system:
- **Visuals:** Dark Mode (Midnight #0A0C14), Glassmorphism (Background blur 15px), and Metallic/Gold accents.
- **Interactions:** Liquid navigation transitions and non-intrusive hover effects.

### 2.2 Core Modules & Features

#### 2.2.1 Hero Section (3D Earth Engine)
- **Function:** Real-time 3D rendering of Earth.
- **Technology:** Three.js with Phong rendering.
- **Interaction:** Responds to cursor movement with smoothed rotation mapping.

#### 2.2.2 Guidance Timeline (Zylex Pattern)
- **Function:** Vertical scroll-pinned storytelling.
- **Technology:** GSAP 3.12 + ScrollTrigger.
- **Feature:** Sequential revealing of "Uncertainties" accompanied by dynamic icon switching.

#### 2.2.3 Bilingual Engine
- **Function:** Instant language switching without page reloads.
- **Scope:** Tamil (ta) and English (en).
- **Implementation:** Custom Javascript event-listener on the hamburger menu.

#### 2.2.4 Service Catalog
- **Function:** Center-expansion animation for service cards.
- **Items:** General Horoscope, Numerology, Muhurtham.

#### 2.2.5 Dynamic Booking & Payment
- **Function:** Multi-step booking flow with integrated payment simulation.
- **Files:** `booking.html`, `payment.html`, `booking-logic.js`.

### 2.3 Technical Infrastructure
- **Architecture:** Monolithic Vanilla Stack (no framework overhead).
- **Performance:** Optimized LCP (Largest Contentful Paint) using video preloading and CSS-first reveals.
- **Accessibility:** WCAG 2.1 compliant contrast and aria-label usage across interactive components.

---

## 3. Maintenance Guide
- **Content Updates:** Manage via Markdown-to-HTML snippets for Blogs.
- **Documentation:** Persisted in `docs.html` and this internal BRD/FRD.
