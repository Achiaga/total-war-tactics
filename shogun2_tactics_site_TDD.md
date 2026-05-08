# TDD — Shogun 2 Tactics Site
**Document version:** 1.0  
**For:** Claude Code  
**Status:** Ready to build (Phase 1)

---

## 1. Project overview

### What we are building
A web-based tactical reference site for Shogun 2: Total War. It teaches players how to fight and win battles through visual, interactive diagrams — not walls of text. Every tactic is presented as a structured card with a top-down SVG formation diagram, step-by-step instructions, conditions, strengths, weaknesses, and counters.

### The core experience — the vibe
The user should feel like a general standing at a map table in a command tent, studying parchment battle plans before a campaign. The UI is clean, focused, slightly austere. No flashy gaming aesthetics, no neon, no anime headers. Think: dark wood, ink-on-parchment colour palette, clean typography. Military precision meets approachable learning tool.

Unit icons on diagrams are not just coloured squares — each unit type has a simple, recognisable icon (horse for cavalry, bow for archers, crossed swords for katana, spear tip for yari, fire for fire units). The player sees their army at a glance, the same way a general reads a battle map.

### What makes it unique
- Nothing like this exists. Total War wikis have text. Reddit has anecdotes. YouTube has replays. Nobody has a visual, structured, filterable tactic library.
- It is not a wiki. It is a tactical reference tool. Every page teaches something actionable.
- Historical battle breakdowns are a flagship feature — real Sengoku-era engagements explained through the same diagram format, showing how outnumbered generals won through superior tactics.
- User-submitted tactics use the same card format as built-in tactics — the community extends the library without breaking the visual consistency.

---

## 2. Tech stack

- **Framework:** React (Vite)
- **Styling:** Tailwind CSS (utility classes only, no component libs)
- **Diagrams:** SVG rendered inline via React components. No canvas, no D3, no Three.js in Phase 1.
- **Routing:** React Router v6
- **State:** React useState / useContext (no Redux — overkill for Phase 1)
- **Data:** Static JSON files per section (no backend in Phase 1). Phase 3 adds a backend.
- **Icons:** Lucide React for UI chrome. Custom SVG unit icons for diagram pieces.
- **Hosting:** GitHub Pages (Phase 1), Vercel or Netlify (Phase 2+)
- **Fonts:** System sans-serif stack for body. Consider a slightly condensed or serif accent font for headings to reinforce the military-map aesthetic.

---

## 3. Design system and visual language

### Colour palette
The palette should evoke aged military maps and command tent candlelight — warm neutrals, deep ink tones, muted strategic colours. Avoid bright primary colours.

```
--color-background:     #1a1814   (deep warm almost-black — the "table")
--color-surface:        #242018   (card surface — slightly lighter)
--color-surface-raised: #2e2a22   (elevated cards)
--color-border:         #3d3830   (subtle borders)
--color-border-strong:  #5c5448   (hover borders)
--color-text-primary:   #e8e0d0   (warm off-white — main text)
--color-text-secondary: #9a9080   (muted, for labels and meta)
--color-text-tertiary:  #5c5448   (hints, placeholders)

--color-accent:         #c4943a   (gold/amber — selected states, highlights)
--color-accent-muted:   #6b5020   (amber at low opacity for backgrounds)

--color-attack:         #8b3030   (deep red — offensive tactics)
--color-attack-muted:   #3d1515
--color-defense:        #2d5a3d   (deep green — defensive tactics)
--color-defense-muted:  #162a1e
--color-ambush:         #4a4020   (dark amber-brown — ambush)
--color-ambush-muted:   #252110
--color-elite:          #3a2d5a   (deep purple — elite / tricky)
--color-elite-muted:    #1e1830
--color-historical:     #3a2820   (sepia — historical battles)
--color-historical-muted: #1e1510
```

### Unit icon colours on diagrams
Each unit type has a fixed colour on diagrams so players can read formations at a glance:

```
Yari Ashigaru (spear):     #4a90d9  (blue)
Yari Samurai (elite spear):#2d6aaa  (deeper blue)
Bow Ashigaru (archers):    #c4943a  (amber/gold)
Bow Samurai:               #a67820
Katana Samurai:            #8b3030  (red — they are your strike units)
Cavalry:                   #6b4ea0  (purple — mobile, flanking)
General/bodyguard:         #c4943a  (gold — always distinct)
Fire units:                #d45a20  (orange)
Matchlock:                 #808080  (grey)
Enemy units:               #cc4444  (enemy red, slightly brighter)
```

