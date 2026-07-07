# Page Architecture
Section structure, effect assignment, and flow for cinematic landing pages.

---

## The Cinematic Page Formula

Every landing page follows this sequence. Sections can be removed but NOT reordered — the rhythm matters.

```
01  NAV           — Fixed. Fades in as part of hero timeline.
02  HERO          — Full viewport. Timeline animation on load.
03  TRUST STRIP   — Logos or stats. Marquee or stagger.
04  PROBLEM/WHY   — Clip reveal headline. Alternating slide cards.
05  PARALLAX CTA  — Dark full-bleed break. Text fade up.
06  FEATURES      — Stagger grid. 3D tilt on hover.
07  PROCESS       — Scrub progress line. Step-by-step.
08  SOCIAL PROOF  — Pin + scrub OR stagger testimonial cards.
09  STATS         — Counter animation. Dark background.
10  FINAL CTA     — Curtain reveal or large clip text.
11  FOOTER        — Simple fade up.
```

---

## Section Templates

### 01 — NAV

```html
<nav style="position:fixed;top:0;left:0;right:0;padding:22px 8%;display:flex;justify-content:space-between;align-items:center;z-index:100;">
  <div class="nav-logo">Brand</div>
  <ul class="nav-links" style="display:flex;gap:32px;list-style:none;">
    <li><a href="#">Work</a></li>
    <li><a href="#">Services</a></li>
    <li><a href="#">Contact</a></li>
  </ul>
  <a href="#" class="nav-cta magnetic">Get started</a>
</nav>
```
Animation: Set `opacity: 0` on `.nav-logo` and `.nav-links li`, include in hero timeline.

---

### 02 — HERO

```html
<section class="hero" style="height:100vh;display:flex;flex-direction:column;justify-content:center;padding:0 8%;position:relative;overflow:hidden;">
  
  <!-- Background circle / decorative element -->
  <div class="hero-bg-orb" style="position:absolute;right:-5%;top:50%;transform:translateY(-50%) scale(0);width:45vw;height:45vw;border-radius:50%;background:radial-gradient(circle, rgba(200,169,110,0.15) 0%, transparent 70%);pointer-events:none;"></div>

  <p class="eyebrow" style="opacity:0;">Web Design Agency</p>

  <!-- Split-text headline -->
  <h1 class="headline-hero split-words" style="margin-bottom:32px;">
    We build sites that sell.
  </h1>

  <p class="body-text hero-body" style="max-width:420px;opacity:0;transform:translateY(24px);">
    Fast, beautiful websites for local businesses. Live in 48 hours.
  </p>

  <div style="display:flex;gap:16px;margin-top:48px;">
    <a href="#" class="btn-primary magnetic hero-cta" style="opacity:0;transform:translateY(20px);">Start your project</a>
    <a href="#" class="btn-ghost magnetic hero-cta2" style="opacity:0;transform:translateY(20px);">See our work</a>
  </div>

  <div class="scroll-hint" style="position:absolute;bottom:40px;left:8%;opacity:0;font-size:11px;letter-spacing:.15em;text-transform:uppercase;color:var(--muted);display:flex;align-items:center;gap:12px;">
    <span style="width:40px;height:1px;background:var(--muted);display:block;"></span>
    Scroll to explore
  </div>

</section>
```

JS — hero timeline (fires on load, not scroll):
```js
const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
heroTl
  .to('.nav-logo',    { opacity: 1, y: 0, duration: 0.7 })
  .to('.nav-links li',{ opacity: 1, y: 0, stagger: 0.08, duration: 0.5 }, '-=0.3')
  .to('.hero-bg-orb', { scale: 1, duration: 1.6, ease: 'power3.out' }, 0.2)
  .to('.eyebrow',     { opacity: 1, duration: 0.6 }, '-=1')
  .to('.wi',          { y: '0%', stagger: 0.1, duration: 1.1 }, '-=0.4')  // split words
  .to('.hero-body',   { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
  .to(['.hero-cta','.hero-cta2'], { opacity: 1, y: 0, stagger: 0.1, duration: 0.6 }, '-=0.4')
  .to('.scroll-hint', { opacity: 1, duration: 0.8 }, '-=0.2');
```

