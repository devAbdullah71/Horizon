# Horizon website (v4): "Clarity, with craft"

The final merged version. It keeps v3's visual quality (type, motion, 3D) and v2's
business clarity (plain service explanations and conversion sections), in a new
light-first design. The reference site (zghighleveldevs.com) supplied business content
only.

Next.js 16 · React 19 · TypeScript · Tailwind v4 · GSAP + ScrollTrigger + SplitText · Lenis · Motion · Three.js + React Three Fiber · OGL

```bash
npm install
cp .env.example .env.local   # optional: contact delivery + site URL
npm run dev
```

## Design system (`app/globals.css`)

- **Palette:** white `#FFFFFF`, off-white `#F6F7FA`, mist `#EEF1F6`, ink `#0F1B33`, slate `#475369`, deep navy `#0A1430` for contrast chapters, electric blue `#2457F5` for actions and highlights, and cyan `#22B8D9` for decoration only. Cyan is never used as text on white.
- **Rhythm:** sections alternate white, off-white or mist, and navy, so no two neighbouring sections look the same.
- **Type:** Archivo semibold for headings (normal width, sentence case, tight tracking) and Geist for body text at 17px/1.6. Headings and body copy never use opacity to look lighter; secondary text uses the slate colour, which passes WCAG AA.
- **Contrast rule:** every section sets a theme class (`.t-light`, `.t-off`, `.t-mist`, `.t-navy`). The theme sets the background and text colours together, and components only use theme variables. An automatic audit checked all text on every page at 1440px, 820px and 390px and found no failures.

## Home page (`components/home/`)

| Section | What it does | Motion |
|---|---|---|
| Hero | "Never lose another lead." The R3F "rising sun" orb sits on a horizon line, next to example notifications of the system working | The headline reveals line by line. The orb rises once and tilts slightly with the pointer. Cards cycle every 2.8s. |
| What we do | One editorial statement, then four plain outcomes | The statement darkens from slate to ink as you scroll |
| Problem (navy) | "Sound familiar?" checklist where each line opens to show what it costs and how it's fixed, beside the lead-cost calculator | The calculator figure counts to each new value |
| How it works | The five moments as a guided walkthrough. A sticky step rail tracks progress, and each panel shows what goes wrong versus what we set up. | The progress line follows scroll |
| Services | Nine services grouped by business goal: list plus detail panel on desktop, accordion on mobile | The detail panel cross-fades |
| Ways to work | Done-For-You Build versus Ongoing Support, as one comparison, plus what's included | — |
| Process (navy) | Audit → Map → Build → Launch → Support timeline | The line draws as you scroll |
| Capabilities | One slow platform marquee (pauses on hover), plus the full toolset as ruled lists | — |
| Work | Asymmetric example builds | Images open upward from a horizon line |
| Founder | Reserved photo and bio slots for Abdullah | — |
| Reviews | Clearly labelled empty slots, with no invented quotes | — |
| FAQ | Sticky prompt plus accordion | — |
| Final CTA (navy) | "Let's stop the leaks." | Slow, low-contrast OGL horizon glow |

**Pages:** `/services` (grouped by goal, with full detail on each service), `/work` (filterable), `/about` (mission and vision, founder, commitments, outcomes) and `/contact` (a standard labelled form with honest submission).

**Removed from v3:** the particle event horizon, the custom cursor, grain, the floating dock, the chapter rail, the difference-blend nav, the split page transition and the loader. Navigation is now a sticky white bar, and page changes are a quick fade.

## Fill in (`lib/site.ts`, `lib/content.ts`)

- [ ] Founder photo and bio (`site.founder`)
- [ ] Booking URL and WhatsApp (`site.bookingUrl`, `site.whatsapp`)
- [ ] Real reviews and video (`reviewList`, `reviewVideo`)
- [ ] Work screenshots (`work[].image`)
- [ ] Contact delivery: `RESEND_*` or `CONTACT_WEBHOOK_URL` in `.env.local`. Without these, the form offers a pre-filled email and never claims a message was sent.
- [ ] Confirm the policy lines: free 30-minute call; fixed scope and price agreed up front; "a few weeks" timelines; A2P "resubmissions until approved"; and the new contact-page line "we usually answer within one working day"
- [ ] Privacy and terms pages, socials, `NEXT_PUBLIC_SITE_URL`

## 3D notes

- `components/three/orbScene.ts` is a plain Three.js scene factory that takes `THREE` as an argument. `HeroOrb.tsx` mounts it with **React Three Fiber** (`<Canvas>`, `<primitive>`, `useFrame`). It is loaded with `dynamic(..., { ssr: false })`, wrapped in an error boundary, and has a CSS sphere fallback when WebGL isn't available.
- The live preview mounts the same factory with a bare Three renderer, because R3F can't load in a single-file preview. The R3F wrapper was syntax- and type-checked against stubs only. Check the hero on your first `npm run dev`.
- Shaders are written in GLSL1 style (`gl_FragColor`). Don't set `glslVersion: THREE.GLSL3`.
- Every WebGL loop pauses when off-screen. Reduced motion renders still frames, and all CSS animation is disabled.