### Unit icons on diagram squares
Each unit square (roughly 60×40px at base scale) contains:
- A small SVG icon centred in the square representing the unit type
- The unit name in small text below the icon
- A colour-coded background from the palette above

Icon concepts (simple, readable at small size):
- Cavalry: horse silhouette (simple profile)
- Archers: bow with arrow drawn
- Yari/spear: upward-pointing spear tip
- Katana: crossed swords
- General: a banner/mon symbol or star
- Fire units: stylised flame
- Matchlock: simplified musket shape

These icons are custom SVG paths, kept extremely simple — 3 to 5 path segments maximum. They must read clearly at 24×24px.

### Typography
- Headings: `font-weight: 600`, slightly tracked (`letter-spacing: 0.04em`), warm off-white
- Body: `font-weight: 400`, line-height 1.7, slightly warm
- Labels/tags: `font-weight: 500`, uppercase, `letter-spacing: 0.08em`, 11-12px
- Monospace (for data/conditions): system mono stack

### Motion
- Hover transitions: 150ms ease-out on border-color, background, opacity
- Page transitions: simple fade (200ms) via React Router
- No bouncy animations, no spring physics — this is a military planning tool, not a game UI

---

## 4. Data model

### Tactic

Every tactic — built-in or user-submitted — uses this exact structure. This is the canonical data model. All components consume it. All JSON files produce it.

```typescript
interface Tactic {
  id: string                    // slug, e.g. "hammer-and-anvil"
  title: string
  subtitle: string              // one-line tagline, e.g. "Pin the front, crush the rear"
  category: TacticCategory
  difficulty: 1 | 2 | 3        // 1 = beginner, 2 = intermediate, 3 = expert
  
  // Conditions and context
  whenToUse: string[]           // e.g. ["open field", "you have 2+ cavalry", "enemy is advancing"]
  conditions: {
    requires: string[]          // hard requirements — tactic fails without these
    ideal: string[]             // nice to have
    avoid: string[]             // situations where this tactic is wrong
  }
  
  // Strengths and weaknesses
  strengths: string[]           // what this tactic does well
  weaknesses: string[]          // what can go wrong or what beats it
  counters: string[]            // specific tactics or situations that beat this
  goodAgainst: string[]         // what enemy compositions/tactics this beats
  
  // The diagram
  diagram: DiagramConfig        // see DiagramConfig below
  
  // Step-by-step instructions
  steps: TacticStep[]
  
  // Meta
  tags: string[]                // for filter/search
  relatedTactics: string[]      // ids of related tactics
  author: "built-in" | string   // string = user handle for community submissions
  createdAt: string             // ISO date
  
  // Phase 3 only
  rating?: number
  ratingCount?: number
}

type TacticCategory = 
  | "attack"
  | "tricky-attack"
  | "defence"
  | "ambush"
  | "elite-combo"
  | "pivot"
  | "protect"
  | "gap-opening"

interface TacticStep {
  number: number
  title: string                 // short, e.g. "Deploy the spear line"
  description: string           // 2-4 sentences of clear instruction
  warning?: string              // optional "watch out for" note
  tip?: string                  // optional pro tip
  diagramHighlight?: string[]   // unit ids to highlight in diagram for this step
}
```

### DiagramConfig

This is how formation diagrams are defined as data, not hardcoded SVG. The DiagramRenderer component reads this and draws it. This is what makes diagrams reusable and user-submittable.

