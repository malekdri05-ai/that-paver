# Effects Library
Complete copy-paste GSAP + ScrollTrigger code for every cinematic effect.

---

## Table of Contents
1. [Hero Timeline](#1-hero-timeline)
2. [Split Text — Word Reveal](#2-split-text--word-reveal)
3. [Split Text — Letter Reveal](#3-split-text--letter-reveal)
4. [Clip Reveal](#4-clip-reveal)
5. [Fade Up + Stagger](#5-fade-up--stagger)
6. [Scale In (Elastic)](#6-scale-in-elastic)
7. [Continuous Marquee](#7-continuous-marquee)
8. [Parallax](#8-parallax)
9. [Pin + Scrub (Card Sequence)](#9-pin--scrub-card-sequence)
10. [Scrub Progress Line](#10-scrub-progress-line)
11. [Counter Animation](#11-counter-animation)
12. [Horizontal Scroll](#12-horizontal-scroll)
13. [Magnetic Button](#13-magnetic-button)
14. [Custom Cursor](#14-custom-cursor)
15. [Scroll Progress Bar](#15-scroll-progress-bar)
16. [3D Card Tilt](#16-3d-card-tilt)
17. [SVG Path Draw](#17-svg-path-draw)
18. [Curtain Reveal](#18-curtain-reveal)
19. [Kinetic Typography](#19-kinetic-typography)
20. [Grain Overlay](#20-grain-overlay)
21. [Sticky Stacking Cards](#21-sticky-stacking-cards)
22. [Morphing Navbar](#22-morphing-navbar)
23. [Telemetry Typewriter](#23-telemetry-typewriter)
24. [Diagnostic Shuffler](#24-diagnostic-shuffler)
25. [Sliding Button Hover](#25-sliding-button-hover)
26. [EKG Waveform](#26-ekg-waveform)
27. [Scanning Laser Line](#27-scanning-laser-line)
28. [Flip Layout Transition](#28-flip-layout-transition)
29. [ScrollSmoother Setup](#29-scrollsmoother-setup)
30. [Observer Section Snapping](#30-observer-section-snapping)
31. [ScrambleText Reveal](#31-scrambletext-reveal)
32. [MorphSVG Shape Shift](#32-morphsvg-shape-shift)
33. [Layered Zoom Scroll](#33-layered-zoom-scroll)
34. [Preloader + Hero Sequence](#34-preloader--hero-sequence)
35. [Variable Font Wave](#35-variable-font-wave)

---

## 1. Hero Timeline

Fires on page load. Sequenced — each element appears after the previous.

```js
// HTML needed:
// <p class="hero-eyebrow">Label</p>
// <h1 class="hero-title"><span class="word"><span class="wi">Word</span></span></h1>
// <p class="hero-body">Body text</p>
// <a class="hero-cta">CTA</a>

const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });

heroTl
  .to('.hero-eyebrow', { opacity: 1, y: 0, duration: 0.7 })
  .to('.wi',           { y: '0%', duration: 1, stagger: 0.1 }, '-=0.4')
  .to('.hero-body',    { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
  .to('.hero-cta',     { opacity: 1, y: 0, duration: 0.6 }, '-=0.4');

// CSS needed on .word: overflow: hidden; display: inline-block;
// CSS needed on .wi:   display: inline-block; transform: translateY(110%);
// CSS needed on .hero-eyebrow, .hero-body, .hero-cta: opacity: 0; transform: translateY(24px);
```

---

## 2. Split Text — Word Reveal

Words slide up from hidden overflow container. Classic cinematic headline.

```js
// Wrap each word: <span class="word"><span class="wi">Word</span></span>
// Can be done in JS:
function splitWords(el) {
  el.innerHTML = el.textContent.split(' ').map(w =>
    `<span class="word" style="overflow:hidden;display:inline-block;"><span class="wi" style="display:inline-block;transform:translateY(110%);">${w}</span></span>`
  ).join(' ');
}
document.querySelectorAll('.split-words').forEach(splitWords);

ScrollTrigger.create({
  trigger: '.split-words',
  start: 'top 80%',
  onEnter: () => gsap.to('.split-words .wi', {
    y: '0%', duration: 1, stagger: 0.08, ease: 'power4.out'
  })
});
```

---

## 3. Split Text — Letter Reveal

Each character animates in with stagger. For short hero words only.

```js
function splitLetters(el) {
  el.innerHTML = el.textContent.split('').map(l =>
    l === ' ' ? ' ' : `<span class="lt" style="display:inline-block;opacity:0;transform:translateY(40px) rotate(8deg);">${l}</span>`
  ).join('');
}
document.querySelectorAll('.split-letters').forEach(splitLetters);

ScrollTrigger.create({
  trigger: '.split-letters',
  start: 'top 80%',
  onEnter: () => gsap.to('.split-letters .lt', {
    opacity: 1, y: 0, rotation: 0,
    duration: 0.5, stagger: 0.03, ease: 'back.out(1.7)'
  })
});
```

---

## 4. Clip Reveal

Text or image masked by a clip-path that opens like a curtain. Very cinematic.

```js
// HTML: <div class="clip-wrap" style="overflow:hidden;">
//         <div class="clip-inner" style="clip-path:inset(0 100% 0 0);">Content</div>
//       </div>

ScrollTrigger.create({
  trigger: '.clip-wrap',
  start: 'top 75%',
  onEnter: () => gsap.to('.clip-inner', {
    clipPath: 'inset(0 0% 0 0)',
    duration: 1.2,
    ease: 'power4.inOut',
    stagger: 0.15  // if multiple elements
  })
});
```

Variant — reveal from bottom (for images):
```js
gsap.from('.clip-image', {
  clipPath: 'inset(100% 0 0 0)',
  duration: 1.4,
  ease: 'power4.inOut',
  scrollTrigger: { trigger: '.clip-image', start: 'top 80%' }
});
```

---

## 5. Fade Up + Stagger

The most versatile entrance. Use on cards, stat items, nav links, logos.

```js
// Single element
gsap.from('.fade-up', {
  opacity: 0, y: 60, duration: 0.9, ease: 'power3.out',
  scrollTrigger: { trigger: '.fade-up', start: 'top 80%' }
});

// Multiple elements with stagger
gsap.from('.stagger-item', {
  opacity: 0, y: 60, duration: 0.8, ease: 'power3.out',
  stagger: 0.12,
  scrollTrigger: { trigger: '.stagger-container', start: 'top 75%' }
});

// Stagger from left side (alternate columns in grid)
gsap.from('.card-left',  { opacity: 0, x: -60, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.card-left',  start: 'top 80%' } });
gsap.from('.card-right', { opacity: 0, x:  60, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.card-right', start: 'top 80%' } });
```

---

## 6. Scale In (Elastic)

For badges, icons, and elements that need emphasis.

```js
gsap.from('.scale-in', {
  opacity: 0, scale: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)',
  stagger: 0.1,
  scrollTrigger: { trigger: '.scale-in', start: 'top 85%' }
});
```

---

## 7. Continuous Marquee

Infinite horizontal loop. For client logos, industry tags, testimonial snippets.

```html
<!-- HTML: duplicate content so loop is seamless -->
<div class="marquee-outer" style="overflow:hidden;">
  <div class="marquee-track" style="display:flex;gap:60px;width:max-content;white-space:nowrap;">
    <!-- items × 2 -->
  </div>
</div>
```

```js
gsap.to('.marquee-track', {
  x: '-50%',          // moves exactly one full set of items
  duration: 24,       // speed — lower = faster
  ease: 'none',
  repeat: -1          // infinite
});

// Reverse on hover:
const track = document.querySelector('.marquee-track');
track.addEventListener('mouseenter', () => gsap.to(track, { timeScale: -1, duration: 0.5 }));
track.addEventListener('mouseleave', () => gsap.to(track, { timeScale:  1, duration: 0.5 }));
```

---

## 8. Parallax

Background moves slower than foreground. Creates cinematic depth.

```js
// Background parallax (moves up slower than scroll)
gsap.to('.parallax-bg', {
  yPercent: 25,
  ease: 'none',
  scrollTrigger: {
    trigger: '.parallax-section',
    start: 'top bottom',
    end: 'bottom top',
    scrub: true
  }
});

// Foreground parallax (moves up faster — floats)
gsap.to('.parallax-fg', {
  yPercent: -15,
  ease: 'none',
  scrollTrigger: {
    trigger: '.parallax-section',
    start: 'top bottom',
    end: 'bottom top',
    scrub: true
  }
});

// Multi-layer parallax (3 layers at different speeds)
[
  { el: '.layer-bg',  speed: 30  },
  { el: '.layer-mid', speed: 15  },
  { el: '.layer-fg',  speed: -10 },
].forEach(({ el, speed }) => {
  gsap.to(el, {
    yPercent: speed, ease: 'none',
    scrollTrigger: { trigger: '.parallax-section', start: 'top bottom', end: 'bottom top', scrub: true }
  });
});
```

CSS needed on parallax elements:
```css
.parallax-section { overflow: hidden; }
.parallax-bg { position: absolute; inset: -30%; will-change: transform; }
```

---

## 9. Pin + Scrub (Card Sequence)

Section locks to screen. Cards swap in/out as user scrolls. The Apple-style effect.

```html
<!-- Structure: -->
<div class="pin-section">        <!-- gets pinned -->
  <div class="pin-left">...</div>
  <div class="pin-right">
    <div class="pcard" id="pc1">Card 1</div>
    <div class="pcard" id="pc2">Card 2</div>
    <div class="pcard" id="pc3">Card 3</div>
  </div>
</div>
<div style="height:300vh;"></div> <!-- REQUIRED: scroll space -->
```

```js
// Set initial state
gsap.set('.pcard', { opacity: 0, y: 80, scale: 0.95, position: 'absolute' });

const pinTl = gsap.timeline({
  scrollTrigger: {
    trigger: '.pin-section',
    start: 'top top',
    end: '+=250%',
    pin: true,
    scrub: 1,
    anticipatePin: 1  // prevents layout jump on pin
  }
});

pinTl
  .to('#pc1', { opacity: 1, y: 0, scale: 1, duration: 1 })
  .to('#pc1', { opacity: 0, y: -80, duration: 0.7 }, '+=0.8')
  .to('#pc2', { opacity: 1, y: 0, scale: 1, duration: 1 })
  .to('#pc2', { opacity: 0, y: -80, duration: 0.7 }, '+=0.8')
  .to('#pc3', { opacity: 1, y: 0, scale: 1, duration: 1 });
```

---

## 10. Scrub Progress Line

A vertical or horizontal line grows as user scrolls through a section.

```html
<div class="steps" style="position:relative;">
  <div class="steps-track" style="position:absolute;left:19px;top:0;bottom:0;width:2px;background:rgba(0,0,0,0.08);"></div>
  <div class="steps-fill" style="position:absolute;left:19px;top:0;width:2px;height:0%;background:#C8A96E;"></div>
  <!-- step items -->
</div>
<div style="height:200vh;"></div>
```

```js
gsap.to('.steps-fill', {
  height: '100%',
  ease: 'none',
  scrollTrigger: {
    trigger: '.steps',
    start: 'top 60%',
    end: 'bottom 60%',
    scrub: 1
  }
});
```

---

## 11. Counter Animation

Numbers count up from zero. For stats sections.

```html
<span class="counter" data-target="247">0</span>
```

```js
ScrollTrigger.create({
  trigger: '.counter',
  start: 'top 80%',
  onEnter: () => {
    document.querySelectorAll('.counter').forEach(el => {
      const target = +el.dataset.target;
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 2,
        ease: 'power2.out',
        onUpdate: () => { el.textContent = Math.round(obj.val).toLocaleString(); }
      });
    });
  },
  once: true
});
```

---

## 12. Horizontal Scroll

Vertical scroll drives horizontal movement. Panels slide sideways.

```html
<div class="h-scroll-wrap">       <!-- overflow: hidden wrapper -->
  <div class="h-scroll-track" style="display:flex;width:max-content;">
    <div class="h-panel">Panel 1</div>
    <div class="h-panel">Panel 2</div>
    <div class="h-panel">Panel 3</div>
  </div>
</div>
<div style="height:300vh;"></div>
```

```js
const panels = gsap.utils.toArray('.h-panel');
const scrollTrack = document.querySelector('.h-scroll-track');

gsap.to(scrollTrack, {
  x: () => -(scrollTrack.scrollWidth - window.innerWidth),
  ease: 'none',
  scrollTrigger: {
    trigger: '.h-scroll-wrap',
    pin: true,
    scrub: 1,
    end: () => '+=' + scrollTrack.scrollWidth,
    anticipatePin: 1
  }
});
```

---

## 13. Magnetic Button

CTA subtly follows cursor — feels alive and premium.

```js
document.querySelectorAll('.magnetic').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width  / 2;
    const y = e.clientY - rect.top  - rect.height / 2;
    gsap.to(btn, { x: x * 0.35, y: y * 0.35, duration: 0.4, ease: 'power2.out' });
  });
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
  });
});
```

---

## 14. Custom Cursor

Replaces the default cursor. Small dot that scales up on interactive elements.

```html
<div id="cursor" style="
  position:fixed; width:10px; height:10px; border-radius:50%;
  background:#C8A96E; pointer-events:none; z-index:9999;
  transform:translate(-50%,-50%); transition:transform 0.15s;
"></div>
```

```js
const cursor = document.getElementById('cursor');

document.addEventListener('mousemove', e => {
  gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.15, ease: 'power2.out' });
});

document.querySelectorAll('a, button, .magnetic').forEach(el => {
  el.addEventListener('mouseenter', () => gsap.to(cursor, { scale: 3.5, duration: 0.3 }));
  el.addEventListener('mouseleave', () => gsap.to(cursor, { scale: 1,   duration: 0.3 }));
});
```

---

## 15. Scroll Progress Bar

Thin line at top of page fills as user scrolls. Subtle but premium.

```html
<div id="scroll-bar" style="
  position:fixed; top:0; left:0; height:2px; width:0%;
  background:#C8A96E; z-index:9999; pointer-events:none;
"></div>
```

```js
gsap.to('#scroll-bar', {
  width: '100%',
  ease: 'none',
  scrollTrigger: {
    trigger: 'body',
    start: 'top top',
    end: 'bottom bottom',
    scrub: 0.3
  }
});
```

---

## 16. 3D Card Tilt

Cards tilt in 3D based on mouse position. Ultra premium feel.

```js
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect  = card.getBoundingClientRect();
    const x     = (e.clientX - rect.left) / rect.width  - 0.5;
    const y     = (e.clientY - rect.top)  / rect.height - 0.5;
    gsap.to(card, {
      rotationY:  x * 14,
      rotationX: -y * 14,
      transformPerspective: 800,
      ease: 'power2.out',
      duration: 0.4
    });
  });
  card.addEventListener('mouseleave', () => {
    gsap.to(card, { rotationY: 0, rotationX: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
  });
});
```

---

## 17. SVG Path Draw

Lines draw themselves on scroll. Great for process diagrams and decorative elements.

```html
<svg viewBox="0 0 200 200">
  <path id="draw-path" d="M10 100 Q100 10 190 100" stroke="#C8A96E" stroke-width="2" fill="none"/>
</svg>
```

```js
const path   = document.getElementById('draw-path');
const length = path.getTotalLength();

gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

gsap.to(path, {
  strokeDashoffset: 0,
  ease: 'none',
  scrollTrigger: {
    trigger: path,
    start: 'top 80%',
    end: 'bottom 20%',
    scrub: 1
  }
});
```

---

## 18. Curtain Reveal

Two overlapping panels slide away left/right to reveal content beneath. Showstopper.

```html
<div class="curtain-wrap" style="position:relative;overflow:hidden;">
  <div class="curtain-l" style="position:absolute;top:0;left:0;width:50%;height:100%;background:#0D0D0D;z-index:2;"></div>
  <div class="curtain-r" style="position:absolute;top:0;right:0;width:50%;height:100%;background:#0D0D0D;z-index:2;"></div>
  <div class="curtain-content"><!-- revealed content --></div>
</div>
```

```js
ScrollTrigger.create({
  trigger: '.curtain-wrap',
  start: 'top 60%',
  onEnter: () => {
    const tl = gsap.timeline();
    tl.to('.curtain-l', { x: '-100%', duration: 1.2, ease: 'power4.inOut' })
      .to('.curtain-r', { x:  '100%', duration: 1.2, ease: 'power4.inOut' }, '<')
      .from('.curtain-content', { opacity: 0, scale: 1.05, duration: 0.8, ease: 'power3.out' }, '-=0.4');
  },
  once: true
});
```

---

## 19. Kinetic Typography

Each character has its own scroll-linked transform. For hero sections only.

```js
function kineticText(selector) {
  const el = document.querySelector(selector);
  el.innerHTML = el.textContent.split('').map((ch, i) =>
    ch === ' ' ? ' ' : `<span class="kt" style="display:inline-block;" data-i="${i}">${ch}</span>`
  ).join('');

  gsap.to('.kt', {
    y: (i) => (i % 2 === 0 ? -80 : 80),
    opacity: 0,
    ease: 'none',
    stagger: 0.02,
    scrollTrigger: {
      trigger: selector,
      start: 'top 60%',
      end: 'bottom top',
      scrub: 1
    }
  });
}
kineticText('.kinetic-headline');
```

---

## 20. Grain Overlay

Subtle film grain texture on hero. One of the biggest luxury signals.

```html
<div id="grain" style="
  position:fixed; inset:0; pointer-events:none; z-index:9998; opacity:0.035;
"></div>
```

```js
// Generate noise via canvas
const grain = document.getElementById('grain');
const canvas = document.createElement('canvas');
canvas.width = canvas.height = 256;
const ctx = canvas.getContext('2d');
const img = ctx.createImageData(256, 256);
for (let i = 0; i < img.data.length; i += 4) {
  const v = Math.random() * 255;
  img.data[i] = img.data[i+1] = img.data[i+2] = v;
  img.data[i+3] = 255;
}
ctx.putImageData(img, 0, 0);
grain.style.backgroundImage = `url(${canvas.toDataURL()})`;
grain.style.backgroundSize  = '256px';

// Animate grain (shift position each frame for film feel)
gsap.to(grain, {
  backgroundPosition: () => `${Math.random()*100}% ${Math.random()*100}%`,
  duration: 0.08,
  ease: 'none',
  repeat: -1
});
```

**Variant — SVG feTurbulence noise (more performant, no canvas needed):**

```html
<!-- Add once anywhere in the page -->
<svg style="position:fixed;width:0;height:0;">
  <filter id="noise">
    <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
    <feColorMatrix type="saturate" values="0"/>
  </filter>
</svg>

<div id="grain-svg" style="
  position:fixed; inset:0; pointer-events:none; z-index:9998; opacity:0.05;
  filter:url(#noise);
  background: transparent;
"></div>
```
No JS needed — the SVG filter handles everything. Use this when performance matters.

---

## 21. Sticky Stacking Cards

Cards stack on scroll. The card underneath scales down, blurs, and fades as the next one arrives on top. More dramatic than a standard pin swap — creates a physical "deck of cards" feel.

```html
<!-- Each card must be position:sticky -->
<div class="stack-wrap" style="position:relative;">
  <div class="stack-card" style="position:sticky;top:80px;height:80vh;border-radius:2rem;background:#161616;margin-bottom:20px;">Card 1</div>
  <div class="stack-card" style="position:sticky;top:80px;height:80vh;border-radius:2rem;background:#1a1a1a;margin-bottom:20px;">Card 2</div>
  <div class="stack-card" style="position:sticky;top:80px;height:80vh;border-radius:2rem;background:#1e1e1e;margin-bottom:20px;">Card 3</div>
</div>
```

```js
// As each card stacks on top, the ones below scale + blur + fade
const stackCards = gsap.utils.toArray('.stack-card');

stackCards.forEach((card, i) => {
  // All cards after this one will compress this card when they scroll in
  ScrollTrigger.create({
    trigger: card,
    start: 'top top+=80',    // when card pins
    endTrigger: '.stack-wrap',
    end: 'bottom bottom',
    onUpdate: (self) => {
      // How many cards have stacked on top of this one
      const cardsAbove = stackCards.slice(i + 1).filter(c => {
        const rect = c.getBoundingClientRect();
        return rect.top <= 100;
      }).length;

      const scale = 1 - cardsAbove * 0.04;
      const blur  = cardsAbove * 4;
      const fade  = 1 - cardsAbove * 0.18;

      gsap.to(card, {
        scale,
        filter: `blur(${blur}px)`,
        opacity: Math.max(fade, 0.3),
        duration: 0.4,
        ease: 'power2.out'
      });
    }
  });
});
```

Simpler version — pure GSAP timeline per card:
```js
stackCards.forEach((card, i) => {
  if (i === stackCards.length - 1) return; // last card doesn't compress
  gsap.to(card, {
    scale: 0.9,
    filter: 'blur(20px)',
    opacity: 0.5,
    ease: 'none',
    scrollTrigger: {
      trigger: stackCards[i + 1],   // triggers when NEXT card arrives
      start: 'top top+=80',
      end: 'top top',
      scrub: true
    }
  });
});
```

---

## 22. Morphing Navbar

Starts transparent. Morphs into a frosted-glass pill when user scrolls past the hero. One of the most noticed premium details.

```html
<nav id="navbar" style="
  position:fixed; top:16px; left:50%; transform:translateX(-50%);
  display:flex; align-items:center; justify-content:space-between;
  padding:14px 28px;
  border-radius:100px;
  background:transparent;
  border:1px solid transparent;
  transition: background 0.4s, border-color 0.4s, backdrop-filter 0.4s, box-shadow 0.4s;
  z-index:100;
  width:min(900px, 90vw);
">
  <div class="nav-logo">Brand</div>
  <ul style="display:flex;gap:28px;list-style:none;">
    <li><a href="#" style="font-size:13px;text-decoration:none;">Work</a></li>
    <li><a href="#" style="font-size:13px;text-decoration:none;">Services</a></li>
    <li><a href="#" style="font-size:13px;text-decoration:none;">About</a></li>
  </ul>
  <a href="#" class="nav-cta magnetic">Get started</a>
</nav>
```

```js
// Morph on scroll using ScrollTrigger
ScrollTrigger.create({
  trigger: '.hero',
  start: 'bottom 80%',         // triggers as hero scrolls away
  onEnter: () => {
    gsap.to('#navbar', {
      background: 'rgba(10,10,10,0.55)',
      backdropFilter: 'blur(20px)',
      borderColor: 'rgba(255,255,255,0.08)',
      boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
      duration: 0.5,
      ease: 'power2.out'
    });
  },
  onLeaveBack: () => {
    gsap.to('#navbar', {
      background: 'transparent',
      backdropFilter: 'blur(0px)',
      borderColor: 'transparent',
      boxShadow: 'none',
      duration: 0.4,
      ease: 'power2.out'
    });
  }
});
```

CSS-only version (no GSAP needed, uses IntersectionObserver instead):
```js
const hero = document.querySelector('.hero');
const nav  = document.getElementById('navbar');

const obs = new IntersectionObserver(
  ([entry]) => nav.classList.toggle('scrolled', !entry.isIntersecting),
  { threshold: 0.1 }
);
obs.observe(hero);
```
```css
#navbar.scrolled {
  background: rgba(10,10,10,0.6);
  backdrop-filter: blur(20px);
  border-color: rgba(255,255,255,0.08);
  box-shadow: 0 8px 32px rgba(0,0,0,0.3);
}
```

---

## 23. Telemetry Typewriter

Monospace text types out character by character with a blinking accent cursor. Feels like a live system feed. Great for tech/SaaS feature cards.

```html
<div class="typewriter-card" style="border-radius:2rem;padding:32px;background:#111;font-family:'JetBrains Mono',monospace;">
  <div style="display:flex;align-items:center;gap:8px;margin-bottom:20px;">
    <span style="width:8px;height:8px;border-radius:50%;background:#00FF88;animation:pulse 1.5s infinite;"></span>
    <span style="font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.35);">Live Feed</span>
  </div>
  <div id="typewriter-output" style="font-size:13px;color:rgba(255,255,255,.8);line-height:1.8;min-height:120px;"></div>
</div>
```

```js
const messages = [
  '> Analysing site performance...',
  '> Page speed: 98/100 ✓',
  '> Mobile optimisation: active ✓',
  '> SEO signals: strong ✓',
  '> Deployment: live in 48h',
];

let msgIndex   = 0;
let charIndex  = 0;
let outputEl   = document.getElementById('typewriter-output');
let typing     = false;

function typeNextChar() {
  if (!typing) return;
  const msg = messages[msgIndex];

  if (charIndex < msg.length) {
    outputEl.innerHTML += msg[charIndex] === ' ' ? '&nbsp;' : msg[charIndex];
    charIndex++;
    setTimeout(typeNextChar, 38 + Math.random() * 30); // slight randomness = human feel
  } else {
    // Line done — pause then start next
    charIndex = 0;
    msgIndex  = (msgIndex + 1) % messages.length;
    if (msgIndex === 0) outputEl.innerHTML = ''; // reset on loop
    setTimeout(typeNextChar, 900);
  }
}

// Blinking cursor (CSS)
outputEl.style.cssText += `
  &::after { content:'▋'; animation:blink .7s step-end infinite; }
`;

// Start when scrolled into view
ScrollTrigger.create({
  trigger: '.typewriter-card',
  start: 'top 80%',
  once: true,
  onEnter: () => { typing = true; typeNextChar(); }
});
```

```css
@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
@keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(1.3)} }
```

---

## 24. Diagnostic Shuffler

Cards cycle vertically in a stack — bottom card jumps to front. Spring-bounce transition. Best used for showcasing multiple data points or testimonials in a compact space.

```html
<div class="shuffler-wrap" style="position:relative;height:220px;width:320px;">
  <div class="s-card" style="position:absolute;width:100%;padding:24px;border-radius:1.5rem;background:#1a1a1a;border:1px solid rgba(255,255,255,.08);">
    <p style="font-size:12px;color:rgba(255,255,255,.4);margin-bottom:8px;">Delivery time</p>
    <p style="font-size:22px;font-weight:700;color:#fff;">48 hours</p>
  </div>
  <div class="s-card" style="position:absolute;width:100%;padding:24px;border-radius:1.5rem;background:#1a1a1a;border:1px solid rgba(255,255,255,.08);">
    <p style="font-size:12px;color:rgba(255,255,255,.4);margin-bottom:8px;">Satisfaction</p>
    <p style="font-size:22px;font-weight:700;color:#fff;">98%</p>
  </div>
  <div class="s-card" style="position:absolute;width:100%;padding:24px;border-radius:1.5rem;background:#1a1a1a;border:1px solid rgba(255,255,255,.08);">
    <p style="font-size:12px;color:rgba(255,255,255,.4);margin-bottom:8px;">Sites launched</p>
    <p style="font-size:22px;font-weight:700;color:#fff;">100+</p>
  </div>
</div>
```

```js
const cards = Array.from(document.querySelectorAll('.s-card'));

function layoutCards() {
  cards.forEach((card, i) => {
    gsap.set(card, {
      y:       i * 12,
      scale:   1 - i * 0.05,
      opacity: 1 - i * 0.2,
      zIndex:  cards.length - i,
    });
  });
}

function shuffleNext() {
  const bottom = cards.pop();           // remove last
  cards.unshift(bottom);                // put it first (top)

  // Animate bottom card flying to front
  gsap.fromTo(bottom,
    { y: cards.length * 12, scale: 0.85, opacity: 0 },
    { y: 0, scale: 1, opacity: 1, duration: 0.7, ease: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }
  );

  // Re-stack the rest
  cards.slice(1).forEach((card, i) => {
    gsap.to(card, {
      y:       (i + 1) * 12,
      scale:   1 - (i + 1) * 0.05,
      opacity: 1 - (i + 1) * 0.2,
      zIndex:  cards.length - (i + 1),
      duration: 0.5,
      ease:   'power3.out'
    });
  });
}

layoutCards();
setInterval(shuffleNext, 3000);
```

---

## 25. Sliding Button Hover

Button background slides in from left on hover using a pseudo-element. Feels premium and tactile — much better than a plain color swap.

```html
<a href="#" class="btn-slide magnetic">
  <span class="btn-slide-bg"></span>
  <span class="btn-slide-label">Start your project</span>
</a>
```

```css
.btn-slide {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 36px;
  border-radius: 100px;
  border: 1px solid var(--accent);
  overflow: hidden;
  text-decoration: none;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
  transition: color 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.btn-slide-bg {
  position: absolute;
  inset: 0;
  background: var(--accent);
  border-radius: 100px;
  transform: translateX(-101%);
  transition: transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.btn-slide-label {
  position: relative;
  z-index: 1;
}

.btn-slide:hover .btn-slide-bg { transform: translateX(0); }
.btn-slide:hover                { color: var(--ink); }
```

No JS needed for the hover — pure CSS. Still add `magnetic` class for the GSAP pull effect.

---

## 26. EKG Waveform

An SVG heartbeat line that animates in using stroke-dashoffset. Use in feature cards, dark sections, or as a decorative element on stats sections.

```html
<svg class="ekg" viewBox="0 0 300 60" fill="none" style="width:100%;max-width:300px;">
  <path id="ekg-path"
    d="M0,30 L40,30 L55,30 L65,5 L75,55 L85,15 L95,30 L120,30 L300,30"
    stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
  />
</svg>
```

```js
const ekgPath   = document.getElementById('ekg-path');
const ekgLength = ekgPath.getTotalLength();

gsap.set(ekgPath, { strokeDasharray: ekgLength, strokeDashoffset: ekgLength });

// Draw in on scroll
gsap.to(ekgPath, {
  strokeDashoffset: 0,
  duration: 1.8,
  ease: 'power2.inOut',
  scrollTrigger: { trigger: '.ekg', start: 'top 80%', once: true }
});

// Looping pulse version (for hero/background):
gsap.to(ekgPath, {
  strokeDashoffset: -ekgLength,
  duration: 2,
  ease: 'none',
  repeat: -1,
  // Reset at end of each loop for continuous feel
  onRepeat: () => gsap.set(ekgPath, { strokeDashoffset: ekgLength })
});
```

---

## 27. Scanning Laser Line

A horizontal line scans across a grid of dots/cells. Used inside feature cards or hero backgrounds. Looks like live data being processed.

```html
<div class="laser-wrap" style="position:relative;border-radius:1.5rem;overflow:hidden;padding:32px;background:#0D0D0D;">

  <!-- Dot grid -->
  <div class="dot-grid" style="display:grid;grid-template-columns:repeat(12,1fr);gap:10px;opacity:0.25;">
    <!-- Generate 60 dots via JS or manually -->
  </div>

  <!-- The laser line -->
  <div id="laser" style="
    position:absolute;
    top:0; left:0;
    width:2px; height:100%;
    background:linear-gradient(to bottom, transparent, var(--accent), transparent);
    box-shadow: 0 0 12px var(--accent), 0 0 24px var(--accent);
    pointer-events:none;
  "></div>

</div>
```

```js
// Generate dot grid
const grid = document.querySelector('.dot-grid');
for (let i = 0; i < 72; i++) {
  const dot = document.createElement('div');
  dot.style.cssText = 'width:4px;height:4px;border-radius:50%;background:var(--accent);';
  grid.appendChild(dot);
}

// Scan animation — moves left to right, repeat
gsap.to('#laser', {
  x: document.querySelector('.laser-wrap').offsetWidth,
  duration: 2.5,
  ease: 'none',
  repeat: -1,
  onRepeat: () => gsap.set('#laser', { x: 0 }),
});

// Dots light up as laser passes
ScrollTrigger.create({
  trigger: '.laser-wrap',
  start: 'top 80%',
  once: true,
  onEnter: () => {
    gsap.from('.dot-grid div', {
      opacity: 0,
      scale: 0,
      duration: 0.4,
      stagger: { each: 0.02, from: 'random' },
      ease: 'back.out(2)'
    });
  }
});

---

## 28. Flip Layout Transition

Seamlessly animate elements between two completely different DOM states — grid layouts, card expansions, gallery → detail view. The "magic move" effect. All premium plugins including Flip are now 100% FREE via jsDelivr.

```html
<!-- CDN (add after GSAP core) -->
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14/dist/Flip.min.js"></script>
```

```js
gsap.registerPlugin(Flip);

// Pattern: getState → change DOM → Flip.from()
// Use case: clicking a grid item expands it to full screen
const items = document.querySelectorAll('.grid-item');

items.forEach(item => {
  item.addEventListener('click', () => {
    // 1. Record current state
    const state = Flip.getState(items);

    // 2. Change DOM (add/remove class that changes layout)
    item.classList.toggle('expanded');

    // 3. Animate from recorded state to new state
    Flip.from(state, {
      duration: 0.8,
      ease: 'power3.inOut',
      absolute: true,           // prevents layout collapse during animation
      stagger: 0.05,
      onLeave: el => gsap.to(el, { opacity: 0, duration: 0.3 }),
      onEnter: el => gsap.from(el, { opacity: 0, duration: 0.3 })
    });
  });
});
```

```css
/* Base grid */
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.grid-item { cursor: pointer; border-radius: 1rem; overflow: hidden; aspect-ratio: 1; }

/* Expanded state — takes over full grid width */
.grid-item.expanded {
  grid-column: 1 / -1;
  aspect-ratio: 16 / 7;
}
```

Variant — reorder/sort list with animation:
```js
// Sort a list alphabetically, animate the reorder
const listItems = gsap.utils.toArray('.list-item');

document.querySelector('.sort-btn').addEventListener('click', () => {
  const state = Flip.getState(listItems);

  // Re-sort in DOM
  listItems.sort((a, b) => a.textContent.localeCompare(b.textContent))
           .forEach(el => el.parentNode.appendChild(el));

  Flip.from(state, { duration: 0.6, ease: 'power2.inOut', stagger: 0.04 });
});
```

---

## 29. ScrollSmoother Setup

Replaces choppy native scroll with buttery physics-based smooth scrolling. Integrates seamlessly with all ScrollTrigger animations. Now FREE.

```html
<!-- CDN -->
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14/dist/ScrollSmoother.min.js"></script>

<!-- Required HTML wrapper structure -->
<div id="smooth-wrapper">
  <div id="smooth-content">
    <!-- ALL page content goes here -->
  </div>
</div>
```

```js
gsap.registerPlugin(ScrollSmoother, ScrollTrigger);

const smoother = ScrollSmoother.create({
  wrapper:         '#smooth-wrapper',
  content:         '#smooth-content',
  smooth:          1.5,          // lag in seconds — higher = more butter, more lag
  effects:         true,         // enables data-speed and data-lag attributes
  normalizeScroll: true,         // fixes mobile scroll jank
});
```

```css
/* Required CSS */
#smooth-wrapper {
  overflow: hidden;
  position: fixed;
  height: 100%;
  width: 100%;
  top: 0; left: 0;
}
#smooth-content {
  overflow: visible;
  width: 100%;
}
```

Data attribute parallax (no JS needed per element):
```html
<!-- data-speed: 1 = normal, 0.5 = half speed (parallax), 2 = double speed -->
<img data-speed="0.6" src="hero-bg.jpg" />

<!-- data-lag: adds a physics-based delay to individual elements -->
<div data-lag="0.3">This element lags behind the scroll slightly</div>
```

Custom eases for cinematic scroll feel:
```js
// Register these custom cubic-bezier eases for scroll animations
gsap.registerPlugin(CustomEase);
CustomEase.create('cinematicSilk',   '0.45,0.05,0.55,0.95');
CustomEase.create('cinematicSmooth', '0.25,0.1,0.25,1');
CustomEase.create('cinematicFlow',   '0.33,0,0.2,1');
```

---

## 30. Observer Section Snapping

Full-page section snapping driven by scroll/swipe/wheel events — no scroll-jacking. Each section transitions with a cinematic clip or slide. Great for portfolio or storytelling pages.

```html
<!-- CDN -->
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14/dist/Observer.min.js"></script>

<div class="sections-wrap">
  <section class="snap-section" id="s1">...</section>
  <section class="snap-section" id="s2">...</section>
  <section class="snap-section" id="s3">...</section>
</div>
```

```css
.sections-wrap { position: fixed; inset: 0; overflow: hidden; }
.snap-section  { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; }
/* Stagger sections below the viewport initially */
```

```js
gsap.registerPlugin(Observer);

const sections   = gsap.utils.toArray('.snap-section');
let currentIndex = 0;
let animating    = false;

// Initial state: all sections below except first
gsap.set(sections, { yPercent: (i) => i === 0 ? 0 : 100 });

function goTo(index) {
  if (animating || index === currentIndex) return;
  animating = true;

  const direction = index > currentIndex ? 1 : -1;
  const outgoing  = sections[currentIndex];
  const incoming  = sections[index];

  // Position incoming section
  gsap.set(incoming, { yPercent: direction * 100, autoAlpha: 1 });

  const tl = gsap.timeline({
    defaults: { ease: 'power3.inOut', duration: 1 },
    onComplete: () => { animating = false; currentIndex = index; }
  });

  tl.to(outgoing,  { yPercent: direction * -100 })
    .to(incoming,  { yPercent: 0 }, '<');
}

Observer.create({
  type:           'wheel,touch,pointer',
  wheelSpeed:     -1,
  onDown:         () => goTo(Math.min(currentIndex + 1, sections.length - 1)),
  onUp:           () => goTo(Math.max(currentIndex - 1, 0)),
  tolerance:      10,
  preventDefault: true,
});
```

---

## 31. ScrambleText Reveal

Text decodes from random characters into the real message — a "hacking" or "classified" reveal. Perfect for dark tech/agency sections. Now FREE.

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14/dist/ScrambleTextPlugin.min.js"></script>
```

```js
gsap.registerPlugin(ScrambleTextPlugin);

// Basic reveal — scramble into real text on scroll enter
ScrollTrigger.create({
  trigger: '.scramble-text',
  start: 'top 80%',
  once: true,
  onEnter: () => {
    gsap.to('.scramble-text', {
      duration: 1.8,
      scrambleText: {
        text:        '{original}',  // reveal the element's own text
        chars:       'upperCase',   // 'lowerCase', 'upperAndLowerCase', '01', or custom
        revealDelay: 0.3,           // pause before reveal begins
        speed:       0.5,           // how fast random chars update (lower = slower decode)
      },
      ease: 'none'
    });
  }
});

// Cycle through messages (like a terminal screen)
const messages = ['INITIALIZING...', 'LOADING ASSETS', 'SYSTEM READY'];
let i = 0;

function cycleMessages() {
  i = (i + 1) % messages.length;
  gsap.to('.terminal-line', {
    duration: 1,
    scrambleText: { text: messages[i], chars: '01', speed: 0.4 },
    onComplete: () => setTimeout(cycleMessages, 2000)
  });
}
setTimeout(cycleMessages, 2000);
```

---

## 32. MorphSVG Shape Shift

Smoothly transforms one SVG path into another — even if they have completely different point counts. For animated logos, icons that morph on hover, or illustrated transitions. Now FREE.

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14/dist/MorphSVGPlugin.min.js"></script>

<!-- Both shapes need to be SVG paths -->
<svg viewBox="0 0 100 100" style="width:200px;">
  <path id="shape-a" d="M50,10 L90,90 L10,90 Z" fill="var(--accent)" />
  <path id="shape-b" d="M50,10 C90,10 90,90 50,90 C10,90 10,10 50,10 Z" fill="none" style="display:none;" />
</svg>
```

```js
gsap.registerPlugin(MorphSVGPlugin);

// Morph on scroll enter
ScrollTrigger.create({
  trigger: '#shape-a',
  start: 'top 75%',
  once: true,
  onEnter: () => {
    gsap.to('#shape-a', {
      duration: 1.5,
      morphSVG: '#shape-b',  // target shape selector
      ease: 'power2.inOut'
    });
  }
});

// Hover morph (toggle between states)
const shape = document.getElementById('shape-a');
let morphed = false;

shape.addEventListener('mouseenter', () => {
  morphed = !morphed;
  gsap.to('#shape-a', {
    duration: 0.6,
    morphSVG: morphed ? '#shape-b' : '#shape-a',
    ease: 'power3.inOut'
  });
});

// Looping morph animation (e.g. a living blob background)
gsap.to('#blob', {
  morphSVG: '#blob-alt',
  duration: 3,
  ease: 'power1.inOut',
  repeat: -1,
  yoyo: true
});
```

---

## 33. Layered Zoom Scroll

A pinned section where scrolling drives a dramatic scale-up of a background image while split text moves apart to reveal it. Cinematic depth — seen on award-winning agency sites.

```html
<div class="zoom-section">
  <div class="zoom-text-left">DISCOVER</div>
  <div class="zoom-media">
    <img class="zoom-img" src="photo.jpg" />
  </div>
  <div class="zoom-text-right">MORE</div>
</div>
<div style="height: 200vh;"></div> <!-- scroll space -->
```

```css
.zoom-section {
  position: relative;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.zoom-media {
  position: absolute;
  inset: 0;
  z-index: 0;
  --progress: 0;
  transform: scale(calc(0.4 + var(--progress) * 0.6)); /* scales from 0.4 to 1 */
}
.zoom-img { width: 100%; height: 100%; object-fit: cover; }
.zoom-text-left, .zoom-text-right {
  position: relative;
  z-index: 1;
  font-size: clamp(4rem, 12vw, 10rem);
  font-weight: 800;
  pointer-events: none;
}
```

```js
const section  = document.querySelector('.zoom-section');
const media    = document.querySelector('.zoom-media');
const textLeft = document.querySelector('.zoom-text-left');
const textRight = document.querySelector('.zoom-text-right');

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: section,
    start: 'top top',
    end:   'bottom top',
    scrub: true,
    pin:   true,
  }
});

// Animate CSS variable for the scale
tl.to(media, { '--progress': 1, ease: 'none' }, 0);

// Text splits apart as image zooms in
tl.to(textLeft,  { xPercent: -120, opacity: 0, ease: 'power2.in' }, 0);
tl.to(textRight, { xPercent:  120, opacity: 0, ease: 'power2.in' }, 0);

// Add blur that clears as the image fills
tl.fromTo(media, { filter: 'blur(20px)' }, { filter: 'blur(0px)', ease: 'power1.inOut' }, 0);
```

---

## 34. Preloader + Hero Sequence

A full-page preloader that counts to 100%, then performs a dramatic page reveal, seamlessly handing off to the hero entrance timeline. Clients always notice this one.

```html
<div id="preloader">
  <div class="pre-counter">0</div>
  <div class="pre-bar"></div>
</div>

<div id="page-content" style="opacity:0;">
  <!-- all page content -->
</div>
```

```css
#preloader {
  position: fixed; inset: 0; z-index: 9999;
  background: #080808;
  display: flex; align-items: center; justify-content: center;
  flex-direction: column;
}
.pre-counter {
  font-size: clamp(5rem, 20vw, 16rem);
  font-weight: 800;
  color: #fff;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}
.pre-bar {
  position: absolute;
  bottom: 0; left: 0;
  height: 3px;
  width: 0%;
  background: var(--accent);
}
```

```js
const counter   = document.querySelector('.pre-counter');
const bar       = document.querySelector('.pre-bar');
const preloader = document.getElementById('preloader');

const preTl = gsap.timeline({
  onComplete: revealPage
});

// Count up 0–100 while bar fills
preTl
  .to(bar,     { width: '100%', duration: 2, ease: 'power2.inOut' })
  .to(counter, {
    innerHTML: 100,
    duration: 2,
    ease: 'power2.inOut',
    snap: { innerHTML: 1 },
    onUpdate() { counter.textContent = Math.round(parseFloat(counter.textContent)); }
  }, '<');

function revealPage() {
  const exitTl = gsap.timeline();

  exitTl
    // Counter slams up off-screen
    .to(counter, { yPercent: -120, duration: 0.6, ease: 'power4.in' })
    // Preloader clips away upward
    .to(preloader, {
      clipPath: 'inset(0 0 100% 0)',
      duration: 0.9,
      ease: 'power4.inOut',
      onComplete: () => preloader.remove()
    }, '-=0.2')
    // Reveal page
    .to('#page-content', { opacity: 1, duration: 0.1 }, '-=0.3')
    // Fire hero entrance timeline
    .add(() => heroTl.play(), '-=0.1');
}

// Hero timeline (set to paused, fired by preloader)
const heroTl = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } });
heroTl
  .from('.hero-title .wi', { y: '110%', duration: 1.1, stagger: 0.08 })
  .from('.hero-body',       { opacity: 0, y: 30, duration: 0.8 }, '-=0.5')
  .from('.hero-cta',        { opacity: 0, y: 20, duration: 0.6 }, '-=0.4');
```

---

## 35. Variable Font Wave

Each character's font-weight oscillates in a wave pattern using requestAnimationFrame + SplitText (or manual split). Creates a living, breathing headline. Extremely eye-catching on hero sections.

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14/dist/SplitText.min.js"></script>

<h1 class="wave-text">MOTION</h1>
```

```css
.wave-text {
  font-family: 'Inter', sans-serif;   /* must be a variable font with wght axis */
  font-variation-settings: 'wght' 400;
  font-size: clamp(4rem, 14vw, 12rem);
  font-weight: 100 900;               /* declare range for variable font */
  letter-spacing: -0.02em;
  text-transform: uppercase;
}
```

```js
gsap.registerPlugin(SplitText);

const el    = document.querySelector('.wave-text');
const split = new SplitText(el, { type: 'chars' });
const chars = split.chars;
let raf;

function animateWave(time) {
  chars.forEach((char, i) => {
    // Each char offset in the wave by its index
    const weight = 100 + Math.sin(time / 600 + i * 0.6) * 400;
    char.style.fontVariationSettings = `'wght' ${Math.round(weight)}`;
  });
  raf = requestAnimationFrame(animateWave);
}

// Start on scroll enter, stop when out of view (performance)
ScrollTrigger.create({
  trigger: el,
  start: 'top 90%',
  end: 'bottom top',
  onEnter:      () => { raf = requestAnimationFrame(animateWave); },
  onLeave:      () => cancelAnimationFrame(raf),
  onEnterBack:  () => { raf = requestAnimationFrame(animateWave); },
  onLeaveBack:  () => cancelAnimationFrame(raf),
});
```

Variant — scroll-scrubbed weight (weight changes with scroll position):
```js
// Font weight is tied to scroll progress instead of time
gsap.to(chars, {
  fontVariationSettings: "'wght' 900",
  stagger: 0.05,
  ease: 'power2.inOut',
  scrollTrigger: {
    trigger: el,
    start: 'top 80%',
    end: 'top 20%',
    scrub: 1
  }
});
```
