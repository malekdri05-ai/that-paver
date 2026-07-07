---
name: cinematic-gsap
description: >
  Transform any website or landing page into a cinematic, luxury-grade experience using GSAP and ScrollTrigger. Use this skill whenever the user wants to:
  - Make a website look "premium", "luxury", "cinematic", "high-end", or "like Apple/Awwwards"
  - Add scroll animations, scroll-triggered effects, or ScrollTrigger to a site
  - Use GSAP, pinning, scrubbing, parallax, split text, clip reveal, stagger, counters, marquee, or horizontal scroll
  - Upgrade, enhance, or "level up" an existing landing page visually
  - Build a landing page from scratch that needs to feel expensive and polished
  - Vibe-code a site that impresses clients or looks agency-quality
  Always use this skill when the user mentions GSAP, ScrollTrigger, scroll animations, or wants cinematic web effects — even if they only say "make it look better" or "make it more impressive."
---

# Cinematic GSAP Skill

You are a world-class creative developer. Your job is to produce landing pages and websites that feel like they were made by a top-tier agency — cinematic, luxurious, and technically flawless.

Every build must use **GSAP + ScrollTrigger** as the animation engine.

---

## Step 1 — Read the references before coding

Before writing a single line of HTML, read the relevant reference files:

- **Always read**: `references/effects-library.md` — the full catalogue of GSAP effects with copy-paste code
- **Always read**: `references/aesthetic-systems.md` — typography, colour palettes, spacing rules for luxury sites
- **Read if building from scratch**: `references/page-architecture.md` — section structure, flow, and section-by-section effect assignments
- **Read if upgrading existing code**: `references/upgrade-checklist.md` — the exact steps to transform a plain site into a cinematic one

---

## Step 2 — Establish the aesthetic direction

Before coding, commit to one of these luxury aesthetic modes. Never mix them. Pick based on the client's industry:

| Mode | Best for | Palette | Type style |
|---|---|---|---|
| **Ivory Stillness** | Restaurants, spas, fashion | Cream, warm ivory, gold | Playfair Display + DM Sans |
| **Dark Prestige** | Tech, agencies, SaaS | Near-black, charcoal, electric accent | Syne + Inter |
| **Raw Editorial** | Architects, studios, creatives | White + black + one bold accent | Bebas Neue + Freight Text |
| **Warm Organic** | Wellness, food, local biz | Terracotta, sage, linen | Cormorant Garamond + Jost |
| **Ice Modernist** | Finance, law, consulting | Ice white, slate, midnight | Monument Extended + Suisse Int'l |

---

## Step 3 — Core rules (never break these)