```typescript
interface DiagramConfig {
  width: number                 // always 680 for consistency
  height: number                // variable, typically 400-500
  terrain?: TerrainElement[]    // forests, rivers, hills — optional overlays
  units: UnitConfig[]           // all units on the diagram
  arrows: ArrowConfig[]         // movement/attack arrows
  labels?: LabelConfig[]        // floating text labels
  zones?: ZoneConfig[]          // shaded areas (encirclement zone, danger zone, etc.)
}

interface UnitConfig {
  id: string
  x: number
  y: number
  width: number                 // default 90
  height: number                // default 40
  type: UnitType
  faction: "ally" | "enemy"
  label: string                 // display name, e.g. "Yari Ashigaru"
  role?: string                 // subtitle, e.g. "hold the line"
  angle?: number                // rotation in degrees (for refused flank units)
  onClick?: string              // sendPrompt text when user clicks unit
}

type UnitType = 
  | "yari-ashigaru" | "yari-samurai"
  | "bow-ashigaru" | "bow-samurai"
  | "katana-samurai"
  | "cavalry"
  | "general"
  | "fire-cavalry" | "fire-bomb-thrower"
  | "matchlock-ashigaru" | "matchlock-samurai"
  | "naginata-samurai"
  | "enemy-generic"

interface ArrowConfig {
  id: string
  type: "move" | "attack" | "sweep" | "retreat" | "encircle"
  path: string                  // SVG path d attribute
  color?: string                // defaults to type-based colour
  dashed?: boolean
  label?: string
}

interface TerrainElement {
  type: "forest" | "river" | "hill" | "road" | "wall" | "gate"
  x: number
  y: number
  width: number
  height: number
  label?: string
}

interface ZoneConfig {
  id: string
  type: "danger" | "encirclement" | "safe" | "kill-zone"
  shape: "ellipse" | "rect" | "polygon"
  props: Record<string, number>  // cx,cy,rx,ry for ellipse; x,y,w,h for rect
  label?: string
  opacity?: number
}
```

### HistoricalBattle

```typescript
interface HistoricalBattle {
  id: string                    // e.g. "battle-of-nagashino"
  title: string
  year: number
  location: string
  commanders: {
    victor: Commander
    defeated: Commander
  }
  context: string               // 2-3 paragraphs of historical background
  odds: {
    victorForce: string         // e.g. "38,000 men"
    defeatedForce: string       // e.g. "15,000 men"
    notation: string            // e.g. "2.5:1 numerical disadvantage for victor"
  }
  tacticsUsed: string[]         // tactic ids from the main library
  phases: BattlePhase[]         // the battle broken into acts
  outcome: string
  whyItWorked: string           // the key insight, 1-2 paragraphs
  diagram: DiagramConfig        // the full battle formation diagram
  historicalAccuracy: "verified" | "reconstructed" | "speculative"
  // "reconstructed" = based on historical accounts with some inference
  // "speculative" = general strategic principles, no detailed records
  sources?: string[]
}

interface BattlePhase {
  number: number
  title: string
  description: string
  diagramHighlights?: string[]  // unit ids to highlight for this phase
}

interface Commander {
  name: string
  clan: string
  forces: string
}
```

---

## 5. Component architecture

### Component tree (Phase 1)

```
App
├── Router
│   ├── Layout (persistent shell)
│   │   ├── Nav (section links + search bar)
│   │   └── Outlet
│   ├── HomePage          /
│   ├── SectionPage       /:category        (attack, defence, ambush, etc.)
│   ├── TacticPage        /tactic/:id
│   ├── BattlePage        /battle/:id
│   ├── BattlesIndexPage  /battles
│   ├── UnitMatchupPage   /units
│   └── NotFoundPage
```

### Shared components

#### `<TacticCard />`
The core reusable card. Used in section grids, search results, related tactics.

Props:
```typescript
{
  tactic: Tactic
  variant: "grid" | "featured" | "compact"
  // grid: standard card in a section grid
  // featured: large card with diagram preview
  // compact: small list item for related tactics panel
}
```

Renders:
- Category colour stripe on left border
- Difficulty indicator (1-3 dots)
- Title + subtitle
- 3 tags (whenToUse preview)
- Hover: shows "View tactic →"
- In `featured` variant: includes a small preview of the diagram

#### `<DiagramRenderer />`
The most important component. Takes a `DiagramConfig` and renders the full SVG diagram. All tactical diagrams are generated by this component — no hardcoded SVGs in tactic data.

Props:
```typescript
{
  config: DiagramConfig
  interactive?: boolean       // enables unit click callbacks
  highlightUnits?: string[]   // unit ids to highlight (for step-by-step mode)
  stepMode?: boolean          // shows step controls overlay
}
```

