# Aesthetic Systems
Typography, colour, spacing, and micro-detail rules for cinematic luxury sites.

---

## The 5 Aesthetic Modes

### 1. Ivory Stillness
*Restaurants, spas, boutique hotels, fashion, beauty*

```css
:root {
  --bg:      #F5F0E8;
  --surface: #EDEAE3;
  --ink:     #0D0D0D;
  --accent:  #C8A96E;
  --muted:   #6B6560;
  --white:   #FAFAF8;
}
```
- **Display font**: Playfair Display (900 weight for hero, 700 for headings)
- **Body font**: DM Sans (300/400/500)
- **Hero headline size**: `clamp(52px, 9vw, 120px)`
- **Letter spacing headlines**: `-0.03em`
- **Section labels**: `11px / 500 / 0.2em letter-spacing / uppercase / var(--accent)`
- **Google Fonts import**:
  ```html
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet">
  ```

---

### 2. Dark Prestige
*Tech startups, agencies, SaaS, crypto, creative studios*

```css
:root {
  --bg:      #0A0A0A;
  --surface: #111111;
  --card:    #161616;
  --ink:     #F0EDE8;
  --accent:  #6366F1;   /* electric indigo */
  --accent2: #A78BFA;
  --muted:   #6B7280;
  --border:  rgba(255,255,255,0.06);
}
```
- **Display font**: Syne (800 weight)
- **Body font**: Inter (400/500)
- **Hero headline**: `clamp(48px, 8vw, 110px)`
- **Gradient accents**: `linear-gradient(135deg, #6366F1, #A78BFA)`
- **Card borders**: `1px solid rgba(255,255,255,0.06)`
- **Glow effect on accent**: `box-shadow: 0 0 40px rgba(99,102,241,0.25)`
- **Google Fonts import**:
  ```html
  <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Inter:wght@300;400;500&display=swap" rel="stylesheet">
  ```

---

### 3. Raw Editorial
*Architecture firms, design studios, photographers, art galleries*

