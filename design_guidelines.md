# Design Guidelines: Booking Studio

## Design Approach

**Selected Approach:** A minimalist, art-inspired interface that fuses the precision of productivity tools with the expressive warmth of a Van Gogh palette. Predominant colors: charcoal black, ember yellow, concrete gray.

**Key Principles:**
- Curated storytelling instead of multi-step wizard
- High-contrast typography paired with soft gradients and glowing accents
- AI features placed as co-creator, never overwhelming the primary action
- Mobile-first responsive design with fluid cards and generous spacing

---

## Typography

**Font Stack:**
- **Primary:** *Inter* — headings, UI elements, microcopy
- **Accent:** *Playfair Display* — hero flourishes and promo phrases

**Hierarchy:**
- Hero headline: 48px/56px, letter-spacing -0.01em
- Page titles: 36px/44px, weight 600
- Section headers: 28px/36px, weight 600
- Card titles: 18px/26px, weight 600
- Body text: 15-16px/24px, weight 400
- Captions/labels: 12px uppercase, tracking 0.35em
- Button text: 15px/22px, weight 600, rounded pill buttons

---

## Layout System

**Spacing Scale:** Tailwind spacing 4, 6, 8, 12, 16, 24, 32
- Section vertical rhythm: 64px desktop, 48px tablet, 32px mobile
- Card padding: 24px
- Form field stack: 24px

**Container Strategy:**
- Landing hero: max-w-6xl center with layered gradients
- Application shell: 1200px max, sidebar width 288px
- Dashboard sections: 2-column grid (1.4 / 1 ratio)

---

## Component Library

### Navigation
Desktop: sidebar with glowing brand orb, vertical navigation. Topbar for search + CTAs. Mobile: collapsible drawer.

### Hero
Gradient canvas with blurred yellow/amber glows, central copy block, holographic schedule card mockup floating on the right.

### Dashboard Cards
Rounded-3xl, border with subtle glow, badge-style icons, stat label in uppercase microcopy.

### Time Suggestions
Vertical timeline pills; selected slot: yellow glow, busy slots: muted charcoal.

### Forms
Rounded-2xl inputs, 1px charcoal borders, focus ring: amber. Buttons: pill-shaped with drop shadow.

### AI Panel
Left: natural language textarea + generate button. Right: draft summary card + time suggestions list.

---

## Images

Use abstract brushstroke patterns and soft-focus photography. Avoid literal sports imagery. Keep assets monochrome with a single yellow accent.

---

## Interaction Patterns

**Button States:**
- Primary: yellow fill with charcoal text, hover adds inner glow.
- Secondary: charcoal outline, transparent fill, hover darkens background.

**Loading States:**
Inline shimmer skeletons for lists, spinner for blocking actions (charcoal circle with yellow stroke).

**Validation Feedback:**
Use border-left accent (green/red) and concise copy. Display AI clarification prompts inline.

**Responsive Behavior:**
- Desktop: two-column grids, sticky sections.
- Tablet: stacked cards with preserved spacing.
- Mobile: column layout, bottom sheet assistants, 48px touch targets.***