Responsibilities:
- Render terrain elements (forest rects, river fills, hill gradients — subtle)
- Render zones (danger zones, encirclement zones as dashed ellipses)
- Render unit squares with correct colour, icon, label
- Render arrows with correct style (move = solid, sweep = dashed, encircle = dotted)
- Render floating labels
- In stepMode: show Previous / Next step controls, highlight relevant units, show step description overlay at bottom

#### `<UnitSquare />`
Sub-component of DiagramRenderer. Renders one unit on the diagram.

Props: `{ unit: UnitConfig, highlighted?: boolean, dimmed?: boolean }`

Renders:
- Coloured rect (faction + type colour)
- Unit type icon (SVG, centred)
- Label text
- Role text (if provided)
- Optional rotation (for refused flank units)
- Glow/highlight border when highlighted
- Reduced opacity when dimmed

#### `<UnitIcon />`
Returns the correct SVG icon path for a unit type. Used by UnitSquare.

#### `<TacticMeta />`
Renders the structured metadata section of a tactic:
- When to use (bulleted)
- Requires (tags)
- Strengths (green check list)
- Weaknesses (red cross list)
- Good against (tags)
- Countered by (tags)
- Related tactics (compact cards)

#### `<StepByStep />`
Takes `steps: TacticStep[]` and `diagramConfig: DiagramConfig`. Renders:
- Step counter (Step 2 of 5)
- Step title + description
- Warning box (if step has warning)
- Tip box (if step has tip)
- Previous / Next buttons
- Syncs highlighted units in the diagram for the current step

#### `<FilterBar />`
Horizontal scrollable bar of filter pills. Used on section pages.

Props: `{ filters: FilterOption[], active: string[], onChange: (active: string[]) => void }`

Filter options per section vary. Section page defines available filters from tactic data.

Common filters: difficulty, whenToUse tags, unit requirements.

#### `<BattleCard />`
Card for historical battles. Similar to TacticCard but shows:
- Year and location
- Commanders
- Odds (e.g. "3:1 underdog victory")
- Historical accuracy badge
- Preview of the outcome

#### `<ConditionBadge />`
Small pill tag. Colour-coded by type (requires = red, ideal = gold, avoid = grey).

---

## 6. Page specifications

### HomePage `/`

The landing experience. Sets the tone — command tent, military planning.

**Layout:**
- Full-width hero: large heading ("Command your army. Master the battlefield."), short subtext, two CTAs ("Browse tactics" → /attack, "Historical battles" → /battles)
- No hero image — let the typography and colour do the work
- Section navigation grid: 10 cards (one per section) with icon, title, tactic count
- Featured tactic of the day (hardcoded in Phase 1, random in Phase 2): full-width TacticCard in `featured` variant
- "Famous battles" preview strip: 3 BattleCards horizontally
- Footer: minimal — about blurb, link to submit a tactic (Phase 3), GitHub

### SectionPage `/:category`

Lists all tactics in a category.

**Layout:**
- Section header: category name, description (2-3 sentences explaining this category), tactic count
- FilterBar: filters relevant to this section
- Tactic grid: 2-3 columns of TacticCards
- Empty state if filters return nothing: helpful message suggesting broader filter

### TacticPage `/tactic/:id`

The main learning page for one tactic. This is where the user spends most time.

**Layout (single column, generous spacing):**
1. Breadcrumb: Home > [Category] > [Tactic title]
2. Header: title, subtitle, difficulty dots, category badge
3. **Formation diagram** (full width, 680px SVG) — interactive, clickable units
4. TacticMeta panel (conditions, strengths, weaknesses, counters)
5. **Step-by-step section**: StepByStep component — user steps through the tactic
6. Tips section: freeform tactical notes (from the tactic data `steps[n].tip`)
7. Related tactics: horizontal strip of 3 compact TacticCards
8. "This works well with" section: unit synergy notes

### BattlesIndexPage `/battles`

Grid of all historical battles.

**Layout:**
- Header with context: "Famous battles of the Sengoku period — study how outnumbered commanders achieved the impossible"
- Filter: by era, clan, odds (underdog only toggle)
- Grid of BattleCards

### BattlePage `/battle/:id`

Detailed historical battle breakdown. Flagship content page.