```css
:root {
  --bg:      #FAFAFA;
  --ink:     #0A0A0A;
  --accent:  #FF3B00;   /* single bold accent only */
  --muted:   #999;
  --line:    #E5E5E5;
}
```
- **Display font**: Bebas Neue (400 — it's already all-caps bold)
- **Body font**: Freight Text Pro → fallback: Georgia, serif
- **Hero headline**: `clamp(64px, 12vw, 160px)` — bigger is bolder
- **Letter spacing headlines**: `0.02em` (Bebas looks better with slight tracking)
- **Layout rule**: Heavy use of dividing lines (`1px solid var(--line)`), grid-based
- **Accent rule**: Use the accent color SPARINGLY — one element per section max
- **Google Fonts import**:
  ```html
  <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
  ```

---

### 4. Warm Organic
*Wellness brands, farm-to-table restaurants, yoga studios, skincare*

```css
:root {
  --bg:       #FAF6F1;
  --surface:  #F0E9DF;
  --ink:      #2C1810;
  --accent:   #8B4513;   /* warm brown */
  --accent2:  #A0522D;
  --sage:     #7C9A7E;
  --muted:    #8C7B72;
}
```
- **Display font**: Cormorant Garamond (600/700 italic for hero words)
- **Body font**: Jost (300/400)
- **Hero headline**: `clamp(44px, 7vw, 96px)` with `font-style: italic`
- **Texture**: Subtle noise grain overlay (see effects-library.md #20)
- **Shapes**: Soft border radii (`border-radius: 24px` on cards)
- **Google Fonts import**:
  ```html
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
  ```

---

### 5. Ice Modernist
*Finance, law, consulting, real estate, luxury automotive*

```css
:root {
  --bg:      #F8FAFC;
  --surface: #F1F5F9;
  --ink:     #0F172A;
  --accent:  #0EA5E9;   /* precise ice blue */
  --muted:   #64748B;
  --line:    #E2E8F0;
}
```
- **Display font**: Outfit (700/800) or DM Serif Display
- **Body font**: Suisse Int'l → fallback: system-ui, sans-serif
- **Hero headline**: `clamp(40px, 6vw, 88px)`, tight tracking `-0.04em`
- **Layout**: Surgical grid, everything aligned, zero decoration
- **Numbers**: Tabular figures (`font-variant-numeric: tabular-nums`)
- **Google Fonts import**:
  ```html
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&family=DM+Serif+Display&display=swap" rel="stylesheet">
  ```

---

## Universal Spacing System

```css
/* Section padding */
.section-xl  { padding: 160px 8%;  }
.section-lg  { padding: 120px 8%;  }
.section-md  { padding:  80px 8%;  }

/* Gap scale */
--gap-xs:   8px;
--gap-sm:  16px;
--gap-md:  24px;
--gap-lg:  40px;
--gap-xl:  64px;
--gap-2xl: 96px;
```

---

## Universal Typography Scale

```css
/* Labels above sections */
.eyebrow {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--accent);
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}
.eyebrow::before {
  content: '';
  display: inline-block;
  width: 28px;
  height: 1px;
  background: var(--accent);
}

/* Hero headline */
.headline-hero {
  font-size: clamp(52px, 9vw, 120px);
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 0.92;
}

/* Section headline */
.headline-section {
  font-size: clamp(32px, 4.5vw, 64px);
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.1;
}

/* Card title */
.headline-card {
  font-size: clamp(18px, 2vw, 24px);
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.3;
}

/* Body */
.body-text {
  font-size: 15px;
  font-weight: 400;
  line-height: 1.8;
  color: var(--muted);
}
```

---

## Luxury Micro-Details Checklist

Every build must include these — they're invisible individually but collectively scream quality:

- [ ] `cursor: none` on `body` + custom cursor via JS (see effects-library.md #14)
- [ ] Scroll progress bar (see effects-library.md #15)
- [ ] Grain overlay on hero (see effects-library.md #20)
- [ ] `letter-spacing: 0.15em+` on ALL uppercase text
- [ ] Every `<h2>` wrapped in `overflow: hidden` parent (enables line reveals)
- [ ] `transition: opacity 0.3s, transform 0.3s` on all interactive elements
- [ ] `will-change: transform` on all parallax and pinned elements
- [ ] Hover states on ALL cards: subtle `translateY(-4px)` lift + shadow
- [ ] `font-feature-settings: "kern" 1, "liga" 1` on display fonts
- [ ] `text-rendering: optimizeLegibility` on headlines
- [ ] `backface-visibility: hidden` on 3D-transformed elements
- [ ] Section dividers: `border-top: 1px solid rgba(0,0,0,0.06)` not full `<hr>`
- [ ] Image `object-fit: cover` + `object-position: center` always
- [ ] Buttons: `letter-spacing: 0.08em` + `text-transform: uppercase` + `font-size: 12px`
- [ ] No `box-shadow` on dark backgrounds — use `border: 1px solid rgba(255,255,255,0.08)` instead

---

## Card Hover Effect (standard)

```css
.card {
  transition: transform 0.4s cubic-bezier(0.23, 1, 0.32, 1),
              box-shadow 0.4s cubic-bezier(0.23, 1, 0.32, 1);
}
.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 24px 48px rgba(0,0,0,0.12);
}
```

---

## Mobile Breakpoints

```css
@media (max-width: 768px) {
  .headline-hero    { font-size: clamp(36px, 10vw, 56px); }
  .headline-section { font-size: clamp(28px, 8vw, 40px);  }
  .section-xl       { padding: 80px 6%;  }
  .section-lg       { padding: 60px 6%;  }
  /* Stack all grids to single column */
  .grid-3, .grid-2  { grid-template-columns: 1fr; }
  /* Disable parallax on mobile (performance) */
  .parallax-bg      { transform: none !important; }
}
```