---

### 03 — TRUST STRIP (Marquee)

```html
<section style="padding:50px 0;overflow:hidden;background:var(--surface);border-top:1px solid rgba(0,0,0,0.06);">
  <div class="marquee-track" style="display:flex;gap:60px;width:max-content;white-space:nowrap;align-items:center;">
    <!-- logos / client names / tags — duplicated for seamless loop -->
    <span style="font-size:13px;font-weight:500;letter-spacing:.08em;opacity:.4;">CLIENT NAME</span>
    <!-- repeat ~12 items × 2 -->
  </div>
</section>
```

---

### 04 — PROBLEM / WHY (Clip Reveal)

```html
<section class="section-xl" style="display:flex;gap:80px;align-items:flex-start;">
  <div style="flex:1;">
    <p class="eyebrow">The problem</p>
    <div style="overflow:hidden;">
      <h2 class="headline-section clip-inner" style="clip-path:inset(0 100% 0 0);">
        Most local businesses<br>are invisible online.
      </h2>
    </div>
  </div>
  <div style="flex:1;display:flex;flex-direction:column;gap:20px;padding-top:80px;">
    <div class="slide-card" style="background:var(--surface);border-radius:16px;padding:32px;opacity:0;transform:translateX(60px);">
      <h3>The old way</h3>
      <p>Pay £3,000 for an agency. Wait 3 months. Get a generic template.</p>
    </div>
    <div class="slide-card" style="background:var(--surface);border-radius:16px;padding:32px;opacity:0;transform:translateX(60px);">
      <h3>The Visible24 way</h3>
      <p>Custom design. 48-hour delivery. Everything over message.</p>
    </div>
  </div>
</section>
```

---

### 05 — PARALLAX CTA (Dark break)

```html
<section class="parallax-section" style="height:60vh;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;">
  <div class="parallax-bg" style="position:absolute;inset:-30%;background:linear-gradient(135deg,#1a0f0a,#0D0D0D);will-change:transform;"></div>
  <!-- Optional: grid overlay -->
  <div class="parallax-grid" style="position:absolute;inset:0;background-image:linear-gradient(rgba(200,169,110,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(200,169,110,0.05) 1px,transparent 1px);background-size:60px 60px;will-change:transform;"></div>
  <div style="position:relative;text-align:center;z-index:2;">
    <p class="eyebrow" style="justify-content:center;color:var(--accent);opacity:0;">The belief</p>
    <p class="headline-section parallax-text" style="color:#F5F0E8;opacity:0;transform:translateY(30px);">
      Your site should work<br>harder than you do.
    </p>
  </div>
</section>
```

---

### 06 — FEATURES GRID (Stagger)

```html
<section class="section-xl">
  <p class="eyebrow">What's included</p>
  <h2 class="headline-section split-words" style="margin-bottom:64px;max-width:500px;">Everything you need, nothing you don't.</h2>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;">
    <!-- 6 cards with class="stagger-card tilt-card" -->
    <div class="stagger-card tilt-card" style="background:var(--white);border:1px solid rgba(0,0,0,0.06);border-radius:20px;padding:36px;opacity:0;transform:translateY(60px);">
      <div style="font-size:28px;margin-bottom:20px;">⚡</div>
      <h3 class="headline-card">48h Delivery</h3>
      <p class="body-text" style="margin-top:10px;">Live site, not a mockup. Two days.</p>
    </div>
    <!-- repeat... -->
  </div>
</section>
```

---

### 07 — PROCESS (Scrub Progress)