**Layout:**
1. Battle title, year, location, commanders table
2. Odds display: visual "vs" panel showing force sizes
3. Context: 2-3 paragraphs of historical background
4. **Main diagram**: full battle formation SVG
5. Phase-by-phase breakdown: phases listed with descriptions, clicking each highlights relevant units on the diagram
6. Key tactics used: links to the relevant tactic pages
7. Why it worked: the key insight section
8. Historical accuracy notice (verified / reconstructed / speculative)

### UnitMatchupPage `/units`

Rock-paper-scissors reference for unit types.

**Layout:**
- 2D matchup grid (unit type vs unit type) with colour-coded cells (green = favourable, red = unfavourable, grey = neutral)
- Clicking a cell opens a small panel explaining why
- Unit profiles: each unit type gets a small card with stats summary and tips

---

## 7. Content — Phase 1 tactic library

Build these tactics for launch. They cover all categories and give the user a complete learning arc from beginner to advanced.

### Attack (4)
1. **hammer-and-anvil** — Infantry pins front, cavalry sweeps rear *(beginner)*
2. **frontal-fire-charge** — Archer softening then committed spear push *(beginner)*
3. **cavalry-blitz** — Fast cavalry raid targeting archers and artillery *(intermediate)*
4. **focus-fire-rout** — Concentrate all archers on one unit to chain-panic *(intermediate)*

### Tricky attacks (3)
5. **crescent-collapse** — Concave centre baits enemy, wings and cavalry encircle *(expert)*
6. **feigned-retreat** — Pull a unit back to lure enemy out of formation *(intermediate)*
7. **double-envelopment** — Both flanks wrap simultaneously with cavalry *(expert)*

### Defence (3)
8. **refused-flank** — Angle end units back to protect open flank *(beginner)*
9. **hill-hold** — Occupy high ground and force enemy to attack uphill *(beginner)*
10. **chokepoint-defence** — Bridge or gate held by minimum units *(intermediate)*

### Ambush (2)
11. **forest-concealment** — Hide units in forest, trigger on enemy march past *(intermediate)*
12. **road-ambush** — Split force ahead and behind enemy column *(expert)*

### Elite combos (2)
13. **fire-then-envelop** — Fire bomb disruption followed immediately by crescent collapse *(expert)*
14. **general-kill-strike** — Identify and assassinate enemy general to cascade rout *(expert)*

### Pivot tactics (2)
15. **emergency-refused-centre** — When centre is breaking, pull it back and close wings *(intermediate)*
16. **fighting-retreat** — Controlled withdrawal to better terrain without routing *(intermediate)*

### What to protect (1)
17. **protecting-your-archers** — Dedicated screen formation for bow units *(beginner)*

### Opening a gap (1)
18. **cavalry-wedge** — Cavalry charge to punch a hole in infantry line for exploitation *(expert)*

**Total Phase 1: 18 tactics**

---

## 8. Content — Phase 1 historical battles

Build 3 battles for launch. One famous, one underdog, one famous set piece.

### 1. Battle of Nagashino (1575)
- Oda Nobunaga + Tokugawa Ieyasu vs Takeda Katsuyori
- Famous for organised volley fire (3,000 matchlocks in rotation) destroying Takeda cavalry charges
- Tactic used: **chokepoint-defence**, **focus-fire-rout**
- Historical accuracy: **verified** — very well documented
- The insight: Nobunaga turned a cavalry army's greatest strength (speed, shock) into a liability by removing the space needed to build momentum

### 2. Battle of Okehazama (1560)
- Oda Nobunaga (2,000 men) vs Imagawa Yoshimoto (25,000+ men)
- Night/storm ambush on Imagawa's camp while the army rested
- Tactic used: **forest-concealment**, **general-kill-strike**
- Historical accuracy: **reconstructed** — accounts vary
- The insight: Never fight the enemy's battle plan. Nobunaga refused a hopeless pitched battle and chose the one scenario where his disadvantage in numbers became irrelevant

