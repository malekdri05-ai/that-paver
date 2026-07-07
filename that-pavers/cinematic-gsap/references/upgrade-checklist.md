# Upgrade Checklist
Step-by-step process for transforming an existing plain site into a cinematic one.

---

## Phase 1 — Audit (read the existing code first)

Before touching anything:
1. Identify current font choices — replace with aesthetic-system fonts
2. Identify current colour palette — replace with an aesthetic-system palette
3. Note which sections exist — map each to an effect from effects-library.md
4. Note what animations already exist — remove CSS animations, replace with GSAP

---

## Phase 2 — Foundation (add to `<head>` and `<body>`)

### Add to `<head>`:
```html
<!-- Replace existing Google Fonts with aesthetic-system font -->
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet">

<!-- GSAP -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
```

### Add to start of `<body>`:
```html
<!-- Custom cursor -->
<div id="cursor"></div>

<!-- Scroll progress bar -->
<div id="scroll-bar"></div>
```

### Add to CSS:
```css
/* Kill default cursor */
* { cursor: none; }
a, button { cursor: none; }

/* Cursor dot */
#cursor {
  position: fixed;
  width: 10px; height: 10px;
  border-radius: 50%;
  background: var(--accent);
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
}

/* Scroll bar */
#scroll-bar {
  position: fixed;
  top: 0; left: 0;
  height: 2px; width: 0%;
  background: var(--accent);
  z-index: 9999;
  pointer-events: none;
}

/* Hide all animated elements before JS runs */
.fade-up       { opacity: 0; transform: translateY(60px); }
.fade-left     { opacity: 0; transform: translateX(-60px); }
.fade-right    { opacity: 0; transform: translateX(60px); }
```

---

## Phase 3 — Section by section upgrades

Work through the page top to bottom. For each section:

### Hero
- [ ] Wrap headline words in `<span class="word"><span class="wi">word</span></span>`
- [ ] Set `opacity: 0` on eyebrow, body, CTA
- [ ] Set `transform: translateY(110%)` on all `.wi` elements
- [ ] Replace any `animation:` CSS with GSAP hero timeline
- [ ] Add decorative orb/circle background element
- [ ] Add grain overlay (effects-library.md #20)
- [ ] Add scroll hint at bottom of hero

### Every `<h2>` / section headline
- [ ] Wrap in `<div style="overflow:hidden;">` (enables line-up reveal)
- [ ] Add class `split-words` for word-by-word reveal OR
- [ ] Add class `clip-inner` + `style="clip-path:inset(0 100% 0 0);"` for clip reveal

### Cards / grid items
- [ ] Add `opacity: 0; transform: translateY(60px);` as initial state
- [ ] Add `tilt-card` class for 3D hover
- [ ] Add hover lift CSS: `transition: transform 0.4s; &:hover { transform: translateY(-6px); }`

### Any dark / full-bleed section
- [ ] Wrap background in `.parallax-bg` div
- [ ] Add `inset: -30%; position: absolute; will-change: transform`
- [ ] Apply parallax scroll (effects-library.md #8)

### CTAs / buttons
- [ ] Add class `magnetic` to all primary buttons
- [ ] Ensure `letter-spacing: 0.08em` and `text-transform: uppercase`
- [ ] Make buttons pill-shaped: `border-radius: 100px`

### Stats
- [ ] Add `data-target="247"` attribute with actual number
- [ ] Set text content to `0`
- [ ] Apply counter animation (effects-library.md #11)

### Logo strip / social proof
- [ ] Wrap in marquee structure (effects-library.md #7)
- [ ] Duplicate items for seamless loop

---

## Phase 4 — Global JS (add at bottom of `<body>`)

Paste this complete JS block, then add section-specific code after it:

```js
gsap.registerPlugin(ScrollTrigger);

// ── Custom cursor ──
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.15, ease: 'power2.out' });
});
document.querySelectorAll('a, button, .magnetic').forEach(el => {
  el.addEventListener('mouseenter', () => gsap.to(cursor, { scale: 3.5, duration: 0.3 }));
  el.addEventListener('mouseleave', () => gsap.to(cursor, { scale: 1,   duration: 0.3 }));
});

// ── Scroll progress bar ──
gsap.to('#scroll-bar', {
  width: '100%', ease: 'none',
  scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 0.3 }
});

// ── Magnetic buttons ──
document.querySelectorAll('.magnetic').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    gsap.to(btn, { x: (e.clientX - r.left - r.width/2) * 0.35, y: (e.clientY - r.top - r.height/2) * 0.35, duration: 0.4, ease: 'power2.out' });
  });
  btn.addEventListener('mouseleave', () => gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' }));
});

// ── Split words (auto-applies to all .split-words) ──
document.querySelectorAll('.split-words').forEach(el => {
  el.innerHTML = el.textContent.split(' ').map(w =>
    `<span class="word" style="overflow:hidden;display:inline-block;"><span class="wi" style="display:inline-block;transform:translateY(110%);">${w}&nbsp;</span></span>`
  ).join('');
});

// ── Marquee ──
if (document.querySelector('.marquee-track')) {
  gsap.to('.marquee-track', { x: '-50%', duration: 24, ease: 'none', repeat: -1 });
}

// ── Grain overlay ──
(function() {
  const grain = document.createElement('div');
  grain.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9997;opacity:0.03;';
  document.body.appendChild(grain);
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(256, 256);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() * 255;
    img.data[i] = img.data[i+1] = img.data[i+2] = v;
    img.data[i+3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  grain.style.backgroundImage = `url(${c.toDataURL()})`;
  grain.style.backgroundSize = '256px';
  gsap.to(grain, { backgroundPosition: () => `${Math.random()*100}% ${Math.random()*100}%`, duration: 0.08, ease: 'none', repeat: -1 });
})();

// ── 3D card tilt ──
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    gsap.to(card, { rotationY: ((e.clientX-r.left)/r.width-.5)*14, rotationX: -((e.clientY-r.top)/r.height-.5)*14, transformPerspective: 800, ease: 'power2.out', duration: 0.4 });
  });
  card.addEventListener('mouseleave', () => gsap.to(card, { rotationY: 0, rotationX: 0, duration: 0.7, ease: 'elastic.out(1,0.4)' }));
});

// ── Fade up stagger (all .stagger-card elements) ──
if (document.querySelector('.stagger-card')) {
  gsap.to('.stagger-card', { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
    scrollTrigger: { trigger: '.stagger-card', start: 'top 80%' }
  });
}

// ── Counter ──
if (document.querySelector('.counter')) {
  ScrollTrigger.create({
    trigger: '.counter', start: 'top 80%', once: true,
    onEnter: () => document.querySelectorAll('.counter').forEach(el => {
      const obj = { val: 0 };
      gsap.to(obj, { val: +el.dataset.target, duration: 2, ease: 'power2.out',
        onUpdate: () => { el.textContent = Math.round(obj.val).toLocaleString(); }
      });
    })
  });
}

// ── Clip reveal ──
if (document.querySelector('.clip-inner')) {
  gsap.to('.clip-inner', {
    clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'power4.inOut', stagger: 0.15,
    scrollTrigger: { trigger: '.clip-inner', start: 'top 75%' }
  });
}

// ── Parallax backgrounds ──
document.querySelectorAll('.parallax-bg').forEach(bg => {
  gsap.to(bg, { yPercent: 25, ease: 'none',
    scrollTrigger: { trigger: bg.closest('section') || bg.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
  });
});
```

---

## Phase 5 — Quality check before delivery

- [ ] Scroll through entire page at normal speed — does every section have an entrance animation?
- [ ] Check hero loads correctly (doesn't flash invisible then appear)
- [ ] Verify no elements stuck at `opacity: 0` after scrolling past them
- [ ] Test on mobile — disable parallax and 3D tilt for touch devices:
  ```js
  if ('ontouchstart' in window) {
    ScrollTrigger.getAll().forEach(t => { if (t.vars.scrub) t.kill(); });
  }
  ```
- [ ] Check scroll spacers exist below pinned sections
- [ ] Verify counters only fire once (use `once: true` in ScrollTrigger)
- [ ] Custom cursor hidden on mobile:
  ```css
  @media (max-width: 768px) { #cursor { display: none; } * { cursor: auto; } }
  ```