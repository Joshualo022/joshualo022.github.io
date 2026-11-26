# joshualo.me — Josh Lo's personal portfolio

## Purpose
A single-page portfolio for a UNC Chapel Hill CS student aiming for AI engineering.
Visitors should come away seeing creativity and curiosity, while recruiters see something clean and professional.
It should feel real and personal, not AI-generic.

## Design principles
- Black and white. The only color comes from the hero photo, the project screenshot, and the diabolo.
- Editorial, "professional photographer" feel: confident, refined, not quirky.
- Fonts: Instrument Serif for headings and the name, Geist for body text. Don't add other fonts.
- Lots of white space, thin gray dividers, no cards, shadows, gradients, or pill buttons.
- Motion stays subtle and must respect prefers-reduced-motion.

## Page order (one page)
1. Hero: full-screen photo with the name in the sky
2. Projects: Radianite featured (with screenshot), then Lightstore-C, NoteBear, ArctiTrak (links to /archive)
3. Experience, then education
4. About: TASA, band, diabolo, plus the diabolo mini-game
5. Contact

## Diabolo mini-game
- Lives in About, not the hero. Matte look, not glossy.
- Each drop spawns a new colorway; 9 colorways with rarity tiers (components/colorways.ts).
- Collection progress saves in localStorage.

## Project structure
- content.ts: ALL site text. Edit wording here, never hardcode text in components.
- app/page.tsx: main page layout. app/archive/page.tsx: earlier work.
- components/: DiaboloGame, DiaboloStage (physics), colorways.
- Static export (next.config.ts) deployed to GitHub Pages via .github/workflows/deploy.yml; public/CNAME is joshualo.me.

## Working rules
- Discuss and confirm design changes before building them.
- Keep it simple; don't add libraries unless clearly needed.
- Run `npm run build` to verify before committing.
- Handshake AI work is confidential: keep its description vague.