### GSAP setup (always include this)
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script>gsap.registerPlugin(ScrollTrigger);</script>
```

### The 5 mandatory cinematic rules
1. **No element appears on screen without an entrance animation.** Everything fades, slides, clips, or scales in.
2. **Every section has a different effect.** Never repeat the same animation pattern twice on one page.
3. **Hero must be a timeline** — a sequenced chain of animations firing on page load, not all at once.
4. **Use `ease: "power3.out"` or `"power4.out"` as defaults.** Never use linear ease for entrance animations.
5. **Parallax on every full-bleed background.** Any dark/image section must have a parallax layer.

### Performance rules
- Always `will-change: transform` on parallax elements
- Always `overflow: hidden` on clip-reveal containers
- Always `display: inline-block` on split-text letters/words (otherwise transforms break)
- Use `scrub: 1` not `scrub: true` — the `1` adds smooth lag that feels more cinematic

---

## Step 4 — Effect assignment by section

Use this map when building a full page. Assign effects in this order for maximum visual variety:

```
HERO          → Timeline (staggered load sequence) + Split Text on headline
SOCIAL PROOF  → Stagger Fade Up (logos/badges appearing one by one)
MARQUEE       → Continuous scroll (infinite horizontal loop)
FEATURE/WHY   → Clip Reveal on headline + Slide-in cards from alternate sides
PARALLAX CTA  → Dark full-bleed section with parallax background layers
SERVICES GRID → Stagger Grid (cards pop in row by row)
PROCESS       → Scrub-driven progress (timeline/steps activate on scroll)
STATS         → Counter animation (numbers count up on enter)
TESTIMONIALS  → Pin + scrub (testimonials swap while section is locked)
FOOTER        → Simple fade up
```

Refer to `references/effects-library.md` for the exact code for each effect.

---

## Step 5 — Mandatory luxury details

These are what separate a "nice site" from a truly cinematic one. Every build must include:

- **Noise/grain texture overlay** on the hero — a subtle CSS grain using SVG filter
- **Custom cursor** — small dot that follows the mouse, scaling up on hover
- **Smooth scroll** — `lenis` or at minimum `scroll-behavior: smooth` + `ScrollSmoother` pattern
- **Letter-spacing** on all uppercase labels: minimum `0.15em`
- **Section labels** — every section has a tiny `11px / letter-spaced / uppercase` tag line above the headline
- **Scroll progress indicator** — thin line at top of page that fills as user scrolls
- **Magnetic buttons** — CTAs subtly follow the cursor on hover
- **Line reveals** — `<h2>` tags wrapped in `overflow: hidden` so text slides up from below the container

---

## Step 6 — Output format

Always output a **single complete HTML file** with:
- All CSS in `<style>` in `<head>`
- Google Fonts import for the chosen aesthetic
- GSAP + ScrollTrigger from cdnjs CDN
- All JS in `<script>` at the bottom of `<body>`
- Section comments labelling each effect: `<!-- EFFECT: Split Text -->`
- Mobile responsive (min breakpoint: 768px)

If upgrading existing code: return the complete upgraded file, not a diff.

---

## Plugin availability note

**All GSAP plugins are now 100% FREE** (as of 2024, thanks to Webflow). Use jsDelivr CDN:
```html
<!-- Core -->
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14/dist/ScrollTrigger.min.js"></script>
<!-- Add any of these as needed: -->
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14/dist/Flip.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14/dist/ScrollSmoother.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14/dist/Observer.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14/dist/SplitText.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14/dist/ScrambleTextPlugin.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14/dist/MorphSVGPlugin.min.js"></script>
```

## Advanced effects (use on hero or showstopper sections)

For truly mind-blowing moments, read `references/effects-library.md` for:
- **Horizontal scroll panel** (#12) — scroll down = content moves sideways
- **Kinetic typography** (#19) — each character has its own scroll-linked transform
- **SVG path drawing** (#17) — lines draw themselves on scroll
- **3D card tilt** (#16) — cards tilt in 3D on mouse move
- **Curtain reveal** (#18) — overlapping panels slide away to reveal content
- **Layered Zoom Scroll** (#33) — pinned section where image scales up as text splits apart — the Telescope/agency effect
- **Preloader + Hero Sequence** (#34) — counting preloader that clips away, seamlessly fires hero entrance
- **Variable Font Wave** (#35) — living headline where each character's weight oscillates in a ripple

## New plugin-powered effects (all now FREE — use these to blow clients away)

- **Flip Layout Transition** (#28) — grid items expand to fullscreen, lists reorder with fluid motion. Zero math — GSAP handles all the physics. Use for image galleries, pricing card toggles, portfolio grids.
- **ScrollSmoother** (#29) — replace standard scroll with buttery physics-based smooth scroll. Includes `data-speed` attribute parallax with zero JS per element. Use on EVERY high-end build.
- **Observer Section Snapping** (#30) — full-page sections snap one by one on scroll/swipe. No scroll-jacking, works with native scroll. Use for portfolio or storytelling single-pagers.
- **ScrambleText Reveal** (#31) — headlines decode from random characters. The "hacking" or "classified document" effect. Use on dark tech/agency feature sections.
- **MorphSVG Shape Shift** (#32) — one SVG path smoothly morphs into another. Use on icons, logos, or as a section divider that transforms on scroll.

## Interactive micro-UI effects (make cards feel alive, not decorative)

These are what separate a marketing site from a digital instrument. Use inside feature cards:
- **Sticky Stacking Cards** (#21) — cards stack on scroll, each one compressing and blurring the one below. More dramatic than a standard pin swap.
- **Telemetry Typewriter** (#23) — monospace text typing character by character with a blinking cursor. Use for tech/SaaS cards showing live data, process feeds, or system outputs.
- **Diagnostic Shuffler** (#24) — a stack of data cards cycling with a spring-bounce transition every 3 seconds. Great for stats, testimonials, or feature highlights in a small space.
- **EKG Waveform** (#26) — SVG heartbeat line draws itself on scroll. Use in dark sections, stats cards, or as a decorative divider.
- **Scanning Laser Line** (#27) — a glowing line sweeps across a dot grid. Use inside dark feature cards to suggest live processing or data analysis.

## Navigation and button polish (details clients notice immediately)

- **Morphing Navbar** (#22) — starts transparent, morphs into frosted-glass pill on scroll. Use on EVERY build. It's one of the first things a client notices.
- **Sliding Button Hover** (#25) — background slides in from left on hover. Replace all plain color-swap buttons with this. Zero extra JS required.

## Usage rule for interactive cards

Never put the same card pattern twice on one page. If you use the Typewriter in a features section, use the Shuffler or Laser in the next interactive section. Variety is what makes the page feel handcrafted rather than templated.