```html
<section class="section-xl">
  <h2 class="headline-section split-words" style="text-align:center;margin-bottom:80px;">How it works.</h2>
  <div class="steps" style="position:relative;max-width:620px;margin:0 auto;">
    <div style="position:absolute;left:19px;top:0;bottom:0;width:2px;background:rgba(0,0,0,0.08);"></div>
    <div class="steps-fill" style="position:absolute;left:19px;top:0;width:2px;height:0%;background:var(--accent);"></div>
    <!-- 4 steps -->
    <div class="step" style="display:flex;gap:28px;padding-bottom:60px;position:relative;">
      <div class="step-dot" style="width:40px;height:40px;border-radius:50%;background:var(--surface);border:2px solid rgba(0,0,0,0.1);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:500;flex-shrink:0;z-index:1;">1</div>
      <div style="padding-top:8px;">
        <h3>Send us your details</h3>
        <p class="body-text">Business name, what you do, photos. Over message.</p>
      </div>
    </div>
    <!-- steps 2, 3, 4... -->
  </div>
</section>
<div style="height:200vh;"></div>
```

---

### 08 — TESTIMONIALS (Pin + Scrub)

```html
<div class="pin-section" style="height:100vh;display:flex;align-items:center;padding:0 8%;">
  <div style="flex:1;padding-right:80px;">
    <p class="eyebrow">Client results</p>
    <h2 class="headline-section" id="pin-title">Doubled their bookings.</h2>
    <p class="body-text pin-body" style="margin-top:20px;max-width:380px;">New site went live. Google calls started within the week.</p>
    <div style="display:flex;gap:8px;margin-top:32px;">
      <div class="pip active"></div><div class="pip"></div><div class="pip"></div>
    </div>
  </div>
  <div style="flex:1;position:relative;height:55vh;">
    <div class="pcard" id="pc1" style="position:absolute;width:100%;opacity:0;transform:translateY(80px) scale(.95);"><!-- testimonial 1 --></div>
    <div class="pcard" id="pc2" style="position:absolute;width:100%;opacity:0;transform:translateY(80px) scale(.95);"><!-- testimonial 2 --></div>
    <div class="pcard" id="pc3" style="position:absolute;width:100%;opacity:0;transform:translateY(80px) scale(.95);"><!-- testimonial 3 --></div>
  </div>
</div>
<div style="height:300vh;"></div>
```

---

### 09 — STATS (Counter)

```html
<section style="background:var(--ink);padding:100px 8%;display:grid;grid-template-columns:repeat(4,1fr);">
  <div style="text-align:center;padding:40px;border-right:1px solid rgba(255,255,255,0.06);">
    <div style="font-size:56px;font-weight:900;color:var(--accent);line-height:1;">
      <span class="counter" data-target="48">0</span><span>h</span>
    </div>
    <p style="font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.35);margin-top:10px;">Delivery</p>
  </div>
  <!-- repeat 3 more -->
</section>
```

---

### 10 — FINAL CTA (Curtain Reveal)

```html
<section class="section-xl" style="text-align:center;">
  <div class="curtain-wrap" style="position:relative;overflow:hidden;padding:80px 0;">
    <div class="curtain-l" style="position:absolute;top:0;left:0;width:50%;height:100%;background:var(--bg);z-index:2;"></div>
    <div class="curtain-r" style="position:absolute;top:0;right:0;width:50%;height:100%;background:var(--bg);z-index:2;"></div>
    <div class="curtain-content">
      <p class="eyebrow" style="justify-content:center;">Ready?</p>
      <h2 class="headline-section" style="margin-bottom:40px;">Let's build your site.</h2>
      <a href="#" class="btn-primary magnetic" style="font-size:14px;padding:18px 48px;">Start today →</a>
    </div>
  </div>
</section>
```

---

## Button Styles

```css
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 36px;
  background: var(--accent);
  color: var(--ink);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  border-radius: 100px;
  border: none;
  cursor: none;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.btn-primary:hover {
  box-shadow: 0 12px 32px rgba(200,169,110,0.35);
}

.btn-ghost {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 36px;
  background: transparent;
  color: var(--ink);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  border-radius: 100px;
  border: 1px solid rgba(0,0,0,0.2);
  cursor: none;
  transition: background 0.3s, border-color 0.3s;
}
.btn-ghost:hover {
  background: rgba(0,0,0,0.04);
  border-color: rgba(0,0,0,0.35);
}
```