### 3. Battle of Sekigahara (1600)
- Tokugawa Ieyasu vs Ishida Mitsunari
- The decisive battle of Japan's unification. Treachery (Kobayakawa defection) as a strategic tactic.
- Tactic used: **double-envelopment** (Ieyasu's plan), **crescent-collapse** (attempted by Mitsunari)
- Historical accuracy: **verified**
- The insight: Battle outcomes are decided before the battle. Ieyasu spent months securing defections — the fighting itself was almost a formality.

---

## 9. Phase breakdown

### Phase 1 — Foundation (build and test first)

**Goal:** A fully navigable static site with all 18 tactics and 3 historical battles. No backend, no user auth, no submissions. This is the content and component foundation.

**Deliverables:**
- Vite + React + Tailwind project scaffold
- Design system: CSS variables, colour tokens, global styles
- All custom SVG unit icons (10 unit types)
- DiagramRenderer component — renders all diagram elements from DiagramConfig JSON
- UnitSquare component with icons
- TacticCard component (all 3 variants)
- TacticMeta component
- StepByStep component (with diagram highlighting sync)
- All page layouts: Home, Section, Tactic, BattlesIndex, Battle, UnitMatchup
- All 18 tactics as JSON in `/src/data/tactics/`
- All 3 historical battles as JSON in `/src/data/battles/`
- Routing with React Router v6
- FilterBar (client-side filtering, no server)
- Responsive: works on mobile (min 375px) and desktop

**Test checklist for Phase 1:**
- [ ] All 18 tactic pages load with correct content
- [ ] All 3 battle pages load with correct content
- [ ] DiagramRenderer correctly draws all 18 diagrams without SVG overflow or text clipping
- [ ] StepByStep correctly highlights the right units per step
- [ ] FilterBar correctly filters tactics in section views
- [ ] Mobile layout: no horizontal overflow on any page, diagrams scale correctly
- [ ] All unit icons visible and recognisable at diagram scale
- [ ] Navigation: all links resolve, no dead routes
- [ ] clicking a unit in a diagram fires the correct sendPrompt / tooltip

---

### Phase 2 — Interactivity and polish

**Goal:** Bring the diagrams to life and make the site a genuine planning tool.

**Deliverables:**
- Animated arrows on diagrams: arrows draw themselves in sequence (CSS stroke-dashoffset animation) when user clicks "Animate"
- Morale stack calculator: interactive tool where user checks active debuffs (flanked, uphill, general dead, outnumbered, etc.) and sees a morale impact score with a visual bar
- Unit matchup matrix: clickable 2D grid showing all unit type matchups
- Tactic search: text search across title, tags, whenToUse, steps
- "What beats this?" quick-look panel on each tactic page
- Improved mobile diagram: pinch-zoom on SVG diagrams on mobile
- Site-wide dark/light mode toggle (dark is default)
- Performance: lazy-load diagrams below the fold

---

### Phase 3 — Community

**Goal:** Users can contribute their own tactics and rate existing ones.

**Deliverables:**
- Backend: simple Node/Express or Next.js API (or Supabase for serverless)
- User auth: GitHub OAuth (appropriate for a gaming tool audience)
- Tactic submission form: structured fields matching TacticConfig. Diagram builder: user places unit squares on a grid, draws arrows by clicking two points. No freehand drawing — all structured input that generates a valid DiagramConfig.
- Submitted tactics stored in database, shown with "Community" badge
- Voting / rating on all tactics (built-in and community)
- Moderation flag: submitted tactics need one approval from a trusted user before appearing publicly

---

## 10. File structure

```
/
├── public/
│   └── favicon.svg
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── router.tsx
│   │
│   ├── design/
│   │   ├── tokens.css          (CSS custom properties — all colour tokens)
│   │   └── global.css
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Nav.tsx
│   │   │   ├── Layout.tsx
│   │   │   └── Footer.tsx
│   │   ├── diagram/
│   │   │   ├── DiagramRenderer.tsx   (main diagram component)
│   │   │   ├── UnitSquare.tsx
│   │   │   ├── UnitIcon.tsx          (icon switcher by unit type)
│   │   │   ├── TerrainLayer.tsx
│   │   │   ├── ArrowLayer.tsx
│   │   │   └── ZoneLayer.tsx
│   │   ├── tactic/
│   │   │   ├── TacticCard.tsx
│   │   │   ├── TacticMeta.tsx
│   │   │   ├── StepByStep.tsx
│   │   │   ├── ConditionBadge.tsx
│   │   │   └── FilterBar.tsx
│   │   ├── battle/
│   │   │   ├── BattleCard.tsx
│   │   │   ├── CommanderPanel.tsx
│   │   │   └── OddsDisplay.tsx
│   │   └── ui/
│   │       ├── Badge.tsx
│   │       ├── DifficultyDots.tsx
│   │       └── Breadcrumb.tsx
│   │
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── SectionPage.tsx
│   │   ├── TacticPage.tsx
│   │   ├── BattlesIndexPage.tsx
│   │   ├── BattlePage.tsx
│   │   ├── UnitMatchupPage.tsx
│   │   └── NotFoundPage.tsx
│   │
│   ├── data/
│   │   ├── types.ts            (all TypeScript interfaces — single source of truth)
│   │   ├── tactics/
│   │   │   ├── index.ts        (re-exports all tactics)
│   │   │   ├── hammer-and-anvil.ts
│   │   │   ├── crescent-collapse.ts
│   │   │   └── ... (one file per tactic)
│   │   ├── battles/
│   │   │   ├── index.ts
│   │   │   ├── nagashino.ts
│   │   │   ├── okehazama.ts
│   │   │   └── sekigahara.ts
│   │   └── units/
│   │       └── matchups.ts     (unit vs unit matchup data)
│   │
│   └── hooks/
│       ├── useTactic.ts        (fetch tactic by id)
│       ├── useBattle.ts
│       └── useFilter.ts        (filter/search logic)
│
├── index.html
├── vite.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## 11. Key implementation notes for Claude Code

### DiagramRenderer is the most critical component
Get this right before writing any tactic data. The component must:
1. Accept a `DiagramConfig` object and render a complete SVG
2. Never overflow its viewBox (always 680px wide, variable height)
3. Handle the `highlightUnits` prop correctly — highlighted units get a gold border and full opacity, all others are dimmed to 40% opacity
4. The SVG must be fully accessible: `role="img"`, `<title>`, `<desc>` children
5. All text inside SVG must use dominant-baseline="central" and text-anchor="middle" for centred placement
6. Terrain elements render behind units which render behind arrows which render behind labels

### Data first, then components
Write the TypeScript interfaces in `src/data/types.ts` first. Then write the data for 2-3 tactics. Then build DiagramRenderer against that real data. This avoids building the component against imaginary data that doesn't match reality.

### Start with one complete tactic end-to-end
Build hammer-and-anvil completely before building any other tactic. This means:
- The type definitions
- The data file
- The diagram renders correctly
- The tactic page shows all sections
- The step-by-step works

Once one tactic is pixel-perfect, the rest are data entry.

### Tailwind config
Add the custom colour tokens to `tailwind.config.ts` so they are available as utilities (`bg-attack`, `text-accent`, etc.). This avoids inline styles for the colour system.

### No hardcoded SVG paths in tactic data
Tactic data files contain only `DiagramConfig` objects. The SVG is always generated by DiagramRenderer. This is what makes user submissions possible in Phase 3 — the submission form generates a DiagramConfig, not raw SVG.

### Arrow paths in DiagramConfig
Arrow paths use SVG path `d` attribute syntax directly. This gives full flexibility (curves, L-bends, arcs) while keeping it declarative. Example: `"M105 98 Q60 200 190 245"` for a curved cavalry sweep. Tactic authors (and eventually users) define these; DiagramRenderer just renders them.

---

## 12. Content tone guide

All written content on the site — step descriptions, tactic descriptions, historical context — should follow this voice:

- **Direct and military.** Short sentences. Active voice. No hedging.
- **Assume the player is in the battle.** Write as if you are the general advising them, not a wiki author documenting mechanics.
- **Specific, not vague.** Not "move your cavalry around the enemy" but "send both cavalry units wide around the right flank immediately after your spear line makes contact — they should be circling before the enemy realises the threat."
- **Honest about risk.** Every tactic has failure conditions. Name them explicitly.
- **Never condescending.** Assume the reader is intelligent but new to this specific situation.

---

*End of TDD v1.0*  
*Built from tactical diagrams and conversation context established in the initial design session.*  
*Diagrams referenced in this document were prototyped as SVG during planning — see attached conversation for visual references.*
